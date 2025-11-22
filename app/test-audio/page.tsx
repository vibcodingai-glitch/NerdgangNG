'use client';

import { useEffect, useState } from 'react';

type Episode = {
    title: string;
    audioUrl: string;
    coverImage: string;
    pubDate: string;
};

type PodcastData = {
    podcastTitle: string;
    episodes: Episode[];
};

export default function TestAudioPage() {
    const [data, setData] = useState<PodcastData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchPodcastData() {
            try {
                const response = await fetch('/api/podcast');
                if (!response.ok) {
                    throw new Error('Failed to fetch podcast data');
                }
                const jsonData = await response.json();
                setData(jsonData);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        }

        fetchPodcastData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-lg">Loading podcast data...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-lg text-red-600">Error: {error}</p>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-lg">No data available</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-2">{data.podcastTitle}</h1>
                <p className="text-gray-600 mb-8">
                    Audio Stream Testing - {data.episodes.length} Episode{data.episodes.length !== 1 ? 's' : ''} (Sorted by Date)
                </p>

                <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-lg">
                    <h2 className="text-xl font-bold mb-4 text-green-800">Local File Test</h2>
                    <p className="mb-2 text-sm text-green-700">Playing downloaded file from /public/episode1.m4a</p>
                    <audio controls src="/episode1.m4a" className="w-full">
                        Your browser does not support the audio element.
                    </audio>
                </div>

                <div className="space-y-6">
                    {data.episodes.map((episode, index) => (
                        <div key={index} className="border rounded-lg p-6 bg-white shadow-sm">
                            <a href={`/browse-episodes?episode=${index}`} className="block">
                                <h2 className="text-xl font-semibold mb-2 text-blue-600 hover:text-blue-800 cursor-pointer">
                                    {episode.title}
                                </h2>
                            </a>
                            {episode.pubDate && (
                                <p className="text-sm text-gray-500 mb-4">
                                    Published: {new Date(episode.pubDate).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </p>
                            )}

                            {episode.coverImage && (
                                <img
                                    src={episode.coverImage}
                                    alt={episode.title}
                                    className="w-32 h-32 object-cover rounded mb-4"
                                />
                            )}

                            <div className="mt-4">
                                <p className="text-sm text-gray-600 mb-2">Audio URL:</p>
                                <p className="text-xs text-gray-500 mb-3 break-all">{episode.audioUrl}</p>
                                <audio
                                    controls
                                    src={`/api/audio-proxy?url=${encodeURIComponent(episode.audioUrl)}`}
                                    className="w-full"
                                >
                                    Your browser does not support the audio element.
                                </audio>
                            </div>
                        </div>
                    ))}
                </div>

                {data.episodes.length === 0 && (
                    <p className="text-gray-600">No episodes found in the feed.</p>
                )}
            </div>
        </div>
    );
}
