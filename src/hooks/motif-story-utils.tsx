import { Decorator } from "@storybook/nextjs-vite";
import { Motif, useMotif } from "./use-motif";

export const motifDecorator: (motif: Motif) => Decorator = (motif) => {
    return (Story) => (
        <div {...useMotif(motif)}>
            <Story />
        </div>
    );
};
