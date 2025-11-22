'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Mic, Users, ChevronDown, Send } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';

const FEATURES = [
    {
        icon: BookOpen,
        title: 'Curated Reading Lists',
        description: 'Discover diverse genres and thought-provoking literature hand-picked by our team.'
    },
    {
        icon: Mic,
        title: 'Exclusive Author Talks',
        description: 'Get access to unique insights and Q&A sessions with the authors we feature.'
    },
    {
        icon: Users,
        title: 'Deep-Dive Discussions',
        description: 'Engage in meaningful conversations with a community of fellow intellectuals.'
    }
];

const HOW_IT_WORKS = [
    {
        number: 1,
        title: 'Book Announcement',
        description: 'A new book is selected at the start of each month.'
    },
    {
        number: 2,
        title: 'Reading Period',
        description: 'You have three weeks to read and reflect on the book.'
    },
    {
        number: 3,
        title: 'Community Discussion',
        description: 'Join the live podcast and forum discussions.'
    },
    {
        number: 4,
        title: 'Next Selection',
        description: 'The cycle begins again with a new exciting title.'
    }
];

const FAQS = [
    {
        question: 'Is there a membership fee to join the bookclub?',
        answer: 'No! The NerdGang Book Club is completely free to join. We believe in making great literature and thoughtful discussions accessible to everyone.'
    },
    {
        question: 'When and where do the meetings take place?',
        answer: 'Our main discussions happen through our WhatsApp community and are featured in special podcast episodes. You can participate at your own pace and join live discussions when available.'
    },
    {
        question: 'How are the books chosen?',
        answer: 'Books are carefully selected by our team based on cultural relevance, intellectual depth, and community suggestions. We aim for a diverse mix of genres, authors, and perspectives.'
    },
    {
        question: 'What if I haven\'t finished the book?',
        answer: 'No worries! Join anyway. Our discussions are designed to be inclusive whether you\'ve finished the book or not. You can always catch up and revisit the conversations.'
    }
];

