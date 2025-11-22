'use client';

import { useEffect, useState, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, RotateCcw, RotateCw } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';

type Episode = {
    title: string;
    audioUrl: string;
    coverImage: string;
    pubDate: string;
    description: string;
    host: string;
    duration: string;
};

type PodcastData = {
    podcastTitle: string;
    episodes: Episode[];
};

export default function BrowseEpisodesPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-nerd-muted text-lg">Loading...</div>
            </div>
        }>
            <BrowseEpisodesContent />
        </Suspense>
    );
}

function BrowseEpisodesContent() {
    const searchParams = useSearchParams();
    const [data, setData] = useState<PodcastData | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedEpisode, setSelectedEpisode] = useState<Episode | null>(null);
    const [activeTab, setActiveTab] = useState<'description' | 'transcript'>('description');

    // Audio player state
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [playbackRate, setPlaybackRate] = useState(1.0);

    useEffect(() => {
        async function fetchPodcastData() {
            try {
                const response = await fetch('/api/podcast');
                if (!response.ok) {
                    throw new Error('Failed to fetch podcast data');
                }
                const jsonData = await response.json();
                setData(jsonData);

                // Get episode index from URL parameter
                const episodeIndex = searchParams.get('episode');
                const index = episodeIndex ? parseInt(episodeIndex, 10) : 0;

                if (jsonData.episodes && jsonData.episodes.length > 0) {
                    const validIndex = Math.min(Math.max(0, index), jsonData.episodes.length - 1);
                    setSelectedEpisode(jsonData.episodes[validIndex]);
                }
            } catch (err) {
                console.error('Error fetching podcast:', err);
            } finally {
                setLoading(false);
            }
        }

        fetchPodcastData();
    }, [searchParams]);

    // Audio event handlers
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const updateTime = () => setCurrentTime(audio.currentTime);
        const updateDuration = () => setDuration(audio.duration);
        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);

        audio.addEventListener('timeupdate', updateTime);
        audio.addEventListener('loadedmetadata', updateDuration);
        audio.addEventListener('play', handlePlay);
        audio.addEventListener('pause', handlePause);

        return () => {
            audio.removeEventListener('timeupdate', updateTime);
            audio.removeEventListener('loadedmetadata', updateDuration);
            audio.removeEventListener('play', handlePlay);
            audio.removeEventListener('pause', handlePause);
        };
    }, [selectedEpisode]);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
        }
    };

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const time = parseFloat(e.target.value);
        setCurrentTime(time);
        if (audioRef.current) {
            audioRef.current.currentTime = time;
        }
    };

    const handleSkip = (seconds: number) => {
        if (audioRef.current) {
            const newTime = audioRef.current.currentTime + seconds;
            audioRef.current.currentTime = Math.min(Math.max(newTime, 0), duration);
            setCurrentTime(audioRef.current.currentTime);
        }
    };

    const toggleSpeed = () => {
        const speeds = [1.0, 1.5, 2.0];
        const nextIndex = (speeds.indexOf(playbackRate) + 1) % speeds.length;
        const newSpeed = speeds[nextIndex];
        setPlaybackRate(newSpeed);
        if (audioRef.current) {
            audioRef.current.playbackRate = newSpeed;
        }
    };

    const formatTime = (seconds: number) => {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-nerd-muted text-lg">Loading...</div>
            </div>
        );
    }

    if (!selectedEpisode || !data) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-nerd-muted">No episode found</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pb-32">
            {/* Navigation */}
            <Navigation />

            {/* Main Content */}
            <div className="pt-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Left: Episode Details */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Episode Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="glass rounded-2xl p-8"
                            >
                                <div className="grid md:grid-cols-3 gap-8">
                                    <div className="md:col-span-1">
                                        <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-nerd-gold/20 to-nerd-surface border border-nerd-muted/20">
                                            {selectedEpisode.coverImage ? (
                                                <img
                                                    src={selectedEpisode.coverImage}
                                                    alt={selectedEpisode.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <Play className="w-16 h-16 text-nerd-gold/40" />
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="md:col-span-2">
                                        <div className="inline-block px-3 py-1 bg-nerd-gold/20 text-nerd-gold rounded-full text-xs font-medium mb-3">
                                            {new Date(selectedEpisode.pubDate).toLocaleDateString('en-US', {
                                                month: 'long',
                                                day: 'numeric',
                                                year: 'numeric',
                                            })}
                                        </div>
                                        <h1 className="text-3xl font-bold text-nerd-text mb-4 leading-tight">
                                            {selectedEpisode.title}
                                        </h1>
                                        <p className="text-nerd-muted mb-4">
                                            {selectedEpisode.host || 'Nerdgang NG'}
                                        </p>

                                        {/* Audio Player Controls */}
                                        <div className="space-y-6">
                                            {/* Waveform Visualization (Simulated) */}
                                            <div className="flex items-center gap-1 h-16 w-full px-2 overflow-hidden opacity-80">
                                                {Array.from({ length: 40 }).map((_, i) => (
                                                    <div
                                                        key={i}
                                                        className={`w-1.5 rounded-full transition-all duration-300 ${i / 40 < currentTime / duration
                                                            ? 'bg-nerd-gold'
                                                            : 'bg-nerd-muted/30'
                                                            }`}
                                                        style={{
                                                            height: isPlaying
                                                                ? `${Math.max(20, Math.random() * 100)}%`
                                                                : `${30 + (Math.sin(i * 0.5) * 20)}%`,
                                                            transitionDelay: `${i * 0.01}s`
                                                        }}
                                                    />
                                                ))}
                                            </div>

                                            {/* Main Controls */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-6">
                                                    {/* Play/Pause Button */}
                                                    <button
                                                        onClick={togglePlay}
                                                        aria-label={isPlaying ? 'Pause episode' : 'Play episode'}
                                                        className="w-16 h-16 bg-nerd-gold hover:bg-nerd-gold/90 rounded-full flex items-center justify-center transition-all shadow-lg shadow-nerd-gold/20 hover:scale-105"
                                                    >
                                                        {isPlaying ? (
                                                            <Pause className="w-8 h-8 text-nerd-bg fill-current" />
                                                        ) : (
                                                            <Play className="w-8 h-8 text-nerd-bg fill-current ml-1" />
                                                        )}
                                                    </button>

                                                    {/* Skip Controls */}
                                                    <div className="flex items-center gap-4">
                                                        <button
                                                            onClick={() => handleSkip(-15)}
                                                            aria-label="Rewind 15 seconds"
                                                            className="flex flex-col items-center justify-center w-10 h-10 rounded-full hover:bg-nerd-surface/50 transition-colors group"
                                                            title="Rewind 15s"
                                                        >
                                                            <div className="relative">
                                                                <RotateCcw className="w-6 h-6 text-nerd-text group-hover:text-nerd-gold transition-colors" />
                                                                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8px] font-bold text-nerd-text group-hover:text-nerd-gold mt-[1px]">15</span>
                                                            </div>
                                                        </button>
                                                        <button
                                                            onClick={() => handleSkip(30)}
                                                            aria-label="Forward 30 seconds"
                                                            className="flex flex-col items-center justify-center w-10 h-10 rounded-full hover:bg-nerd-surface/50 transition-colors group"
                                                            title="Forward 30s"
                                                        >
                                                            <div className="relative">
                                                                <RotateCw className="w-6 h-6 text-nerd-text group-hover:text-nerd-gold transition-colors" />
                                                                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8px] font-bold text-nerd-text group-hover:text-nerd-gold mt-[1px]">30</span>
                                                            </div>
                                                        </button>
                                                    </div>

                                                    {/* Speed Toggle */}
                                                    <button
                                                        onClick={toggleSpeed}
                                                        aria-label={`Change playback speed. Current speed ${playbackRate}x`}
                                                        className="text-nerd-text hover:text-nerd-gold font-bold text-sm px-2 py-1 rounded hover:bg-nerd-surface/50 transition-all"
                                                    >
                                                        {playbackRate}x
                                                    </button>
                                                </div>

                                                {/* Time Display */}
                                                <div className="text-sm font-mono tracking-wider text-nerd-text">
                                                    <span className="text-nerd-gold">{formatTime(currentTime)}</span>
                                                    <span className="mx-2 text-nerd-muted">|</span>
                                                    <span className="text-nerd-muted">{formatTime(duration)}</span>
                                                </div>
                                            </div>

                                            {/* Progress Bar (Subtle) */}
                                            <div className="relative w-full h-1.5 bg-nerd-muted/20 rounded-full overflow-hidden group cursor-pointer">
                                                <div
                                                    className="absolute top-0 left-0 h-full bg-nerd-gold transition-all duration-100"
                                                    style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
                                                />
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max={duration || 0}
                                                    value={currentTime}
                                                    onChange={handleSeek}
                                                    aria-label="Seek slider"
                                                    className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                                                />
                                            </div>
                                        </div>

                                        {/* Hidden audio element */}
                                        <audio
                                            ref={audioRef}
                                            src={`/api/audio-proxy?url=${encodeURIComponent(selectedEpisode.audioUrl)}`}
                                            preload="metadata"
                                        />
                                    </div>
                                </div>
                            </motion.div>

                            {/* Tabs */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: 0.1 }}
                                className="glass rounded-2xl p-8"
                            >
                                <div className="flex gap-4 mb-6 border-b border-nerd-muted/20">
                                    <button
                                        onClick={() => setActiveTab('description')}
                                        className={`pb-3 px-1 font-semibold transition-colors ${activeTab === 'description'
                                            ? 'text-nerd-gold border-b-2 border-nerd-gold'
                                            : 'text-nerd-muted hover:text-nerd-text'
                                            }`}
                                    >
                                        Description
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('transcript')}
                                        className={`pb-3 px-1 font-semibold transition-colors ${activeTab === 'transcript'
                                            ? 'text-nerd-gold border-b-2 border-nerd-gold'
                                            : 'text-nerd-muted hover:text-nerd-text'
                                            }`}
                                    >
                                        Transcript
                                    </button>
                                </div>

                                <div className="text-nerd-muted leading-relaxed">
                                    {activeTab === 'description' ? (
                                        <p>{selectedEpisode.description || 'No description available.'}</p>
                                    ) : (
                                        <p className="italic">Transcript coming soon...</p>
                                    )}
                                </div>
                            </motion.div>
                        </div>

                        {/* Right: Episode List */}
                        <div className="lg:col-span-1">
                            <div className="glass rounded-2xl p-6 sticky top-24">
                                <h2 className="text-xl font-bold text-nerd-text mb-6">All Episodes</h2>
                                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                                    {data.episodes.map((episode, index) => (
                                        <Link
                                            key={index}
                                            href={`/browse-episodes?episode=${index}`}
                                        >
                                            <div
                                                className={`rounded-xl p-4 cursor-pointer transition-all duration-200 ${selectedEpisode.title === episode.title
                                                    ? 'bg-nerd-gold/20 border border-nerd-gold/30'
                                                    : 'bg-nerd-surface/50 hover:bg-nerd-surface border border-nerd-muted/10'
                                                    }`}
                                            >
                                                <div className="flex gap-3">
                                                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gradient-to-br from-nerd-gold/20 to-nerd-surface flex-shrink-0">
                                                        {episode.coverImage ? (
                                                            <img
                                                                src={episode.coverImage}
                                                                alt={episode.title}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        ) : (
                                                            <div className="w-full h-full flex items-center justify-center">
                                                                <Play className="w-6 h-6 text-nerd-gold/40" />
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className={`font-semibold text-sm mb-1 line-clamp-2 transition-colors duration-200 ${selectedEpisode.title === episode.title
                                                            ? 'text-nerd-gold'
                                                            : 'text-nerd-text'
                                                            }`}>
                                                            {episode.title}
                                                        </h3>
                                                        <p className="text-xs text-nerd-muted">
                                                            {new Date(episode.pubDate).toLocaleDateString('en-US', {
                                                                month: 'short',
                                                                day: 'numeric',
                                                                year: 'numeric',
                                                            })}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}
