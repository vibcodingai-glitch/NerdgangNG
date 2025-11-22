'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Instagram, Twitter, Apple } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';

type Episode = {
    title: string;
    audioUrl: string;
    coverImage: string;
    pubDate: string;
    description?: string;
};

type PodcastData = {
    podcastTitle: string;
    episodes: Episode[];
};

export default function HomePage() {
    const [data, setData] = useState<PodcastData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchPodcastData() {
            try {
                const response = await fetch('/api/podcast');
                if (!response.ok) throw new Error('Failed to fetch podcast data');
                const jsonData = await response.json();
                setData(jsonData);
            } catch (err) {
                console.error('Error fetching podcast:', err);
            } finally {
                setLoading(false);
            }
        }

        fetchPodcastData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-nerd-muted text-lg">Loading...</div>
            </div>
        );
    }

    if (!data || data.episodes.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-nerd-muted">No episodes found</div>
            </div>
        );
    }

    const latestEpisode = data.episodes[0];
    const previousEpisodes = data.episodes.slice(1, 5);

    return (
        <div className="min-h-screen">
            <Navigation />

            {/* Hero Section - Latest Episode */}
            <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="glass rounded-2xl p-8 lg:p-12 glass-hover"
                    >
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block px-3 py-1 bg-nerd-gold/20 text-nerd-gold rounded-full text-sm font-medium mb-4">
                                    Latest Episode
                                </div>
                                <h1 className="text-4xl lg:text-5xl font-bold text-nerd-text mb-4 leading-tight">
                                    {latestEpisode.title}
                                </h1>
                                <p className="text-nerd-muted mb-6 text-lg">
                                    {latestEpisode.description || 'Dive deep into compelling stories and creative insights.'}
                                </p>
                                <div className="flex items-center gap-4 mb-8">
                                    <span className="text-nerd-muted text-sm">
                                        {new Date(latestEpisode.pubDate).toLocaleDateString('en-US', {
                                            month: 'long',
                                            day: 'numeric',
                                            year: 'numeric',
                                        })}
                                    </span>
                                </div>
                                <Link href={`/browse-episodes?episode=0`}>
                                    <button className="group flex items-center gap-3 bg-nerd-gold text-nerd-bg px-8 py-4 rounded-xl hover:bg-nerd-gold/90 transition-all font-semibold text-lg">
                                        <Play className="w-5 h-5 fill-current" />
                                        <span>Play Latest Episode</span>
                                    </button>
                                </Link>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="relative"
                            >
                                <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-nerd-gold/20 to-nerd-surface border border-nerd-muted/20">
                                    {latestEpisode.coverImage ? (
                                        <img
                                            src={latestEpisode.coverImage}
                                            alt={latestEpisode.title}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <Play className="w-24 h-24 text-nerd-gold/40" />
                                        </div>
                                    )}
                                </div>
                                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-nerd-gold/10 rounded-full blur-3xl" />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Previous Episodes */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl font-bold text-nerd-text mb-12"
                    >
                        Previous Episodes
                    </motion.h2>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {previousEpisodes.map((episode, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Link href={`/browse-episodes?episode=${index + 1}`}>
                                    <div className="glass rounded-xl p-4 glass-hover cursor-pointer group">
                                        <div className="aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-nerd-gold/20 to-nerd-surface mb-4 relative">
                                            {episode.coverImage ? (
                                                <img
                                                    src={episode.coverImage}
                                                    alt={episode.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <Play className="w-12 h-12 text-nerd-gold/40" />
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                                                <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 fill-current" />
                                            </div>
                                        </div>
                                        <h3 className="text-nerd-text font-semibold mb-2 line-clamp-2 group-hover:text-nerd-gold transition-colors">
                                            {episode.title}
                                        </h3>
                                        <p className="text-nerd-muted text-sm">
                                            {new Date(episode.pubDate).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                            })}
                                        </p>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-12 text-center"
                    >
                        <Link href="/browse-episodes">
                            <button className="px-8 py-3 border border-nerd-gold text-nerd-gold rounded-xl hover:bg-nerd-gold/10 transition-all font-medium">
                                View All Episodes
                            </button>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Listen & Subscribe */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-nerd-surface/30">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-nerd-text mb-4">
                            Listen & Subscribe
                        </h2>
                        <p className="text-nerd-muted mb-12 text-lg">
                            Find us on your favorite podcast platform
                        </p>

                        <div className="flex flex-wrap justify-center gap-4">
                            <a
                                href="https://x.com/NerdGangNG1?t=Ja3STZjjMDPvS0ueD-dVCA&s=09"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass glass-hover px-6 py-4 rounded-xl flex items-center gap-3"
                            >
                                <Twitter className="w-6 h-6 text-nerd-gold" />
                                <span className="text-nerd-text font-medium">X (Twitter)</span>
                            </a>

                            <a
                                href="https://www.instagram.com/nerdgangng?igsh=azMxM2ltcHR4Zm8w"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass glass-hover px-6 py-4 rounded-xl flex items-center gap-3"
                            >
                                <Instagram className="w-6 h-6 text-nerd-gold" />
                                <span className="text-nerd-text font-medium">Instagram</span>
                            </a>

                            <a
                                href="https://open.spotify.com/show/4zmI65rVB75ttE1b1iC6Pz?si=GEdWkDmURXqQYzpGKF4wKQ"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass glass-hover px-6 py-4 rounded-xl flex items-center gap-3"
                            >
                                <svg className="w-6 h-6 text-nerd-gold" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                                </svg>
                                <span className="text-nerd-text font-medium">Spotify</span>
                            </a>

                            <a
                                href="https://podcasts.apple.com/us/podcast/nerdgang-ng/id1542369965"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass glass-hover px-6 py-4 rounded-xl flex items-center gap-3"
                            >
                                <Apple className="w-6 h-6 text-nerd-gold" />
                                <span className="text-nerd-text font-medium">Apple Podcasts</span>
                            </a>

                            <a
                                href="https://www.amazon.in/NerdGang-NG/dp/B08KF5NHV4"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass glass-hover px-6 py-4 rounded-xl flex items-center gap-3"
                            >
                                <svg className="w-6 h-6 text-nerd-gold" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M15.93 17.09C15.75 17.25 15.5 17.28 15.3 17.15C13.9 16.15 13.66 15.83 12.93 14.83C11.04 16.5 9.68 17.17 7.46 17.17C5.05 17.17 3.18 15.67 3.18 12.94C3.18 10.73 4.39 9.28 6.21 8.55C7.82 7.89 10.07 7.75 11.71 7.58V7.24C11.71 6.5 11.76 5.65 11.29 5.04C10.86 4.5 10.14 4.28 9.54 4.28C8.43 4.28 7.43 4.86 7.18 6.04C7.14 6.25 6.96 6.46 6.75 6.46L4.36 6.21C4.18 6.18 3.96 6.04 4.04 5.72C4.57 3.18 6.86 2 8.93 2C10 2 11.39 2.28 12.32 3.18C13.46 4.28 13.32 5.72 13.32 7.24V11.15C13.32 12.39 13.86 12.94 14.36 13.65C14.54 13.86 14.57 14.15 14.39 14.32C13.96 14.72 13.04 15.54 12.61 15.93L12.6 15.92M11.71 9.28C9.93 9.28 6.43 9.71 6.43 12.5C6.43 13.79 7.25 14.61 8.36 14.61C9.36 14.61 10.18 14.04 10.68 13C11.32 11.71 11.71 10.57 11.71 9.28ZM19.61 17.09C19.43 17.25 19.18 17.28 18.96 17.15C17.57 16.15 17.32 15.83 16.61 14.83C14.71 16.5 13.36 17.17 11.14 17.17C8.71 17.17 6.86 15.67 6.86 12.94C6.86 10.73 8.07 9.28 9.89 8.55C11.5 7.89 13.75 7.75 15.39 7.58V7.24C15.39 6.5 15.43 5.65 14.96 5.04C14.54 4.5 13.82 4.28 13.21 4.28C12.11 4.28 11.11 4.86 10.86 6.04C10.82 6.25 10.64 6.46 10.43 6.46L8.04 6.21C7.86 6.18 7.64 6.04 7.71 5.72C8.25 3.18 10.54 2 12.61 2C13.68 2 15.07 2.28 16 3.18C17.14 4.28 17 5.72 17 7.24V11.15C17 12.39 17.54 12.94 18.04 13.65C18.21 13.86 18.25 14.15 18.07 14.32C17.64 14.72 16.71 15.54 16.29 15.93L16.28 15.92M18.82 20.5C16.61 22.07 13.5 23 10.96 23C7.32 23 4.04 21.57 1.61 19.18C1.43 19 1.57 18.75 1.82 18.89C4.5 20.43 7.79 21.36 11.18 21.36C13.64 21.36 16.32 20.86 18.82 19.82C19.18 19.68 19.46 20.18 19.14 20.43M20.14 19.18C19.82 18.79 18.21 18.96 17.5 19.04C17.29 19.07 17.25 18.89 17.43 18.75C18.68 17.86 20.68 18.11 20.93 18.43C21.18 18.75 20.89 20.75 19.71 21.75C19.54 21.89 19.39 21.82 19.46 21.61C19.71 20.93 20.43 19.57 20.14 19.18Z" />
                                </svg>
                                <span className="text-nerd-text font-medium">Amazon Music</span>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
