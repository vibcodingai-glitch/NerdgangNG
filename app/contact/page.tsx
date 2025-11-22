'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Clock, Send, Twitter, Instagram } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';

export default function ContactPage() {
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isNewsletterSubmitting, setIsNewsletterSubmitting] = useState(false);

    const handleContactSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(contactForm),
            });

            if (response.ok) {
                alert('Thank you for reaching out! We\'ll get back to you soon.');
                setContactForm({ name: '', email: '', message: '' });
            } else {
                alert('Something went wrong. Please try again.');
            }
        } catch (error) {
            alert('Failed to send message. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleNewsletterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsNewsletterSubmitting(true);

        try {
            const response = await fetch('/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: newsletterEmail }),
            });

            if (response.ok) {
                alert('Thank you for subscribing to our newsletter!');
                setNewsletterEmail('');
            } else {
                alert('Something went wrong. Please try again.');
            }
        } catch (error) {
            alert('Failed to subscribe. Please try again.');
        } finally {
            setIsNewsletterSubmitting(false);
        }
    };

    const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setContactForm(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="min-h-screen bg-nerd-bg text-nerd-text font-sans selection:bg-nerd-gold/30">
            {/* Navigation */}
            <Navigation />

            {/* Main Content */}
            <main className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-4xl lg:text-5xl font-bold text-nerd-text mb-4">Contact Us</h1>
                        <p className="text-nerd-muted text-lg max-w-2xl mx-auto">
                            Have a question, suggestion, or just want to say hello? We'd love to hear from you.
                        </p>
                    </motion.div>

                    {/* Contact Form & Info Grid */}
                    <div className="grid lg:grid-cols-2 gap-12 mb-20">
                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className="glass rounded-2xl p-8 border border-nerd-muted/10">
                                <h2 className="text-2xl font-bold text-nerd-text mb-6">Send us a Message</h2>
                                <form onSubmit={handleContactSubmit} className="space-y-6">
                                    <div>
                                        <label className="block text-xs font-medium text-nerd-muted mb-2 uppercase tracking-wider">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={contactForm.name}
                                            onChange={handleContactChange}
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
                                            value={contactForm.email}
                                            onChange={handleContactChange}
                                            className="w-full bg-nerd-surface/50 border border-nerd-muted/20 rounded-lg px-4 py-3 text-nerd-text focus:outline-none focus:border-nerd-gold/50 focus:ring-1 focus:ring-nerd-gold/50 transition-all"
                                            placeholder="your@email.com"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-nerd-muted mb-2 uppercase tracking-wider">
                                            Message
                                        </label>
                                        <textarea
                                            name="message"
                                            value={contactForm.message}
                                            onChange={handleContactChange}
                                            rows={5}
                                            className="w-full bg-nerd-surface/50 border border-nerd-muted/20 rounded-lg px-4 py-3 text-nerd-text focus:outline-none focus:border-nerd-gold/50 focus:ring-1 focus:ring-nerd-gold/50 transition-all resize-none"
                                            placeholder="Tell us what's on your mind..."
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-nerd-gold text-nerd-bg font-bold py-4 rounded-xl hover:bg-nerd-gold/90 transition-all shadow-lg shadow-nerd-gold/20 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                                        {!isSubmitting && <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                                    </button>
                                </form>
                            </div>
                        </motion.div>

                        {/* Contact Info Cards */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-6"
                        >
                            {/* Email Card */}
                            <div className="glass rounded-2xl p-6 border border-nerd-muted/10 hover:border-nerd-gold/30 transition-all">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-nerd-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-6 h-6 text-nerd-gold" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-nerd-text mb-2">Email Us</h3>
                                        <a
                                            href="mailto:nerdgangng01@gmail.com"
                                            className="text-nerd-muted hover:text-nerd-gold transition-colors"
                                        >
                                            nerdgangng01@gmail.com
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Location Card */}
                            <div className="glass rounded-2xl p-6 border border-nerd-muted/10 hover:border-nerd-gold/30 transition-all">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-nerd-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-6 h-6 text-nerd-gold" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-nerd-text mb-2">Visit Us</h3>
                                        <p className="text-nerd-muted leading-relaxed">
                                            7/9 Biliaminu Akinsanya Street<br />
                                            Off NNPC, Ilamose Ejigbo<br />
                                            Lagos, Nigeria
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Working Hours Card */}
                            <div className="glass rounded-2xl p-6 border border-nerd-muted/10 hover:border-nerd-gold/30 transition-all">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-nerd-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                                        <Clock className="w-6 h-6 text-nerd-gold" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-nerd-text mb-2">Working Hours</h3>
                                        <p className="text-nerd-muted">
                                            Monday - Friday: 9am - 5pm<br />
                                            Saturday - Sunday: Closed
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Media Card */}
                            <div className="glass rounded-2xl p-6 border border-nerd-muted/10 hover:border-nerd-gold/30 transition-all">
                                <h3 className="text-lg font-semibold text-nerd-text mb-4">Follow Us</h3>
                                <div className="flex gap-4">
                                    <a
                                        href="https://x.com/NerdGangNG1?t=Ja3STZjjMDPvS0ueD-dVCA&s=09"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 bg-nerd-surface/50 rounded-full flex items-center justify-center hover:bg-nerd-gold/20 hover:text-nerd-gold transition-all"
                                    >
                                        <Twitter className="w-5 h-5" />
                                    </a>
                                    <a
                                        href="https://www.instagram.com/nerdgangng?igsh=azMxM2ltcHR4Zm8w"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 bg-nerd-surface/50 rounded-full flex items-center justify-center hover:bg-nerd-gold/20 hover:text-nerd-gold transition-all"
                                    >
                                        <Instagram className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Map Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="mb-20"
                    >
                        <h2 className="text-2xl font-bold text-nerd-text mb-6 text-center">Find Us Here</h2>
                        <div className="glass rounded-2xl overflow-hidden border border-nerd-muted/10">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.8847436866644!2d3.285476!3d6.544444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzInNDAuMCJOIDPCsDE3JzA3LjciRQ!5e0!3m2!1sen!2sng!4v1234567890"
                                width="100%"
                                height="450"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full"
                            ></iframe>
                        </div>
                    </motion.div>

                    {/* Newsletter Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass rounded-2xl p-8 lg:p-12 border border-nerd-muted/10 text-center"
                    >
                        <div className="max-w-2xl mx-auto">
                            <div className="w-16 h-16 bg-nerd-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Mail className="w-8 h-8 text-nerd-gold" />
                            </div>
                            <h2 className="text-3xl font-bold text-nerd-text mb-4">Subscribe to Our Newsletter</h2>
                            <p className="text-nerd-muted mb-8">
                                Get the latest episodes, exclusive content, and updates delivered straight to your inbox.
                            </p>
                            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                                <input
                                    type="email"
                                    value={newsletterEmail}
                                    onChange={(e) => setNewsletterEmail(e.target.value)}
                                    className="flex-1 bg-nerd-surface/50 border border-nerd-muted/20 rounded-lg px-4 py-3 text-nerd-text focus:outline-none focus:border-nerd-gold/50 focus:ring-1 focus:ring-nerd-gold/50 transition-all"
                                    placeholder="Enter your email"
                                    required
                                />
                                <button
                                    type="submit"
                                    disabled={isNewsletterSubmitting}
                                    className="px-6 py-3 bg-nerd-gold text-nerd-bg font-bold rounded-lg hover:bg-nerd-gold/90 transition-all shadow-lg shadow-nerd-gold/20 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isNewsletterSubmitting ? 'Subscribing...' : 'Subscribe'}
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
