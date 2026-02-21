import {
    Link as AriaLink,
    LinkProps as AriaLinkProps,
} from "react-aria-components";

import styles from "./link.module.css";
import { mergeProps } from "react-aria";
import { Text } from "../text/text";
import { useMotif } from "@/hooks/use-motif";

export interface LinkProps extends AriaLinkProps {}

export const Link = ({ ...otherProps }: LinkProps) => {
    const props = mergeProps(
        otherProps,
        {
            className: styles.link,
        },
        useMotif("soul"),
    );

    return <Text as={AriaLink} {...props} />;
};
