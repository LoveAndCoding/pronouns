import type { Metadata } from "next";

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
