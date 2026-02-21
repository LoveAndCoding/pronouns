import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Link } from "./link";
import { expect, userEvent, within } from "storybook/test";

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

export const HoverAndFocus: StoryObj<typeof Link> = {
    args: {
        children: "Interactive Link",
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const link = canvas.getByRole("link");
        await userEvent.hover(link);
        await expect(link).toHaveAttribute("data-hovered");
        await userEvent.tab();
        await expect(link).toHaveAttribute("data-focus-visible");
    },
};