export default function BookclubPage() {
    const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        interest: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/bookclub-interest', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                alert('Thank you for your interest! We\'ll be in touch soon.');
                setFormData({ name: '', email: '', interest: '' });
            } else {
                alert('Something went wrong. Please try again.');
            }
        } catch (error) {
            alert('Failed to send. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-nerd-bg text-nerd-text font-sans selection:bg-nerd-gold/30">
            {/* Navigation */}
            <Navigation />

            {/* Hero Section with Background */}
            <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-20">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0">
                    <Image
                        src="/bookclub-hero.png"
                        alt="Book Club Community"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-nerd-bg/85 via-nerd-bg/75 to-nerd-bg"></div>
                </div>

                {/* Hero Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 text-center px-4 max-w-5xl mx-auto"
                >
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
                        Read With Us. Connect With Us.
                    </h1>
                    <h2 className="text-2xl md:text-4xl font-bold text-nerd-gold mb-6 leading-tight">
                        Expand Your Universe, One Chapter at a Time.
                    </h2>
                    <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                        Join a vibrant community of readers and thinkers dedicated to exploring literature, art, and big ideas. Dive deep into captivating books and even deeper into engaging discussions.
                    </p>
                    <a
                        href="https://chat.whatsapp.com/IOe3QFpgTZ93w6PQn43QM2?mode=hqrc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-8 py-4 bg-nerd-gold text-nerd-bg font-bold text-lg rounded-xl hover:bg-nerd-gold/90 transition-all shadow-lg shadow-nerd-gold/30 hover:scale-105 transform"
                    >
                        Join the Bookclub
                    </a>
                </motion.div>
            </section>

            {/* Why Join Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-nerd-text mb-12"
                    >
                        Why Join the Nerdgang Book Club?
                    </motion.h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {FEATURES.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="glass rounded-2xl p-8 border border-nerd-muted/10 hover:border-nerd-gold/30 transition-all"
                                >
                                    <div className="w-14 h-14 bg-nerd-gold/20 rounded-full flex items-center justify-center mb-6">
                                        <Icon className="w-7 h-7 text-nerd-gold" />
                                    </div>
                                    <h3 className="text-xl font-bold text-nerd-text mb-4">{feature.title}</h3>
                                    <p className="text-nerd-muted leading-relaxed">{feature.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-nerd-surface/30">
                <div className="max-w-7xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-nerd-text mb-12"
                    >
                        How It Works
                    </motion.h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {HOW_IT_WORKS.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="w-16 h-16 bg-nerd-gold rounded-full flex items-center justify-center mx-auto mb-6 text-nerd-bg font-bold text-2xl shadow-lg shadow-nerd-gold/20">
                                    {step.number}
                                </div>
                                <h3 className="text-xl font-bold text-nerd-text mb-3">{step.title}</h3>
                                <p className="text-nerd-muted leading-relaxed">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-nerd-text mb-12 text-center"
                    >
                        Frequently Asked Questions
                    </motion.h2>

                    <div className="space-y-4">
                        {FAQS.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="glass rounded-xl border border-nerd-muted/10 overflow-hidden"
                            >
                                <button
                                    onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-nerd-surface/30 transition-colors"
                                >
                                    <span className="font-semibold text-nerd-text pr-4">{faq.question}</span>
                                    <ChevronDown
                                        className={`w-5 h-5 text-nerd-gold transition-transform flex-shrink-0 ${expandedFAQ === index ? 'rotate-180' : ''
                                            }`}
                                    />
                                </button>
                                {expandedFAQ === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="px-6 pb-5"
                                    >
                                        <p className="text-nerd-muted leading-relaxed">{faq.answer}</p>
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section with Form */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-nerd-gold/20 via-nerd-surface/50 to-nerd-bg">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-nerd-text mb-4">
                            Ready to Join the Conversation?
                        </h2>
                        <p className="text-lg text-nerd-muted max-w-2xl mx-auto">
                            Become a part of our growing community of curious minds. Your next favorite book and your next great conversation are waiting.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Interest Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass rounded-2xl p-8 border border-nerd-muted/10"
                        >
                            <h3 className="text-xl font-bold text-nerd-text mb-6">Tell Us About You</h3>
                            <form onSubmit={handleFormSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-medium text-nerd-muted mb-2 uppercase tracking-wider">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleFormChange}
                                        className="w-full bg-nerd-surface/50 border border-nerd-muted/20 rounded-lg px-4 py-3 text-nerd-text focus:outline-none focus:border-nerd-gold/50 focus:ring-1 focus:ring-nerd-gold/50 transition-all"
                                        placeholder="Your name"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-nerd-muted mb-2 uppercase tracking-wider">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleFormChange}
                                        className="w-full bg-nerd-surface/50 border border-nerd-muted/20 rounded-lg px-4 py-3 text-nerd-text focus:outline-none focus:border-nerd-gold/50 focus:ring-1 focus:ring-nerd-gold/50 transition-all"
                                        placeholder="your@email.com"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-nerd-muted mb-2 uppercase tracking-wider">
                                        What interests you most about the bookclub?
                                    </label>
                                    <textarea
                                        name="interest"
                                        value={formData.interest}
                                        onChange={handleFormChange}
                                        rows={3}
                                        className="w-full bg-nerd-surface/50 border border-nerd-muted/20 rounded-lg px-4 py-3 text-nerd-text focus:outline-none focus:border-nerd-gold/50 focus:ring-1 focus:ring-nerd-gold/50 transition-all resize-none"
                                        placeholder="Share your thoughts..."
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-nerd-surface/50 border-2 border-nerd-gold text-nerd-gold font-bold py-3 rounded-xl hover:bg-nerd-gold hover:text-nerd-bg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <span>{isSubmitting ? 'Submitting...' : 'Submit Interest'}</span>
                                    {!isSubmitting && <Send className="w-5 h-5" />}
                                </button>
                            </form>
                        </motion.div>

                        {/* WhatsApp CTA */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass rounded-2xl p-8 border border-nerd-muted/10 flex flex-col justify-center items-center text-center"
                        >
                            <BookOpen className="w-16 h-16 text-nerd-gold mb-6" />
                            <h3 className="text-2xl font-bold text-nerd-text mb-4">Join Now For Free</h3>
                            <p className="text-nerd-muted mb-8">
                                Connect with fellow book lovers and start your literary journey today.
                            </p>
                            <a
                                href="https://chat.whatsapp.com/IOe3QFpgTZ93w6PQn43QM2?mode=hqrc"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full px-8 py-4 bg-nerd-gold text-nerd-bg font-bold text-lg rounded-xl hover:bg-nerd-gold/90 transition-all shadow-lg shadow-nerd-gold/20"
                            >
                                Join WhatsApp Community
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
}
