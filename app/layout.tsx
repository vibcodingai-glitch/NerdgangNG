import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Podcast RSS Test",
    description: "Testing podcast RSS feed",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
