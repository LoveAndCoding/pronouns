import {
    Button as AriaButton,
    ButtonProps as AriaButtonProps,
} from "react-aria-components";
import { mergeProps } from "react-aria";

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
    motif?: ButtonMotif;
    "data-hovered"?: boolean;
    "data-pressed"?: boolean;
    "data-focus-visible"?: boolean;
}

export const Button = ({
    treatment = "fill",
    size = "md",
    motif = "soul",
    className,
    ...otherProps
}: ButtonProps) => {
    const props = mergeProps(otherProps, {
        className: [styles.button, styles[treatment], styles[size], className]
            .filter(Boolean)
            .join(" "),
        "data-treatment": treatment,
        "data-size": size,
        "data-motif": motif,
    });

    return <AriaButton {...props} />;
};
