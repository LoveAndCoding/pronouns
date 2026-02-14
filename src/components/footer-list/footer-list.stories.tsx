import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { FooterList } from "./footer-list";

const meta: Meta<typeof FooterList> = {
    title: "Components/FooterList",
    component: FooterList,
    args: {
        items: [
            { label: "Learn About Pronouns", href: "/learn" },
            { label: "Create Your Sticker", href: "/sticker" },
            { label: "gender.lgbt", href: "https://gender.lgbt" },
        ],
    },
};

export default meta;

export const Default: StoryObj<typeof FooterList> = {
    render: (args) => (
        <div
            style={{
                background: "var(--color-footer-bg)",
                padding: "24px",
            }}
        >
            <FooterList {...args} />
        </div>
    ),
};
