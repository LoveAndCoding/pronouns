"use client";
import type { HTMLAttributes, ReactNode } from "react";
import { mergeProps } from "react-aria";
import { Link } from "react-aria-components";

import { FooterList } from "../footer-list/footer-list";
import { Text } from "../text/text";

import styles from "./footer.module.css";

export interface FooterProps extends HTMLAttributes<HTMLElement> {
    className?: string;
}

export function Footer({ ...otherProps }: FooterProps) {
    const mergedProps = mergeProps(otherProps, {
        className: styles.footer,
    });

    return (
        <footer {...mergedProps}>
            <div className={styles.inner}>
                <FooterSection>
                    <FooterHeading>About This Space</FooterHeading>
                    <div>
                        <Text as="p" variant="small-paragraph">
                            A free resource for sharing and learning about
                            pronouns.
                        </Text>
                        <Text
                            as="p"
                            variant="small-paragraph"
                            className={styles.madeWithLove}
                        >
                            <span
                                role="img"
                                aria-label="Love"
                                className={styles.love}
                            >
                                ❤
                            </span>
                            Made with love for everyone
                        </Text>
                    </div>
                </FooterSection>
                <FooterSection>
                    <FooterHeading>Quick Links</FooterHeading>
                    <FooterList
                        items={[
                            { label: "Learn About Pronouns", href: "/learn" },
                            { label: "Create Your Sticker", href: "/sticker" },
                        ]}
                    />
                </FooterSection>
                <FooterSection>
                    <FooterHeading>Pronoun Examples</FooterHeading>
                    <FooterList
                        items={[
                            { label: "she/her", href: "/q/she-her" },
                            { label: "he/him", href: "/q/he-him" },
                            { label: "they/them", href: "/q/they-them" },
                            { label: "ze/zir", href: "/q/ze-zir" },
                        ]}
                    />
                </FooterSection>
                <FooterSection>
                    <FooterHeading>Crisis Support</FooterHeading>
                    <FooterList
                        items={[
                            {
                                label: "Trevor Project",
                                href: "tel:18664887386",
                            },
                            {
                                label: "Trans Lifeline",
                                href: "tel:18775658860",
                            },
                            { label: "Call or text 988", href: "tel:988" },
                        ]}
                    />
                </FooterSection>
                <Text
                    as="p"
                    variant="small-paragraph"
                    className={styles.copyright}
                >
                    &copy; {new Date().getFullYear()} pronouns.lgbt • A
                    companion to{" "}
                    <Link href="https://gender.lgbt" className={styles.link}>
                        gender.lgbt
                    </Link>{" "}
                    • All resources are free to use
                </Text>
            </div>
        </footer>
    );
}

export interface FooterSectionProps {
    children: ReactNode;
}

export function FooterSection({ children }: FooterSectionProps) {
    return <section className={styles.section}>{children}</section>;
}

export interface FooterHeadingProps {
    children: ReactNode;
}

export function FooterHeading({ children }: FooterHeadingProps) {
    return (
        <Text as="h3" variant="heading-6" className={styles.heading}>
            {children}
        </Text>
    );
}
