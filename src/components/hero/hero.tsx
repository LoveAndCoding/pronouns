import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { mergeProps } from "react-aria";

import styles from "./hero.module.css";
import { Text } from "../text/text";
import { useMotif } from "@/hooks/use-motif";
import { Button } from "../button/button";

export interface HeroProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
    title: ReactNode;
    subtitle: ReactNode;
    primaryAction?: ReactNode;
    secondaryAction?: ReactNode;
    as?: ElementType;
}

export function Hero({
    title,
    subtitle,
    primaryAction,
    secondaryAction,
    as,
    ...otherProps
}: HeroProps) {
    const Component = as ?? "section";
    const mergedProps = mergeProps(
        otherProps,
        {
            className: styles.hero,
        },
        useMotif("rosey"),
    );

    return (
        <Component {...mergedProps}>
            <Text as="h1" variant="display">
                pronouns<span className={styles.highlight}>.</span>lgbt
            </Text>
            <Text variant="subtitle" className={styles.subtitle}>
                Share your pronouns. Understand others. Make the internet more
                inclusive.
            </Text>
            <div className={styles.actions}>
                <Button appearance="pill" motif="inherit">
                    Create Your Sticker
                </Button>
                <Button appearance="pill" treatment="text" motif="inherit">
                    Learn About Pronouns
                </Button>
            </div>
        </Component>
    );
}
