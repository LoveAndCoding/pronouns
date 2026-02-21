import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { motifDecorator } from "@/hooks/motif-story-utils";

import { Dot } from "./dot";

const meta: Meta<typeof Dot> = {
    title: "Components/Dot",
    component: Dot,
    args: {
        size: "md",
        children: "1",
    },
};

export default meta;

export const InheritMotif: StoryObj<typeof Dot> = {
    decorators: [motifDecorator("rosey")],
};

export const ExplicitMotif: StoryObj<typeof Dot> = {
    args: {
        motif: "royal",
    },
};

export const Sizes: StoryObj<typeof Dot> = {
    decorators: [motifDecorator("grass")],
    render: () => (
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <Dot size="sm">1</Dot>
            <Dot size="md">2</Dot>
            <Dot size="lg">3</Dot>
            <Dot size="xl">4</Dot>
        </div>
    ),
};
