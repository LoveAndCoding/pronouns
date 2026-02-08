import {
    Link as AriaLink,
    LinkProps as AriaLinkProps,
} from "react-aria-components";

import styles from "./link.module.css";
import { mergeProps } from "react-aria";

export interface LinkProps extends AriaLinkProps {
    appearance?: "link" | "button";
}

export const Link = ({ appearance, ...otherProps }: LinkProps) => {
    const props = mergeProps(otherProps, {
        className: appearance === "button" ? styles.button : styles.link,
        "data-appearance": appearance,
    });

    return <AriaLink {...props} />;
};
