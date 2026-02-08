import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { Button } from "./button";

const meta: Meta<typeof Button> = {
    title: "Components/Button",
    component: Button,
    args: {
        children: "Button",
        motif: "soul",
        treatment: "fill",
        size: "md",
    },
};

export default meta;

export const Default: StoryObj<typeof Button> = {
    args: {
        onPress: fn(),
    },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const button = canvas.getByRole("button", { name: "Button" });

        await userEvent.click(button);
        await expect(args.onPress).toHaveBeenCalled();

        button.focus();
        await expect(button).toHaveFocus();
    },
};

export const Outline: StoryObj<typeof Button> = {
    args: {
        treatment: "outline",
    },
};

export const Text: StoryObj<typeof Button> = {
    args: {
        treatment: "text",
    },
};

export const Sizes: StoryObj<typeof Button> = {
    render: (args) => (
        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                alignItems: "center",
            }}
        >
            {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
                <Button key={size} {...args} size={size}>
                    {size.toUpperCase()}
                </Button>
            ))}
        </div>
    ),
};

export const Motifs: StoryObj<typeof Button> = {
    render: (args) => (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            {(
                [
                    "soul",
                    "heart",
                    "orangesicle",
                    "lemon",
                    "royal",
                    "rosey",
                    "grass",
                ] as const
            ).map((motif) => (
                <Button key={motif} {...args} motif={motif}>
                    {motif}
                </Button>
            ))}
        </div>
    ),
};

export const Disabled: StoryObj<typeof Button> = {
    args: {
        isDisabled: true,
        onPress: fn(),
    },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const button = canvas.getByRole("button", { name: "Button" });

        await userEvent.click(button);
        await expect(args.onPress).not.toHaveBeenCalled();
    },
};
