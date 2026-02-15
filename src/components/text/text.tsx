import { ComponentPropsWithoutRef, ElementType } from "react";
import { mergeProps } from "react-aria";

import styles from "./text.module.css";

export type TextProps<T extends ElementType> = {
    as?: T;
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
};

export function Text<T extends ElementType = "p">({
    as,
    variant = "paragraph",
    ...otherProps
}: TextProps<T> & ComponentPropsWithoutRef<T>) {
    const Component = as ?? "p";

    const props = mergeProps(otherProps, {
        className: [styles.text, styles[variant]].filter(Boolean).join(" "),
    }) as ComponentPropsWithoutRef<T>;
    return <Component {...props} />;
}
