import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function GET() {
    try {
        // Use curl to fetch the RSS since Node.js fetch is having issues
        const { stdout } = await execAsync('curl -s "https://anchor.fm/s/1427b4c4/podcast/rss" --max-time 15');
        const xmlText = stdout;

        // Extract the channel section to get the podcast title
        const channelMatch = xmlText.match(/<channel>([\s\S]*?)<\/channel>/);
        const channelXml = channelMatch ? channelMatch[1] : xmlText;

        // Get podcast title from channel (first title in channel section, before items)
        const titleBeforeItems = channelXml.split(/<item>/)[0];
        // Support both CDATA and plain text titles
        const podcastTitleMatch = titleBeforeItems.match(/<title>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?<\/title>/);
        const podcastTitle = podcastTitleMatch ? podcastTitleMatch[1].trim() : 'Untitled Podcast';

        // Extract all items (episodes)
        const itemMatches = Array.from(xmlText.matchAll(/<item>([\s\S]*?)<\/item>/g));
        const episodes = itemMatches.map((match) => {
            const itemXml = match[1];

            // Support both CDATA and plain text titles
            const titleMatch = itemXml.match(/<title>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?<\/title>/);
            const title = titleMatch ? titleMatch[1].trim() : 'Untitled Episode';

            // Extract description (try description first, then itunes:summary)
            const descMatch = itemXml.match(/<description>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/description>/);
            const summaryMatch = itemXml.match(/<itunes:summary>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/itunes:summary>/);
            const description = (descMatch ? descMatch[1].trim() : summaryMatch ? summaryMatch[1].trim() : '');

            // Extract host/creator
            const creatorMatch = itemXml.match(/<dc:creator>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?<\/dc:creator>/);
            const host = creatorMatch ? creatorMatch[1].trim() : '';

            // Extract duration
            const durationMatch = itemXml.match(/<itunes:duration>([^<]+)<\/itunes:duration>/);
            const duration = durationMatch ? durationMatch[1].trim() : '';

            const audioUrl = itemXml.match(/<enclosure[^>]+url="([^"]+)"/)?.[1] || '';
            const coverImage = itemXml.match(/<itunes:image[^>]+href="([^"]+)"/)?.[1] || '';
            const pubDate = itemXml.match(/<pubDate>([^<]+)<\/pubDate>/)?.[1] || '';

            return {
                title,
                audioUrl,
                coverImage,
                pubDate,
                description,
                host,
                duration,
                // Parse date for sorting
                dateObject: pubDate ? new Date(pubDate) : new Date(0)
            };
        });

        // Sort episodes by date (newest first)
        episodes.sort((a, b) => b.dateObject.getTime() - a.dateObject.getTime());

        // Remove dateObject from response (only used for sorting)
        const episodesFormatted = episodes.map(({ dateObject, ...episode }) => episode);

        return NextResponse.json({
            podcastTitle,
            episodes: episodesFormatted
        });
    } catch (error) {
        console.error('Error fetching podcast feed:', error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        return NextResponse.json(
            { error: 'Failed to fetch podcast feed', details: errorMessage },
            { status: 500 }
        );
    }
}
