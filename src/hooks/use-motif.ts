import styles from "./use-motif.module.css";

export type Motif =
    | "soul"
    | "heart"
    | "orangesicle"
    | "lemon"
    | "royal"
    | "rosey"
    | "grass"
    | "gray"
    | "blue-gray";

export function useMotif(motif: Motif) {
    return {
        className: [styles.motif, styles[motif]].filter(Boolean).join(" "),
        "data-motif": motif,
    };
}
