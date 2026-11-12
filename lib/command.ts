export const OPEN_COMMAND_EVENT = "amaan:open-command";

export function openCommandMenu() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_COMMAND_EVENT));
}
