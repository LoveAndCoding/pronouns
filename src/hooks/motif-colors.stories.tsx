import { Motif, useMotif } from "@/hooks/use-motif";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { CSSProperties } from "react";

const meta: Meta = {
    title: "Foundations/Colors/Motifs",
};

export default meta;

const motifFamilies = [
    { label: "Soul", varName: "--soul" },
    { label: "Heart", varName: "--heart" },
    { label: "Orangesicle", varName: "--orangesicle" },
    { label: "Lemon", varName: "--lemon" },
    { label: "Royal", varName: "--royal" },
    { label: "Rosey", varName: "--rosey" },
    { label: "Grass", varName: "--grass" },
    { label: "Gray", varName: "--gray" },
    { label: "Blue Gray", varName: "--blue-gray" },
] as const;

const motifSteps = [
    100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1300, 1400,
    1500, 1600, 1700, 1800, 1900, 2000,
] as const;

export const AllMotifs: StoryObj = {
    render: () => (
        <div
            style={{
                background: "var(--color-page-bg)",
                color: "var(--color-text-primary)",
                padding: "24px",
                display: "grid",
                gap: "32px",
            }}
        >
            {motifFamilies.map((family) => {
                const motifStyle: CSSProperties & { "--color-motif": string } =
                    {
                        "--color-motif": `var(${family.varName})`,
                    };

                return (
                    <section
                        key={family.label}
                        style={{
                            display: "grid",
                            gap: "12px",
                            ...motifStyle,
                        }}
                        {...useMotif(family.label as Motif)}
                    >
                        <header
                            style={{
                                display: "flex",
                                alignItems: "baseline",
                                justifyContent: "space-between",
                                gap: "12px",
                                flexWrap: "wrap",
                            }}
                        >
                            <h2
                                style={{
                                    margin: 0,
                                    fontSize: "20px",
                                    lineHeight: "28px",
                                }}
                            >
                                {family.label}
                            </h2>
                            <span
                                style={{
                                    color: "var(--color-text-muted)",
                                    fontSize: "14px",
                                }}
                            >
                                {family.varName}
                            </span>
                        </header>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns:
                                    "repeat(auto-fit, minmax(120px, 1fr))",
                                gap: "12px",
                            }}
                        >
                            {motifSteps.map((step) => (
                                <div
                                    key={step}
                                    style={{
                                        display: "grid",
                                        gap: "8px",
                                        alignItems: "start",
                                    }}
                                >
                                    <div
                                        style={{
                                            height: "72px",
                                            borderRadius: "12px",
                                            border: "1px solid var(--color-border-subtle)",
                                            background: `var(--motif-${step})`,
                                        }}
                                    />
                                    <div
                                        style={{
                                            fontSize: "12px",
                                            color: "var(--color-text-muted)",
                                        }}
                                    >
                                        <div>{`--motif-${step}`}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                );
            })}
        </div>
    ),
};
