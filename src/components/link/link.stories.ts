import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Link } from "./link";

const meta: Meta<typeof Link> = {
    title: "Components/Link",
    component: Link,
};

export default meta;

export const Default: StoryObj<typeof Link> = {
    args: {
        children: "Link",
    },
};

export const Button: StoryObj<typeof Link> = {
    args: {
        children: "Button Link",
        appearance: "button",
    },
};
