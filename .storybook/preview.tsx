import React, { useEffect } from "react";
import type { Preview } from "@storybook/nextjs-vite";
import { Laila, Nunito, Caveat, Inconsolata } from "next/font/google";

const inconsolata = Inconsolata({
    subsets: ["latin"],
});

const caveat = Caveat({
    subsets: ["latin"],
});

const laila = Laila({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
});

const nunito = Nunito({
    subsets: ["latin"],
});

import "../src/styles/global.css";

const preview: Preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },

        a11y: {
            // 'todo' - show a11y violations in the test UI only
            // 'error' - fail CI on a11y violations
            // 'off' - skip a11y checks entirely
            test: "error",
        },
    },
    decorators: [
        (Story) => {
            useEffect(() => {
                document.documentElement?.classList.add(
                    inconsolata.className,
                    caveat.className,
                    laila.className,
                    nunito.className,
                );
            }, []);
            return <Story />;
        },
    ],
};

export default preview;
