import { ElementType, ReactNode } from "react";
import { mergeProps } from "react-aria";

import styles from "./text.module.css";

export interface TextProps<T extends ElementType> {
    as?: T;
    className?: string;
    variant?:
        | "extra-small-paragraph"
        | "small-paragraph"
        | "paragraph"
        | "large-paragraph"
        | "display"
        | "title"
        | "subtitle"
        | "heading-1"
        | "heading-2"
        | "heading-3"
        | "heading-4"
        | "heading-5"
        | "heading-6";
    children: ReactNode;
}

export function Text<T extends ElementType>({
    as,
    variant = "paragraph",
    ...otherProps
}: TextProps<T>) {
    const Component = as ?? "p";

    const props = mergeProps(otherProps, {
        className: [styles.text, styles[variant]].filter(Boolean).join(" "),
    });
    return <Component {...props} />;
}
