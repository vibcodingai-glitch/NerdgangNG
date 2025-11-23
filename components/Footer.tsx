'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Twitter, Instagram, Mail } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-nerd-surface/50 border-t border-nerd-muted/20 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    {/* Logo & Description */}
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <Image
                                src="/NerdgangLogo.jpeg"
                                alt="Nerdgang NG Logo"
                                width={40}
                                height={40}
                                className="rounded-lg"
                            />
                            <span className="text-nerd-text font-semibold text-lg">Nerdgang NG</span>
                        </Link>
                        <p className="text-nerd-muted text-sm leading-relaxed">
                            A podcast exploring the narratives in books, culture, and art through the eyes of creatives. Welcome to Nerdgang NG!.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-nerd-text font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/browse-episodes" className="text-nerd-muted hover:text-nerd-gold transition-colors text-sm">
                                    Episodes
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="text-nerd-muted hover:text-nerd-gold transition-colors text-sm">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/bookclub" className="text-nerd-muted hover:text-nerd-gold transition-colors text-sm">
                                    Bookclub
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-nerd-muted hover:text-nerd-gold transition-colors text-sm">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-nerd-text font-semibold mb-4">Support</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/support" className="text-nerd-muted hover:text-nerd-gold transition-colors text-sm">
                                    Support Us
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="https://chat.whatsapp.com/IOe3QFpgTZ93w6PQn43QM2?mode=hqrc"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-nerd-muted hover:text-nerd-gold transition-colors text-sm"
                                >
                                    Join Bookclub
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact & Social */}
                    <div>
                        <h3 className="text-nerd-text font-semibold mb-4">Connect</h3>
                        <div className="space-y-3">
                            <a
                                href="mailto:nerdgangng01@gmail.com"
                                className="text-nerd-muted hover:text-nerd-gold transition-colors text-sm flex items-center gap-2"
                            >
                                <Mail className="w-4 h-4" />
                                <span>nerdgangng01@gmail.com</span>
                            </a>
                            <div className="flex gap-3 mt-4">
                                <a
                                    href="https://x.com/NerdGangNG1?t=Ja3STZjjMDPvS0ueD-dVCA&s=09"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 bg-nerd-surface rounded-full flex items-center justify-center hover:bg-nerd-gold/20 hover:text-nerd-gold transition-all"
                                >
                                    <Twitter className="w-4 h-4" />
                                </a>
                                <a
                                    href="https://www.instagram.com/nerdgangng?igsh=azMxM2ltcHR4Zm8w"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 bg-nerd-surface rounded-full flex items-center justify-center hover:bg-nerd-gold/20 hover:text-nerd-gold transition-all"
                                >
                                    <Instagram className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-nerd-muted/20 text-center">
                    <p className="text-nerd-muted text-sm">
                        © {currentYear} Nerdgang NG. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
