import type { HTMLAttributes, ReactNode } from "react";
import { mergeProps } from "react-aria";

import { Motif, useMotif } from "@/hooks/use-motif";

import styles from "./dot.module.css";

export type DotSize = "sm" | "md" | "lg" | "xl";

export interface DotProps extends HTMLAttributes<HTMLSpanElement> {
    children: ReactNode;
    size?: DotSize;
    motif?: Motif;
}

export function Dot({
    children,
    size = "md",
    motif,
    ...otherProps
}: DotProps) {
    const motifProps = useMotif(motif ?? "rosey");
    const mergedProps = mergeProps(
        otherProps,
        {
            className: [styles.dot, styles[size]].filter(Boolean).join(" "),
            "data-size": size,
        },
        motif ? motifProps : undefined,
    );

    return <span {...mergedProps}>{children}</span>;
}
