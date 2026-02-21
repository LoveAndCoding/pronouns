"use client";
import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { mergeProps } from "react-aria";

import styles from "./cta-section.module.css";
import { Text } from "../text/text";

export interface CtaSectionProps extends Omit<
    HTMLAttributes<HTMLElement>,
    "title"
> {
    title: ReactNode;
    body: ReactNode;
    action?: ReactNode;
    as?: ElementType;
}

export function CtaSection({
    title,
    body,
    action,
    as,
    ...otherProps
}: CtaSectionProps) {
    const Component = as ?? "section";
    const mergedProps = mergeProps(otherProps, {
        className: styles.section,
    });

    return (
        <Component {...mergedProps}>
            <Text as="h2" variant="heading-1" className={styles.title}>
                {title}
            </Text>
            <Text variant="large-paragraph" className={styles.body}>
                {body}
            </Text>
            {action ? <div className={styles.action}>{action}</div> : null}
        </Component>
    );
}
