import { cn } from "@/lib/utils";

import styles from "./field-line.module.css";

/**
 * The site's shared text field line (field-line.module.css): put it on the
 * box that holds the input (its padding and contents are the caller's).
 * A grey underline at rest (Obsidian at 64%: 5.3:1 on Warm Snow); on
 * focus within, an Obsidian line grows from the centre out to both edges,
 * and it stays once the field holds something. Used by every
 * text field: the Contact form's, The Feed's search and the NeighborNets
 * search.
 */
export const fieldLine = cn(
  styles.field,
  "before:bg-brand-obsidian/64 after:bg-brand-obsidian",
);

/**
 * The shared field's placeholder (put it on the input itself): at rest the
 * same grey as the resting line (5.3:1 on Warm Snow, readable), so an
 * empty field reads as dormant;
 * Obsidian while the field has focus. What's typed is the caller's colour.
 */
export const fieldText =
  "placeholder:text-brand-obsidian/64 focus:placeholder:text-brand-obsidian";
