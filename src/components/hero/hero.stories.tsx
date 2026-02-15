import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "../button/button";
import { Hero } from "./hero";

const meta: Meta<typeof Hero> = {
    title: "Components/Hero",
    component: Hero,
    args: {
        title: "pronouns.lgbt",
        subtitle:
            "Share your pronouns. Understand others. Make the internet more inclusive.",
    },
};

export default meta;

export const Default: StoryObj<typeof Hero> = {};
