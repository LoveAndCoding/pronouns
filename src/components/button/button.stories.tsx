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

export const Appearances: StoryObj<typeof Button> = {
    render: (args) => (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Button {...args} appearance="pill">
                Pill
            </Button>
            <Button
                {...args}
                appearance="pill"
                startIcon={<span aria-hidden="true">★</span>}
            >
                With Icon
            </Button>
            <Button {...args} appearance="pill" isDisabled>
                Disabled Pill
            </Button>
        </div>
    ),
};

export const States: StoryObj<typeof Button> = {
    render: (args) => (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Button {...args} data-testid="default">
                Default
            </Button>
            <Button {...args} data-testid="focus">
                Focus
            </Button>
            <Button {...args} data-testid="hover">
                Hover
            </Button>
            <Button {...args} aria-pressed="true">
                Pressed
            </Button>
            <Button {...args} isDisabled>
                Disabled
            </Button>
        </div>
    ),
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const defaultButton = canvas.getByTestId("default");
        const focusButton = canvas.getByTestId("focus");
        const hoverButton = canvas.getByTestId("hover");

        defaultButton.focus();
        await userEvent.tab();

        await userEvent.hover(hoverButton);
        await expect(hoverButton).toHaveAttribute("data-hovered");
    },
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
