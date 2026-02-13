import type { Metadata } from "next";
import "@/styles/global.css";
import { Laila, Nunito, Caveat, Inconsolata } from "next/font/google";

const laila = Laila({
    subsets: ["latin"],
    variable: "--font-serif",
    weight: ["300", "400", "500", "600", "700"],
});

const nunito = Nunito({
    subsets: ["latin"],
    variable: "--font-sans",
});

const caveat = Caveat({
    subsets: ["latin"],
    variable: "--font-handwriting",
});

const inconsolata = Inconsolata({
    subsets: ["latin"],
    variable: "--font-monospace",
});

export const metadata: Metadata = {
    title: "pronouns.lgbt",
    description: "A guide to pronouns",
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
