"use client";

import { useEffect } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]';

function getFocusable(dialog: HTMLElement) {
  return Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (element) => element.tabIndex >= 0 && element.offsetParent !== null,
  );
}

/**
 * Locks body scroll, closes on Escape, moves focus into the dialog and keeps
 * Tab focus inside the element marked with data-dialog="true". Restores focus
 * on close.
 */
export function useDialog(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function getDialog() {
      const dialogs = Array.from(
        document.querySelectorAll<HTMLElement>('[data-dialog="true"]'),
      );

      // Prefer the dialog that already holds focus, otherwise the last one
      // rendered, so stacked dialogs do not steal each other's focus trap.
      return (
        dialogs.find((dialog) => dialog.contains(document.activeElement)) ??
        dialogs[dialogs.length - 1] ??
        null
      );
    }

    // Move focus inside the dialog if the trigger lives outside it.
    const initialDialog = getDialog();
    if (initialDialog && !initialDialog.contains(document.activeElement)) {
      getFocusable(initialDialog)[0]?.focus();
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = getDialog();
      if (!dialog) return;

      const focusable = getFocusable(dialog);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [open, onClose]);
}
