import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text } from "./text";
import { expect, within } from "storybook/test";

const meta: Meta<typeof Text> = {
    title: "Components/Text",
    component: Text,
    args: {
        children: "You are valid, you are loved, you are important.",
    },
};

export default meta;

export const Default: StoryObj<typeof Text> = {};

export const Variants: StoryObj<typeof Text> = {
    render: (args) => (
        <table>
            <thead>
                <tr>
                    <th>Variant</th>
                    <th>Example</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Extra Small Paragraph</td>
                    <td>
                        <Text {...args} variant="extra-small-paragraph" />
                    </td>
                </tr>
                <tr>
                    <td>Small Paragraph</td>
                    <td>
                        <Text {...args} variant="small-paragraph" />
                    </td>
                </tr>
                <tr>
                    <td>Paragraph</td>
                    <td>
                        <Text {...args} variant="paragraph" />
                    </td>
                </tr>
                <tr>
                    <td>Large Paragraph</td>
                    <td>
                        <Text {...args} variant="large-paragraph" />
                    </td>
                </tr>
                <tr>
                    <td>Display</td>
                    <td>
                        <Text {...args} variant="display" />
                    </td>
                </tr>
                <tr>
                    <td>Title</td>
                    <td>
                        <Text {...args} variant="title" />
                    </td>
                </tr>
                <tr>
                    <td>Subtitle</td>
                    <td>
                        <Text {...args} variant="subtitle" />
                    </td>
                </tr>
                <tr>
                    <td>Heading 1</td>
                    <td>
                        <Text {...args} variant="heading-1" />
                    </td>
                </tr>
                <tr>
                    <td>Heading 2</td>
                    <td>
                        <Text {...args} variant="heading-2" />
                    </td>
                </tr>
                <tr>
                    <td>Heading 3</td>
                    <td>
                        <Text {...args} variant="heading-3" />
                    </td>
                </tr>
                <tr>
                    <td>Heading 4</td>
                    <td>
                        <Text {...args} variant="heading-4" />
                    </td>
                </tr>
                <tr>
                    <td>Heading 5</td>
                    <td>
                        <Text {...args} variant="heading-5" />
                    </td>
                </tr>
                <tr>
                    <td>Heading 6</td>
                    <td>
                        <Text {...args} variant="heading-6" />
                    </td>
                </tr>
            </tbody>
        </table>
    ),
};

export const AsElement: StoryObj<typeof Text> = {
    args: {
        as: "h1",
        children: "Heading 1",
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const heading = canvas.getByRole("heading", { level: 1 });
        expect(heading).toHaveTextContent("Heading 1");
    },
    tags: ["test"],
};
