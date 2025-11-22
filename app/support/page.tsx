'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Lock, Check, Star, Zap, Crown, Heart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';
import { cn } from '@/lib/utils';
import Navigation from '@/components/Navigation';

const TIERS = [
    { amount: 1, label: 'Supporter', icon: Heart, description: 'Join the community and show your love.' },
    { amount: 3, label: 'Fan', icon: Star, description: 'Get access to exclusive updates and polls.' },
    { amount: 5, label: 'Super Fan', icon: Zap, description: 'Early access to episodes and shoutouts.' },
    { amount: 10, label: 'Legend', icon: Crown, description: 'Direct access to the host and exclusive merch.' },
];

const EMOJIS = ['❤️', '✨', '🔥', '🚀', '👑', '🍁', '🎵', '📚', '💪', '🍕', '⚖️', '🔎', '🐱', '🦄', '🎮', '🕶️'];

export default function SupportPage() {
    const [selectedAmount, setSelectedAmount] = useState(1);
    const [selectedEmoji, setSelectedEmoji] = useState(EMOJIS[0]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        confirmEmail: '',
        cardNumber: '',
        expiry: '',
        cvc: '',
        country: 'Nigeria'
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', { amount: selectedAmount, emoji: selectedEmoji, ...formData });
        alert('Thank you for your support! (Integration coming soon)');
    };

    return (
        <div className="min-h-screen bg-nerd-bg text-nerd-text font-sans selection:bg-nerd-gold/30">
            {/* Navigation */}
            <Navigation />

            {/* Main Content */}
            <main className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <h1 className="text-4xl lg:text-5xl font-bold text-nerd-text mb-4">Support NerdgangNG</h1>
                        <p className="text-nerd-muted text-lg max-w-2xl mx-auto">
                            Fueling the stories that shape our culture. Help us continue making great content for listeners everywhere.
                        </p>
                    </motion.div>

                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
                        {/* Left Column: Tiers */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="lg:col-span-5 space-y-6"
                        >
                            <h2 className="text-xl font-semibold text-nerd-text mb-4">Select Your Tier</h2>
                            <div className="space-y-4">
                                {TIERS.map((tier) => {
                                    const Icon = tier.icon;
                                    const isSelected = selectedAmount === tier.amount;
                                    return (
                                        <button
                                            key={tier.amount}
                                            onClick={() => setSelectedAmount(tier.amount)}
                                            className={cn(
                                                "w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 group relative overflow-hidden",
                                                isSelected
                                                    ? "bg-nerd-gold/10 border-nerd-gold shadow-[0_0_20px_rgba(255,184,0,0.1)]"
                                                    : "bg-nerd-surface/30 border-nerd-muted/20 hover:border-nerd-gold/50 hover:bg-nerd-surface/50"
                                            )}
                                        >
                                            <div className={cn(
                                                "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
                                                isSelected ? "bg-nerd-gold text-nerd-bg" : "bg-nerd-surface text-nerd-muted group-hover:text-nerd-gold"
                                            )}>
                                                <Icon className="w-6 h-6" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center mb-1">
                                                    <span className={cn("font-bold text-lg", isSelected ? "text-nerd-gold" : "text-nerd-text")}>
                                                        {tier.label}
                                                    </span>
                                                    <span className="font-mono text-sm opacity-80">${tier.amount}/mo</span>
                                                </div>
                                                <p className="text-sm text-nerd-muted leading-tight">{tier.description}</p>
                                            </div>
                                            {isSelected && (
                                                <motion.div
                                                    layoutId="active-tier"
                                                    className="absolute inset-0 border-2 border-nerd-gold rounded-xl pointer-events-none"
                                                />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Emoji Selector */}
                            <div className="pt-8">
                                <h2 className="text-sm font-semibold text-nerd-text mb-4 uppercase tracking-wider">Choose Your Emblem</h2>
                                <div className="grid grid-cols-8 gap-2">
                                    {EMOJIS.map((emoji) => (
                                        <button
                                            key={emoji}
                                            onClick={() => setSelectedEmoji(emoji)}
                                            className={cn(
                                                "aspect-square flex items-center justify-center text-xl rounded-lg transition-all",
                                                selectedEmoji === emoji
                                                    ? "bg-nerd-gold/20 border-2 border-nerd-gold scale-110 shadow-lg shadow-nerd-gold/10"
                                                    : "bg-nerd-surface/30 hover:bg-nerd-surface border border-transparent hover:border-nerd-muted/30"
                                            )}
                                        >
                                            {emoji}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column: Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="lg:col-span-7"
                        >
                            <div className="glass rounded-2xl p-6 lg:p-8 border border-nerd-muted/10 sticky top-24">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-xl font-semibold text-nerd-text">Payment Details</h2>
                                        <div className="flex items-center gap-2 text-nerd-muted text-sm bg-nerd-surface/50 px-3 py-1 rounded-full border border-nerd-muted/20">
                                            <CreditCard className="w-4 h-4" />
                                            <span>Secured by Stripe</span>
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-xs font-medium text-nerd-muted uppercase tracking-wider">Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                className="w-full bg-nerd-surface/50 border border-nerd-muted/20 rounded-lg px-4 py-3 text-nerd-text focus:outline-none focus:border-nerd-gold/50 focus:ring-1 focus:ring-nerd-gold/50 transition-all"
                                                placeholder="Your name"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-medium text-nerd-muted uppercase tracking-wider">Email</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                className="w-full bg-nerd-surface/50 border border-nerd-muted/20 rounded-lg px-4 py-3 text-nerd-text focus:outline-none focus:border-nerd-gold/50 focus:ring-1 focus:ring-nerd-gold/50 transition-all"
                                                placeholder="your@email.com"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-medium text-nerd-muted uppercase tracking-wider">Card Information</label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                name="cardNumber"
                                                value={formData.cardNumber}
                                                onChange={handleInputChange}
                                                className="w-full bg-nerd-surface/50 border border-nerd-muted/20 rounded-t-lg px-4 py-3 text-nerd-text focus:outline-none focus:border-nerd-gold/50 focus:ring-1 focus:ring-nerd-gold/50 transition-all pl-10 z-10 relative"
                                                placeholder="Card number"
                                            />
                                            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-nerd-muted z-20" />
                                        </div>
                                        <div className="grid grid-cols-2 -mt-px">
                                            <input
                                                type="text"
                                                name="expiry"
                                                value={formData.expiry}
                                                onChange={handleInputChange}
                                                className="w-full bg-nerd-surface/50 border border-nerd-muted/20 rounded-bl-lg px-4 py-3 text-nerd-text focus:outline-none focus:border-nerd-gold/50 focus:ring-1 focus:ring-nerd-gold/50 transition-all -mr-px"
                                                placeholder="MM / YY"
                                            />
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    name="cvc"
                                                    value={formData.cvc}
                                                    onChange={handleInputChange}
                                                    className="w-full bg-nerd-surface/50 border border-nerd-muted/20 rounded-br-lg px-4 py-3 text-nerd-text focus:outline-none focus:border-nerd-gold/50 focus:ring-1 focus:ring-nerd-gold/50 transition-all"
                                                    placeholder="CVC"
                                                />
                                                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-nerd-muted" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-medium text-nerd-muted uppercase tracking-wider">Country</label>
                                        <select
                                            name="country"
                                            value={formData.country}
                                            onChange={handleInputChange}
                                            className="w-full bg-nerd-surface/50 border border-nerd-muted/20 rounded-lg px-4 py-3 text-nerd-text focus:outline-none focus:border-nerd-gold/50 focus:ring-1 focus:ring-nerd-gold/50 transition-all appearance-none"
                                        >
                                            <option value="Nigeria">Nigeria</option>
                                            <option value="United States">United States</option>
                                            <option value="United Kingdom">United Kingdom</option>
                                            <option value="Canada">Canada</option>
                                        </select>
                                    </div>

                                    <div className="pt-4">
                                        <button
                                            type="submit"
                                            className="w-full bg-nerd-gold text-nerd-bg font-bold py-4 rounded-xl hover:bg-nerd-gold/90 transition-all shadow-lg shadow-nerd-gold/20 flex items-center justify-center gap-2 group relative overflow-hidden"
                                        >
                                            <span className="relative z-10">Support ${selectedAmount}/month</span>
                                            <motion.div
                                                className="absolute inset-0 bg-white/20"
                                                initial={{ x: '-100%' }}
                                                whileHover={{ x: '100%' }}
                                                transition={{ duration: 0.5 }}
                                            />
                                            <Check className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity relative z-10" />
                                        </button>
                                        <p className="text-xs text-center text-nerd-muted mt-4">
                                            Cancel anytime. Secure payment processing by Stripe.
                                        </p>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
