import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/**
 * The site's dropdown (first drawn for The Feed's sort menu): a
 * panel under its trigger or field, a 1px border on the popover surface
 * with 4px inset, holding options in Figtree 14px (Bold when it is the
 * current choice, SemiBold otherwise) on 12px padding, `bg-muted` under the
 * pointer, keyboard focus or the active descendant. The Feed's sort menu
 * and the NeighborNets search's suggestions both use it.
 *
 * Place the panel with `className` (its side and width); it opens from
 * `top-full` with a 4px gap. Semantics stay with the caller: a group of
 * buttons (`as="div"` / `as="button"`) or a listbox (`as="ul"` /
 * `as="li"`, with the roles and ids).
 */
export function DropdownPanel({
  as: Tag = "div",
  className,
  ...props
}: HTMLAttributes<HTMLElement> & { as?: "div" | "ul" }) {
  return (
    <Tag
      {...props}
      className={cn(
        "absolute top-full z-20 mt-1 border border-border bg-popover p-1",
        className,
      )}
    />
  );
}

/** One option in a DropdownPanel. */
export function DropdownOption({
  as: Tag = "button",
  selected = false,
  highlighted = false,
  className,
  ...props
}: HTMLAttributes<HTMLElement> & {
  as?: "button" | "li";
  /** The current choice (Bold). */
  selected?: boolean;
  /** Under the arrow keys (a listbox's active descendant). */
  highlighted?: boolean;
}) {
  return (
    <Tag
      {...(Tag === "button" ? { type: "button" as const } : null)}
      {...props}
      className={cn(
        "block w-full cursor-pointer p-3 text-left text-nav text-popover-foreground transition-colors outline-none hover:bg-muted focus-visible:bg-muted motion-reduce:transition-none",
        selected ? "font-bold" : "font-semibold",
        highlighted && "bg-muted",
        className,
      )}
    />
  );
}
