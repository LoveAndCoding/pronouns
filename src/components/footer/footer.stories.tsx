import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Footer, FooterHeading, FooterSection } from "./footer";
import { FooterList } from "../footer-list/footer-list";

const meta: Meta<typeof Footer> = {
    title: "Components/Footer",
    component: Footer,
};

export default meta;

export const Default: StoryObj<typeof Footer> = {
    parameters: {
        layout: "fullscreen",
    },
};
