import type { HTMLAttributes } from "react";
import { mergeProps } from "react-aria";

import styles from "./divider.module.css";

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
    className?: string;
}

export function Divider({ ...otherProps }: DividerProps) {
    const mergedProps = mergeProps(otherProps, {
        className: styles.divider,
    });

    return <hr {...mergedProps} />;
}
