import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { motifDecorator } from "@/hooks/motif-story-utils";

import { Divider } from "./divider";

const meta: Meta<typeof Divider> = {
    title: "Components/Divider",
    component: Divider,
    decorators: [motifDecorator("rosey")],
};

export default meta;

export const Default: StoryObj<typeof Divider> = {};
