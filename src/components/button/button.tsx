"use client";
import {
    Button as AriaButton,
    ButtonProps as AriaButtonProps,
} from "react-aria-components";
import { mergeProps } from "react-aria";
import type { ReactNode } from "react";

import { useMotif } from "@/hooks/use-motif";

import styles from "./button.module.css";

export type ButtonTreatment = "fill" | "outline" | "text";
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";
export type ButtonMotif =
    | "soul"
    | "heart"
    | "orangesicle"
    | "lemon"
    | "royal"
    | "rosey"
    | "grass";

export interface ButtonProps extends AriaButtonProps {
    treatment?: ButtonTreatment;
    size?: ButtonSize;
    motif?: ButtonMotif | "inherit";
    appearance?: "default" | "pill";
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    "data-hovered"?: boolean;
    "data-pressed"?: boolean;
    "data-focus-visible"?: boolean;
}

export const Button = ({
    treatment = "fill",
    size = "md",
    motif = "soul",
    appearance = "default",
    startIcon,
    endIcon,
    className,
    children,
    ...otherProps
}: ButtonProps) => {
    const props = mergeProps(
        otherProps,
        {
            className: [
                styles.button,
                styles[treatment],
                styles[size],
                appearance === "default" ? null : styles[appearance],
                className,
            ]
                .filter(Boolean)
                .join(" "),
            "data-treatment": treatment,
            "data-size": size,
            "data-appearance": appearance,
        },
        motif === "inherit" ? undefined : useMotif(motif),
    );

    return (
        <AriaButton {...props}>
            {(renderProps) => {
                const resolvedChildren =
                    typeof children === "function"
                        ? children(renderProps)
                        : (children ?? renderProps.defaultChildren);

                return (
                    <span className={styles.content}>
                        {startIcon ? (
                            <span className={styles.icon} data-slot="start">
                                {startIcon}
                            </span>
                        ) : null}
                        <span className={styles.label}>{resolvedChildren}</span>
                        {endIcon ? (
                            <span className={styles.icon} data-slot="end">
                                {endIcon}
                            </span>
                        ) : null}
                    </span>
                );
            }}
        </AriaButton>
    );
};
