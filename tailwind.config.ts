import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                'nerd-bg': '#061822',        // Deep Teal - Main Background
                'nerd-surface': '#071923',   // Slightly lighter - Cards, Nav, Player
                'nerd-gold': '#BB9244',      // Buttons, Play Icons, Active States
                'nerd-text': '#B2BABD',      // Silver - Headings, Body
                'nerd-muted': '#7B858B',     // Slate - Meta data, Borders, Subtitles
            },
            fontFamily: {
                sans: ['var(--font-geist-sans)', 'Inter', 'system-ui', 'sans-serif'],
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [],
};
export default config;
