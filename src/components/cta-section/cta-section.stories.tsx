import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "../button/button";
import { CtaSection } from "./cta-section";

const meta: Meta<typeof CtaSection> = {
    title: "Components/CtaSection",
    component: CtaSection,
    args: {
        title: "Ready to share your pronouns?",
        body: "Create a custom sticker and get your personal pronoun page — it's free and takes less than a minute.",
    },
};

export default meta;

export const Default: StoryObj<typeof CtaSection> = {
    render: (args) => (
        <CtaSection
            {...args}
            action={
                <Button appearance="pill" motif="rosey">
                    Create Your Sticker
                </Button>
            }
        />
    ),
};
