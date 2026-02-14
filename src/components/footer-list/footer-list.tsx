import type { HTMLAttributes, ReactNode } from "react";
import { mergeProps } from "react-aria";

import { Link } from "@/components/link/link";

import styles from "./footer-list.module.css";

export interface FooterListItem {
    label: ReactNode;
    href?: string;
}

export interface FooterListProps extends HTMLAttributes<HTMLUListElement> {
    items: FooterListItem[];
    className?: string;
}

export function FooterList({ items, className, ...otherProps }: FooterListProps) {
    const mergedProps = mergeProps(otherProps, {
        className: [styles.list, className].filter(Boolean).join(" "),
    });

    return (
        <ul {...mergedProps}>
            {items.map((item, index) => (
                <li
                    key={`${item.href ?? "item"}-${index}`}
                    className={styles.item}
                >
                    {item.href ? (
                        <Link className={styles.link} href={item.href}>
                            {item.label}
                        </Link>
                    ) : (
                        <span className={styles.text}>{item.label}</span>
                    )}
                </li>
            ))}
        </ul>
    );
}
