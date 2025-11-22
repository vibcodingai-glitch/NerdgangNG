'use client';

import { motion } from 'framer-motion';
import { BookOpen, Mic, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';

export default function AboutPage() {
    return (
        <div className="min-h-screen">
            {/* Navigation */}
            <Navigation />

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-5xl lg:text-6xl font-bold text-nerd-text mb-6 leading-tight">
                            Stories Beyond the Page.
                        </h1>
                        <p className="text-nerd-muted text-xl max-w-3xl mx-auto mb-12">
                            Exploring the narratives in books, culture, and art through the eyes of creatives. Welcome to Nerdgang NG!
                        </p>
                        <Link href="/browse-episodes">
                            <button className="bg-nerd-gold text-nerd-bg px-8 py-4 rounded-xl hover:bg-nerd-gold/90 transition-all font-semibold text-lg">
                                Listen to the Latest Episode
                            </button>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Meet the Host */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-nerd-surface/30">
                <div className="max-w-4xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold text-nerd-text mb-16 text-center"
                    >
                        Meet the Nerdgang
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="glass rounded-2xl p-8 lg:p-12"
                    >
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="flex justify-center">
                                <div className="relative">
                                    <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-nerd-gold/30">
                                        <img
                                            src="/xaliha.png"
                                            alt="Xaliha Usman"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-nerd-gold/20 rounded-full blur-2xl" />
                                </div>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold text-nerd-text mb-2">Xaliha Usman</h3>
                                <p className="text-nerd-gold mb-6 text-lg">Host & Creator</p>
                                <p className="text-nerd-muted text-lg leading-relaxed">
                                    Hosted by passionate nerds with a love for all things creative,
                                    Nerdgang NG delves into compelling stories and unique perspectives
                                    from books, culture, and art. Join us every week for in-depth
                                    conversations that inspire, inform, and challenge our understanding
                                    of the creative world.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* How We Do It */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold text-nerd-text mb-4">
                            How We Do It: Our Format
                        </h2>
                        <p className="text-nerd-muted text-lg max-w-2xl mx-auto">
                            We go beyond surface-level reviews. Our unique format is designed for deep dives and engaging discussions.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="glass rounded-2xl p-8 text-center glass-hover"
                        >
                            <div className="w-16 h-16 bg-nerd-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <BookOpen className="w-8 h-8 text-nerd-gold" />
                            </div>
                            <h3 className="text-2xl font-bold text-nerd-text mb-4">1. Select & Share</h3>
                            <p className="text-nerd-muted leading-relaxed">
                                We start by selecting a compelling work—be it a novel, film, or piece of art—and share our initial thoughts and reactions.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="glass rounded-2xl p-8 text-center glass-hover"
                        >
                            <div className="w-16 h-16 bg-nerd-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Mic className="w-8 h-8 text-nerd-gold" />
                            </div>
                            <h3 className="text-2xl font-bold text-nerd-text mb-4">2. Discuss & Debate</h3>
                            <p className="text-nerd-muted leading-relaxed">
                                We bring our unique perspectives to the table, discussing themes, concepts, and ideas in a lively and informative conversation.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="glass rounded-2xl p-8 text-center glass-hover"
                        >
                            <div className="w-16 h-16 bg-nerd-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Users className="w-8 h-8 text-nerd-gold" />
                            </div>
                            <h3 className="text-2xl font-bold text-nerd-text mb-4">3. Review & Reflect</h3>
                            <p className="text-nerd-muted leading-relaxed">
                                We conclude with our reviews, reflecting on the work's questions and impact, inviting you to explore its themes and nuances with us.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
