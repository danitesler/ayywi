import { cx } from "../../lib/cx";
import { Alert02Icon, Cancel01Icon, CancelCircleIcon, CheckmarkCircle02Icon, Copy01Icon, InformationCircleIcon, PlayIcon, Tick02Icon } from "../../lib/icons";
import { supportsPopover } from "../../lib/position";
import { iconSvg } from "../icon/icon";
import { enhanceTooltip, tooltipClass, tooltipContentClass } from "../tooltip/tooltip";

export const toastVariants = ["default", "success", "warning", "destructive", "info", "card", "long", "text"] as const;
export type ToastVariant = (typeof toastVariants)[number];
export const toastPositions = ["bottom-end", "bottom-start", "bottom-center", "top-end", "top-start", "top-center"] as const;
export type ToastPosition = (typeof toastPositions)[number];

export interface ToastClassOptions {
  variant?: ToastVariant;
  className?: string;
}

export function toastClass({ variant = "default", className }: ToastClassOptions = {}): string {
  return cx("ayy-toast", variant !== "default" && `ayy-toast--${variant}`, className);
}

export interface ToastAction {
  label: string;
  onClick: () => void;
  /** Button look. Default "secondary". */
  variant?: "secondary" | "outline" | "ghost";
  /** Accessible name when the label is short. */
  ariaLabel?: string;
}

export interface ToastOptions {
  title?: string;
  description?: string;
  variant?: ToastVariant;
  /** Milliseconds before it hides itself. Default 5000. Use Infinity to keep it until dismissed. */
  duration?: number;
  /** One action button, e.g. { label: "Undo", onClick }. The toast closes after it runs. */
  action?: { label: string; onClick: () => void };
  /** Several buttons, after action when both are given. Each closes the toast after it runs. */
  actions?: ToastAction[];
  /** "text" variant: the text shown in a small scrollable preview under the title. A string keeps its line breaks;
      pass an element (a list, headings, bold, code) for formatted content. */
  preview?: string | Node;
  /** Show a copy button to copy the message or custom text to clipboard. Default true for "long" and "text" variants. */
  copyable?: boolean;
  /** Custom text to copy to clipboard (defaults to message, or message + description). */
  copyText?: string;
  /** Reuse an id to replace a toast that's still showing (e.g. "Saving…" → "Saved"). */
  id?: string;
}

export type CardToastStatusTone = "success" | "busy" | "error";

export interface CardToastStatus {
  tone: CardToastStatusTone;
  text: string;
}

export interface CardToastMedia {
  type: "video" | "gif";
  duration: string;
}

export interface CardToastAction {
  label: string;
  onClick: (event: MouseEvent) => void;
  variant?: "primary" | "secondary";
  className?: string;
}

export interface CardToastCornerAction {
  label: string;
  icon: string;
  onClick: (event: MouseEvent) => void;
  className?: string;
}

export interface CardToastOptions {
  /** Main image or video thumbnail url. */
  src: string;
  /** Accessible alt text for the preview. */
  alt?: string;
  /** Optional blurred backdrop url (defaults to src). */
  backdrop?: string;
  /** The picture's shape, width ÷ height (1.6, or "1440 / 900"). The card follows it between 6.75rem and 14rem tall,
      with a blurred copy filling the rest. Default 16 / 10. */
  ratio?: number | string;
  /** Media type and duration badge, e.g. { type: "video", duration: "0:42" }. */
  media?: CardToastMedia;
  /** Split card layout with media preview thumbnail and text details side-by-side or stacked. */
  split?: boolean | "horizontal" | "vertical";
  /** Optional title for split card toasts. */
  title?: string;
  /** Optional description for split card toasts. */
  description?: string;
  /** Action buttons rendered in text block (for split cards) or center scrim (for full cards). */
  actions?: CardToastAction[];
  /** Primary and secondary buttons in center scrim, e.g. Copy, Save. */
  centerActions?: CardToastAction[];
  /** Corner icon buttons in the hover scrim. */
  topActions?: CardToastCornerAction[];
  bottomStartActions?: CardToastCornerAction[];
  bottomEndActions?: CardToastCornerAction[];
  /** Optional initial status badge shown at the bottom. */
  status?: CardToastStatus;
  /** Milliseconds before it hides itself. Default 6000. Use Infinity to keep it until dismissed. */
  duration?: number;
  /** Reuse an id to replace a card toast that's still showing. */
  id?: string;
  /** Called when the card is double-clicked. */
  onDoubleClick?: () => void;
  /** Accessible label for the close button. Default config.closeLabel or "Dismiss". */
  closeLabel?: string;
}

export interface ToasterOptions {
  position?: ToastPosition;
  /** Accessible name of the notifications region. Translate it. */
  label?: string;
  /** Accessible name of each toast's close button. Translate it. */
  closeLabel?: string;
  /** Label of the "Clear all" button shown when the stack is open. Translate it. */
  clearLabel?: string;
}

export interface ToastHandle {
  id: string;
  dismiss: () => void;
}

export interface CardToastHandle extends ToastHandle {
  /** Update or show an inline status badge (e.g. "Copied", "Uploading…"). Pass clearAfter ms to auto-hide the badge. */
  status: (status: CardToastStatus | null, clearAfter?: number) => void;
}

export const toastCloseIcon = /* @__PURE__ */ iconSvg(Cancel01Icon, { name: "x" });
export const toastCopyIcon = /* @__PURE__ */ iconSvg(Copy01Icon, { name: "copy" });
export const toastCopiedIcon = /* @__PURE__ */ iconSvg(Tick02Icon, { name: "check" });
export const toastSuccessIcon = /* @__PURE__ */ iconSvg(CheckmarkCircle02Icon, { name: "circle-check" });
export const toastWarningIcon = /* @__PURE__ */ iconSvg(Alert02Icon, { name: "triangle-alert" });
export const toastInfoIcon = /* @__PURE__ */ iconSvg(InformationCircleIcon, { name: "info" });
export const toastErrorIcon = /* @__PURE__ */ iconSvg(CancelCircleIcon, { name: "circle-x" });
export const toastPlayIcon = /* @__PURE__ */ iconSvg(PlayIcon, { name: "play", size: "sm" });

const VARIANT_ICONS: Record<string, string> = {
  success: toastSuccessIcon,
  warning: toastWarningIcon,
  destructive: toastErrorIcon,
  info: toastInfoIcon,
};

let config: Required<ToasterOptions> = { position: "bottom-end", label: "Notifications", closeLabel: "Dismiss", clearLabel: "Clear all" };

interface LiveToastEntry {
  el: HTMLElement;
  dismiss: () => void;
  pause: () => void;
  resume: () => void;
}

const live = new Map<string, LiveToastEntry>();
let counter = 0;

/** A toast's height with nothing forcing it (behind the front toast, CSS gives it the front one's height). */
function naturalHeight(el: HTMLElement): number {
  el.setAttribute("data-measuring", "");
  const h = el.offsetHeight;
  el.removeAttribute("data-measuring");
  return h || 56;
}

/**
 * Every toast in the stack gets an explicit height (--_toast-h), measured once as it arrives, so CSS can animate
 * height: toasts behind the front take its height while the stack is closed, and each grows back to its own when it
 * opens. Measuring again would cut short a running animation, so only `remeasure` (a window resize) does.
 */
/**
 * Wrap a toast's icon button in an ayywi tooltip (top layer, so a card's overflow can't clip it) that names it.
 * `cleanups` collects the teardown for when the toast is removed. Returns the element to append.
 */
function withTooltip(button: HTMLElement, label: string, cleanups: (() => void)[], side?: "top" | "bottom"): HTMLElement {
  button.removeAttribute("title");
  const host = document.createElement("span");
  host.className = tooltipClass;
  const tip = document.createElement("span");
  tip.className = tooltipContentClass;
  tip.setAttribute("role", "tooltip");
  if (side) tip.setAttribute("data-side", side);
  tip.textContent = label;
  host.append(button, tip);
  cleanups.push(enhanceTooltip(host));
  return host;
}

function syncIndices(host: HTMLElement, remeasure = false): void {
  // Elements are in order of creation. We assign reverse index: newest = 0, older = 1, 2...
  const toasts = Array.from(host.querySelectorAll<HTMLElement>(".ayy-toast:not([data-leaving])"));
  // While Clear all runs, the stack keeps its layout so every toast slides off from where it is.
  if (host.hasAttribute("data-clearing")) return;
  const count = toasts.length;
  let accumulatedHeight = 0;
  const gap = 10;
  const peek = 14;
  const scaleStep = 0.05;

  const heights = toasts.map((el) => {
    const stored = Number.parseFloat(el.style.getPropertyValue("--_toast-h"));
    if (stored > 0 && !remeasure) return stored;
    const h = naturalHeight(el);
    el.style.setProperty("--_toast-h", `${h}px`);
    return h;
  });

  const frontH = count > 0 ? heights[count - 1] : 56;
  host.style.setProperty("--_toast-front-height", `${frontH}px`);
  // The front toast is never forced to another size, so its width is always its own.
  if (count > 0) host.style.setProperty("--_toast-front-width", `${toasts[count - 1].offsetWidth}px`);

  const isExpanded = host.hasAttribute("data-expanded");

  for (let i = count - 1; i >= 0; i--) {
    const el = toasts[i];
    const revIndex = count - 1 - i;
    const h = heights[i];

    el.style.setProperty("--_toast-index", String(revIndex));
    el.style.setProperty("--_toast-offset-y", `${accumulatedHeight}px`);
    el.style.setProperty("--_toast-peek", `${revIndex * peek}px`);
    el.style.setProperty("--_toast-scale", String(Math.max(0, 1 - revIndex * scaleStep)));
    el.style.setProperty("z-index", String(1000 - revIndex));

    if (revIndex === 0 || isExpanded) {
      el.removeAttribute("data-behind");
    } else {
      el.setAttribute("data-behind", "");
    }

    if (revIndex >= 5 && !isExpanded) {
      el.setAttribute("data-limited", "");
    } else {
      el.removeAttribute("data-limited");
    }

    accumulatedHeight += h + gap;
  }

  if (count > 0) {
    const collapsedH = frontH + peek * Math.min(count - 1, 4);
    host.style.setProperty("--_toast-collapsed-height", `${collapsedH}px`);
    // Room for the "Clear all" button and empty space when there is more than one toast to clear
    const clearRoom = count > 1 ? 56 : 0;
    host.style.setProperty("--_toast-expanded-height", `${accumulatedHeight + clearRoom}px`);
    if (count > 1) host.setAttribute("data-multiple", "");
    else host.removeAttribute("data-multiple");
  } else {
    host.removeAttribute("data-expanded");
    host.style.removeProperty("--_toast-front-height");
    host.style.removeProperty("--_toast-front-width");
    host.style.removeProperty("--_toast-collapsed-height");
    host.style.removeProperty("--_toast-expanded-height");
  }
}

function region(): HTMLElement {
  let el = document.querySelector<HTMLElement>(".ayy-toaster[data-ayy-toaster]");
  if (!el) {
    el = document.createElement("section");
    el.className = "ayy-toaster";
    el.setAttribute("data-ayy-toaster", "");
    el.setAttribute("aria-live", "polite");
    el.setAttribute("aria-relevant", "additions");
    if (supportsPopover()) el.setAttribute("popover", "manual");

    const toaster = el;
    let toastScrollY = 0;
    let scrollingTimer = 0;

    // Hover and focus expand the deck and pause countdowns across all toasts in the stack
    // Closing waits a beat: while the stack opens, cards move and grow, and the pointer can cross a gap for a frame.
    // Closing at once would move the cards back under it, open the stack again, and loop (the stack blinks).
    let collapseTimer = 0;
    const expand = () => {
      window.clearTimeout(collapseTimer);
      if (toaster.hasAttribute("data-expanded")) return;
      toaster.setAttribute("data-expanded", "");
      syncIndices(toaster);
      for (const entry of live.values()) entry.pause();
    };
    const collapse = () => {
      window.clearTimeout(collapseTimer);
      collapseTimer = window.setTimeout(close, 120);
    };
    const close = () => {
      if (toaster.matches(":hover") || toaster.contains(document.activeElement)) return;
      toaster.removeAttribute("data-expanded");
      toaster.removeAttribute("data-scrolling");
      toaster.removeAttribute("data-scrolled");
      toastScrollY = 0;
      toaster.style.removeProperty("--_toast-scroll-y");
      syncIndices(toaster);
      for (const entry of live.values()) entry.resume();
    };
    toaster.addEventListener("pointerenter", expand);
    toaster.addEventListener("pointerleave", collapse);
    toaster.addEventListener("focusin", expand);
    toaster.addEventListener("focusout", (e) => {
      if (toaster.matches(":hover")) return;
      if (toaster.contains(e.relatedTarget as Node | null)) return;
      collapse();
    });

    toaster.addEventListener(
      "wheel",
      (e) => {
        if (!toaster.hasAttribute("data-expanded")) return;
        const toasts = Array.from(toaster.querySelectorAll<HTMLElement>(".ayy-toast:not([data-leaving])"));
        if (toasts.length <= 1) return;

        e.preventDefault();
        toaster.setAttribute("data-scrolling", "");
        if (scrollingTimer) window.clearTimeout(scrollingTimer);
        scrollingTimer = window.setTimeout(() => {
          toaster.removeAttribute("data-scrolling");
          scrollingTimer = 0;
        }, 120);

        const expandedH = parseFloat(toaster.style.getPropertyValue("--_toast-expanded-height")) || 0;
        const visibleH = Math.min(window.innerHeight - 32, expandedH);
        const maxScroll = Math.max(0, expandedH - visibleH);
        if (maxScroll <= 0) return;

        const isTop = (config.position || "").startsWith("top");
        const delta = isTop ? e.deltaY : -e.deltaY;
        toastScrollY = Math.max(0, Math.min(maxScroll, toastScrollY + delta));
        toaster.style.setProperty("--_toast-scroll-y", `${toastScrollY}px`);
        toaster.toggleAttribute("data-scrolled", toastScrollY > 0);
      },
      { passive: false },
    );

    toaster.addEventListener("keydown", (e) => {
      if (!toaster.hasAttribute("data-expanded")) return;
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        const expandedH = parseFloat(toaster.style.getPropertyValue("--_toast-expanded-height")) || 0;
        const visibleH = Math.min(window.innerHeight - 32, expandedH);
        const maxScroll = Math.max(0, expandedH - visibleH);
        if (maxScroll <= 0) return;
        e.preventDefault();
        const step = 60;
        const isTop = (config.position || "").startsWith("top");
        const dir = e.key === "ArrowUp" ? (isTop ? -1 : 1) : (isTop ? 1 : -1);
        toastScrollY = Math.max(0, Math.min(maxScroll, toastScrollY + dir * step));
        toaster.style.setProperty("--_toast-scroll-y", `${toastScrollY}px`);
        toaster.toggleAttribute("data-scrolled", toastScrollY > 0);
      }
    });

    const clear = document.createElement("button");
    clear.type = "button";
    clear.className = "ayy-button ayy-button--secondary ayy-button--sm ayy-toaster__clear";
    // Clear all: every toast leaves at once, from where it is (the stack keeps its layout until they're gone).
    clear.addEventListener("click", () => {
      toaster.setAttribute("data-clearing", "");
      for (const entry of [...live.values()]) entry.dismiss();
      window.setTimeout(() => {
        toaster.removeAttribute("data-clearing");
        syncIndices(toaster);
      }, 600);
    });
    toaster.append(clear);

    // A new width rewraps text and resizes cards: measure every toast again.
    let resizeFrame = 0;
    window.addEventListener("resize", () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => syncIndices(toaster, true));
    });

    document.body.append(el);
  }
  el.setAttribute("aria-label", config.label);
  const clearBtn = el.querySelector<HTMLElement>(":scope > .ayy-toaster__clear");
  if (clearBtn) clearBtn.textContent = config.clearLabel;
  el.setAttribute("data-position", config.position);
  // A modal dialog makes everything outside it inert, top layer included. So while one is open the
  // region lives inside the topmost modal, and moves back to <body> when that dialog closes.
  const modals = document.querySelectorAll<HTMLDialogElement>("dialog:modal");
  const host: HTMLElement = modals[modals.length - 1] ?? document.body;
  if (el.parentElement !== host) {
    host.append(el);
    if (host instanceof HTMLDialogElement) {
      host.addEventListener(
        "close",
        () => {
          if (el.parentElement !== host) return;
          document.body.append(el);
          if (el.querySelector(".ayy-toast")) region();
        },
        { once: true },
      );
    }
  }
  // Re-showing puts the region at the top of the top layer, above anything opened since.
  if (el.hasAttribute("popover") && (modals.length > 0 || !el.matches(":popover-open"))) {
    if (el.matches(":popover-open")) el.hidePopover();
    el.showPopover();
  }
  return el;
}

/** Configure the shared toaster region (position, translated labels). Safe to call any time. */
export function configureToaster(options: ToasterOptions): void {
  config = { ...config, ...options };
  if (typeof document === "undefined") return;
  const el = document.querySelector<HTMLElement>(".ayy-toaster[data-ayy-toaster]");
  if (el) {
    el.setAttribute("aria-label", config.label);
    el.setAttribute("data-position", config.position);
    const clearBtn = el.querySelector<HTMLElement>(":scope > .ayy-toaster__clear");
    if (clearBtn) clearBtn.textContent = config.clearLabel;
  }
}

function showToast(message: string, options: ToastOptions = {}): ToastHandle {
  if (typeof document === "undefined") return { id: "", dismiss: () => {} };
  const id = options.id ?? `ayy-toast-${++counter}`;
  live.get(id)?.el.remove();

  const toast = document.createElement("div");
  toast.className = toastClass({ variant: options.variant });
  toast.setAttribute("data-toast-id", id);
  if (options.variant === "destructive") toast.setAttribute("role", "alert");

  // Leading icon for status variants
  const iconMarkup = options.variant ? VARIANT_ICONS[options.variant] : undefined;
  if (iconMarkup) {
    const iconWrapper = document.createElement("span");
    iconWrapper.className = "ayy-toast__icon";
    iconWrapper.setAttribute("aria-hidden", "true");
    iconWrapper.innerHTML = iconMarkup;
    toast.append(iconWrapper);
  }

  // Content block: title + optional description
  const content = document.createElement("div");
  content.className = "ayy-toast__content";

  const title = document.createElement("p");
  title.className = "ayy-toast__title";
  title.textContent = message;
  content.append(title);

  if (options.description) {
    const description = document.createElement("p");
    description.className = "ayy-toast__description";
    description.textContent = options.description;
    content.append(description);
  }
  if (options.preview != null) {
    const preview = document.createElement("div");
    preview.className = "ayy-toast__preview";
    preview.tabIndex = 0;
    preview.setAttribute("role", "region");
    preview.setAttribute("aria-label", options.description ?? message);
    if (typeof options.preview === "string") preview.textContent = options.preview;
    else preview.append(options.preview);
    content.append(preview);
  }
  toast.append(content);

  let timer = 0;
  let remaining = options.duration ?? 5000;
  let startedAt = 0;
  const cleanups: (() => void)[] = [];

  const dismiss = () => {
    if (!live.has(id) || live.get(id)?.el !== toast) return;
    live.delete(id);
    if (timer) window.clearTimeout(timer);
    toast.setAttribute("data-leaving", "");
    const host = document.querySelector<HTMLElement>(".ayy-toaster[data-ayy-toaster]");
    if (host) syncIndices(host);
    const remove = () => {
      for (const cleanup of cleanups.splice(0)) cleanup();
      toast.remove();
      if (host) {
        syncIndices(host);
        if (!host.querySelector(".ayy-toast") && host.matches(":popover-open")) host.hidePopover();
      }
    };
    toast.addEventListener("animationend", (e) => { if (e.target === toast) remove(); });
    window.setTimeout(remove, 600);
  };

  if (options.action || options.actions?.length) {
    const actions = document.createElement("div");
    actions.className = "ayy-toast__actions";
    const entries: ToastAction[] = [...(options.action ? [options.action] : []), ...(options.actions ?? [])];
    for (const action of entries) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `ayy-button ayy-button--${action.variant ?? "secondary"} ayy-button--sm`;
      button.textContent = action.label;
      if (action.ariaLabel) button.setAttribute("aria-label", action.ariaLabel);
      button.addEventListener("click", () => {
        action.onClick();
        dismiss();
      });
      actions.append(button);
    }
    toast.append(actions);
  }

  const showCopy = options.copyable ?? (options.variant === "long" || options.variant === "text");
  if (showCopy) {
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "ayy-toast__copy";
    copyBtn.setAttribute("aria-label", "Copy");
    copyBtn.innerHTML = toastCopyIcon;
    let copyResetTimer = 0;
    copyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const previewText = typeof options.preview === "string" ? options.preview : options.preview?.textContent;
      const textToCopy = options.copyText ?? previewText ?? (options.description ? `${message}\n${options.description}` : message);
      if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) return;
      // Only say "Copied" once the write has gone through; otherwise the button stays as it was, ready to try again.
      navigator.clipboard.writeText(textToCopy).then(() => {
        copyBtn.innerHTML = toastCopiedIcon;
        copyBtn.setAttribute("data-copied", "");
        copyBtn.setAttribute("aria-label", "Copied");
        copyTip.lastElementChild!.textContent = "Copied";
        if (copyResetTimer) window.clearTimeout(copyResetTimer);
        copyResetTimer = window.setTimeout(() => {
          copyBtn.innerHTML = toastCopyIcon;
          copyBtn.removeAttribute("data-copied");
          copyBtn.setAttribute("aria-label", "Copy");
          copyTip.lastElementChild!.textContent = "Copy";
        }, 1500);
      }, () => {});
    });
    const copyTip = withTooltip(copyBtn, "Copy", cleanups);
    toast.append(copyTip);
  }

  const close = document.createElement("button");
  close.type = "button";
  close.className = "ayy-toast__close";
  close.setAttribute("aria-label", config.closeLabel);
  close.innerHTML = toastCloseIcon;
  close.addEventListener("click", dismiss);
  toast.append(withTooltip(close, config.closeLabel, cleanups));

  const start = () => {
    if (!Number.isFinite(remaining)) return;
    if (timer) window.clearTimeout(timer);
    startedAt = Date.now();
    timer = window.setTimeout(dismiss, remaining);
  };
  const pause = () => {
    if (!timer) return;
    window.clearTimeout(timer);
    timer = 0;
    remaining -= Date.now() - startedAt;
  };

  const host = region();

  toast.addEventListener("pointerenter", pause);
  toast.addEventListener("pointerleave", () => {
    if (!host.hasAttribute("data-expanded")) start();
  });
  toast.addEventListener("focusin", pause);
  toast.addEventListener("focusout", (event) => {
    if (!toast.contains(event.relatedTarget as Node | null) && !host.hasAttribute("data-expanded")) start();
  });

  attachSwipe(toast, dismiss);

  host.append(toast);
  live.set(id, { el: toast, dismiss, pause, resume: start });
  syncIndices(host);
  requestAnimationFrame(() => syncIndices(host));

  if (!host.hasAttribute("data-expanded")) {
    start();
  } else {
    pause();
  }

  return { id, dismiss };
}

function attachSwipe(toast: HTMLElement, dismiss: () => void): void {
  let dragStartY = 0;
  let currentDeltaY = 0;
  let isDragging = false;

  const onPointerDown = (e: PointerEvent) => {
    // Only primary button and don't drag if clicking buttons
    // The text preview scrolls and selects with the pointer, so it never starts a swipe.
    if (e.button !== 0 || (e.target as HTMLElement).closest("button, .ayy-toast__preview")) return;
    dragStartY = e.clientY;
    currentDeltaY = 0;
    isDragging = true;
    toast.setPointerCapture(e.pointerId);
    toast.style.transition = "none";
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!isDragging) return;
    const deltaY = e.clientY - dragStartY;
    const isTop = config.position.startsWith("top");
    const allowedDelta = isTop ? Math.min(0, deltaY) : Math.max(0, deltaY);
    currentDeltaY = allowedDelta;
    toast.style.setProperty("--_toast-swipe-y", `${currentDeltaY}px`);
  };

  const onPointerUp = (e: PointerEvent) => {
    if (!isDragging) return;
    isDragging = false;
    try {
      toast.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    toast.style.removeProperty("transition");
    if (Math.abs(currentDeltaY) > 40) {
      dismiss();
    } else {
      toast.style.removeProperty("--_toast-swipe-y");
    }
  };

  toast.addEventListener("pointerdown", onPointerDown);
  toast.addEventListener("pointermove", onPointerMove);
  toast.addEventListener("pointerup", onPointerUp);
  toast.addEventListener("pointercancel", onPointerUp);
}

function showCardToast(options: CardToastOptions): CardToastHandle {
  if (typeof document === "undefined") return { id: "", dismiss: () => {}, status: () => {} };
  const id = options.id ?? `ayy-toast-card-${++counter}`;
  live.get(id)?.dismiss();

  const isSplit = Boolean(options.split);
  const isVertical = options.split === "vertical";

  const toast = document.createElement("div");
  toast.className = cx(
    "ayy-toast",
    "ayy-toast--card",
    isSplit && "ayy-toast--card-split",
    isVertical && "ayy-toast--card-split--vertical",
  );
  toast.setAttribute("data-toast-id", id);
  if (options.ratio !== undefined) toast.style.setProperty("--ayy-ratio", String(options.ratio));
  if (options.onDoubleClick) {
    toast.addEventListener("dblclick", () => options.onDoubleClick?.());
  }

  let timer = 0;
  let remaining = options.duration ?? 6000;
  let startedAt = 0;
  const cleanups: (() => void)[] = [];
  let statusTimer = 0;
  let statusEl: HTMLElement | null = null;

  const dismiss = () => {
    if (!live.has(id) || live.get(id)?.el !== toast) return;
    live.delete(id);
    if (timer) window.clearTimeout(timer);
    if (statusTimer) window.clearTimeout(statusTimer);
    toast.setAttribute("data-leaving", "");
    const host = document.querySelector<HTMLElement>(".ayy-toaster[data-ayy-toaster]");
    if (host) syncIndices(host);
    const remove = () => {
      for (const cleanup of cleanups.splice(0)) cleanup();
      toast.remove();
      if (host) {
        syncIndices(host);
        if (!host.querySelector(".ayy-toast") && host.matches(":popover-open")) host.hidePopover();
      }
    };
    toast.addEventListener("animationend", (e) => { if (e.target === toast) remove(); });
    window.setTimeout(remove, 600);
  };

  if (isSplit) {
    // Thumbnail container
    const thumb = document.createElement("div");
    thumb.className = "ayy-toast__thumb";

    if (options.backdrop ?? options.src) {
      const backdrop = document.createElement("img");
      backdrop.className = "ayy-toast__backdrop";
      backdrop.src = options.backdrop ?? options.src;
      backdrop.alt = "";
      backdrop.setAttribute("aria-hidden", "true");
      backdrop.draggable = false;
      thumb.append(backdrop);
    }

    const image = document.createElement("img");
    image.className = "ayy-toast__image";
    image.src = options.src;
    image.alt = options.alt ?? "Capture preview";
    image.draggable = false;
    thumb.append(image);

    if (options.media) {
      const mediaBadge = document.createElement("span");
      mediaBadge.className = "ayy-toast__media";
      mediaBadge.setAttribute("aria-hidden", "true");
      mediaBadge.innerHTML = toastPlayIcon;
      // Text, not markup: a duration that came from a file name or an API must not become HTML.
      const duration = document.createElement("span");
      duration.textContent = options.media.duration;
      mediaBadge.append(duration);
      thumb.append(mediaBadge);
    }
    toast.append(thumb);

    // Text content container
    const content = document.createElement("div");
    content.className = "ayy-toast__content";

    if (options.title) {
      const title = document.createElement("p");
      title.className = "ayy-toast__title";
      title.textContent = options.title;
      content.append(title);
    }

    if (options.description) {
      const description = document.createElement("p");
      description.className = "ayy-toast__description";
      description.textContent = options.description;
      content.append(description);
    }

    const actionList = options.actions ?? options.centerActions;
    if (actionList && actionList.length > 0) {
      const actions = document.createElement("div");
      actions.className = "ayy-toast__actions";
      for (const act of actionList) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = cx(
          "ayy-button",
          act.variant === "secondary" && "ayy-button--secondary",
          "ayy-button--sm",
          act.className,
        );
        btn.textContent = act.label;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          act.onClick(e);
        });
        actions.append(btn);
      }
      content.append(actions);
    }
    toast.append(content);

    // Close button
    const close = document.createElement("button");
    close.type = "button";
    close.className = "ayy-toast__close";
    close.setAttribute("aria-label", options.closeLabel ?? config.closeLabel);
    close.innerHTML = toastCloseIcon;
    close.addEventListener("click", (e) => {
      e.stopPropagation();
      dismiss();
    });
    toast.append(withTooltip(close, options.closeLabel ?? config.closeLabel, cleanups, "bottom"));
  } else {
    // Blurred backdrop image behind the thumbnail
    const backdrop = document.createElement("img");
    backdrop.className = "ayy-toast__backdrop";
    backdrop.src = options.backdrop ?? options.src;
    backdrop.alt = "";
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.draggable = false;
    toast.append(backdrop);

    // Main foreground preview
    const image = document.createElement("img");
    image.className = "ayy-toast__image";
    image.src = options.src;
    image.alt = options.alt ?? "Capture preview";
    image.draggable = false;
    toast.append(image);

    // Video or GIF duration badge
    if (options.media) {
      const mediaBadge = document.createElement("span");
      mediaBadge.className = "ayy-toast__media";
      mediaBadge.setAttribute("aria-hidden", "true");
      mediaBadge.innerHTML = toastPlayIcon;
      // Text, not markup: a duration that came from a file name or an API must not become HTML.
      const duration = document.createElement("span");
      duration.textContent = options.media.duration;
      mediaBadge.append(duration);
      toast.append(mediaBadge);
    }

    // Hover and focus action scrim
    const scrim = document.createElement("div");
    scrim.className = "ayy-toast__scrim";

    const close = document.createElement("button");
    close.type = "button";
    close.className = "ayy-toast__close";
    close.setAttribute("aria-label", options.closeLabel ?? config.closeLabel);
    close.innerHTML = toastCloseIcon;
    close.addEventListener("click", (e) => {
      e.stopPropagation();
      dismiss();
    });
    scrim.append(withTooltip(close, options.closeLabel ?? config.closeLabel, cleanups, "bottom"));

    if (options.topActions && options.topActions.length > 0) {
      const topCorner = document.createElement("div");
      topCorner.className = "ayy-toast__corner ayy-toast__corner--top ayy-toast__corner--top-start";
      for (const act of options.topActions) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = cx("ayy-toast__action", act.className);
        btn.setAttribute("aria-label", act.label);
        btn.innerHTML = act.icon;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          act.onClick(e);
        });
        topCorner.append(withTooltip(btn, act.label, cleanups, "bottom"));
      }
      scrim.append(topCorner);
    }

    if (options.centerActions && options.centerActions.length > 0) {
      const center = document.createElement("div");
      center.className = "ayy-toast__center";
      for (const act of options.centerActions) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = cx(
          "ayy-button",
          act.variant === "secondary" && "ayy-button--secondary",
          "ayy-button--sm",
          act.className,
        );
        btn.textContent = act.label;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          act.onClick(e);
        });
        center.append(btn);
      }
      scrim.append(center);
    }

    if (options.bottomStartActions && options.bottomStartActions.length > 0) {
      const bsCorner = document.createElement("div");
      bsCorner.className = "ayy-toast__corner ayy-toast__corner--bottom-start";
      for (const act of options.bottomStartActions) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = cx("ayy-toast__action", act.className);
        btn.setAttribute("aria-label", act.label);
        btn.innerHTML = act.icon;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          act.onClick(e);
        });
        bsCorner.append(withTooltip(btn, act.label, cleanups));
      }
      scrim.append(bsCorner);
    }

    if (options.bottomEndActions && options.bottomEndActions.length > 0) {
      const beCorner = document.createElement("div");
      beCorner.className = "ayy-toast__corner ayy-toast__corner--bottom-end";
      for (const act of options.bottomEndActions) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = cx("ayy-toast__action", act.className);
        btn.setAttribute("aria-label", act.label);
        btn.innerHTML = act.icon;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          act.onClick(e);
        });
        beCorner.append(withTooltip(btn, act.label, cleanups));
      }
      scrim.append(beCorner);
    }

    toast.append(scrim);
  }

  const setStatus = (status: CardToastStatus | null, clearAfter = 0) => {
    if (statusTimer) {
      window.clearTimeout(statusTimer);
      statusTimer = 0;
    }
    if (statusEl) {
      statusEl.remove();
      statusEl = null;
    }
    if (!status) return;

    statusEl = document.createElement("div");
    statusEl.className = inlineToastClass({ tone: status.tone });
    statusEl.setAttribute("role", "status");

    const iconSpan = document.createElement("span");
    iconSpan.setAttribute("aria-hidden", "true");
    if (status.tone === "error") {
      iconSpan.innerHTML = toastErrorIcon;
    } else if (status.tone === "busy") {
      iconSpan.innerHTML = `<span class="ayy-spinner ayy-spinner--sm" aria-hidden="true"></span>`;
    } else {
      iconSpan.innerHTML = toastSuccessIcon;
    }
    statusEl.append(iconSpan);

    const textSpan = document.createElement("span");
    textSpan.textContent = status.text;
    statusEl.append(textSpan);

    toast.append(statusEl);

    if (clearAfter > 0) {
      statusTimer = window.setTimeout(() => {
        statusEl?.remove();
        statusEl = null;
        statusTimer = 0;
      }, clearAfter);
    }
  };

  if (options.status) {
    setStatus(options.status);
  }

  const start = () => {
    if (!Number.isFinite(remaining)) return;
    if (timer) window.clearTimeout(timer);
    startedAt = Date.now();
    timer = window.setTimeout(dismiss, remaining);
  };
  const pause = () => {
    if (!timer) return;
    window.clearTimeout(timer);
    timer = 0;
    remaining -= Date.now() - startedAt;
  };

  const host = region();

  toast.addEventListener("pointerenter", () => {
    pause();
    toast.setAttribute("data-hover", "");
  });
  toast.addEventListener("pointerleave", () => {
    toast.removeAttribute("data-hover");
    if (!host.hasAttribute("data-expanded")) start();
  });
  toast.addEventListener("focusin", pause);
  toast.addEventListener("focusout", (event) => {
    if (!toast.contains(event.relatedTarget as Node | null) && !host.hasAttribute("data-expanded")) start();
  });

  attachSwipe(toast, dismiss);

  host.append(toast);
  live.set(id, { el: toast, dismiss, pause, resume: start });
  syncIndices(host);
  requestAnimationFrame(() => syncIndices(host));

  if (!host.hasAttribute("data-expanded")) {
    start();
  } else {
    pause();
  }

  return { id, dismiss, status: setStatus };
}

export const cardToast = (options: CardToastOptions): CardToastHandle => showCardToast(options);

export function inlineToastClass(options: { tone?: "default" | "success" | "busy" | "error"; className?: string } = {}): string {
  const { tone = "default", className } = options;
  return cx("ayy-toast--inline", tone !== "default" && `ayy-toast--inline--${tone}`, className);
}

type ToastFn = (message: string, options?: Omit<ToastOptions, "variant">) => ToastHandle;

/**
 * Show a toast. Works in any framework (it renders straight into the DOM) and is a no-op during SSR.
 *   toast("Saved")   toast.success("Deployed", { description: "v2.1 is live" })   toast.error("Build failed")
 */
export const toast = /* @__PURE__ */ Object.assign(showToast, {
  success: ((message, options) => showToast(message, { ...options, variant: "success" })) as ToastFn,
  warning: ((message, options) => showToast(message, { ...options, variant: "warning" })) as ToastFn,
  error: ((message, options) => showToast(message, { ...options, variant: "destructive" })) as ToastFn,
  info: ((message, options) => showToast(message, { ...options, variant: "info" })) as ToastFn,
  long: ((message, options) => showToast(message, { ...options, variant: "long" })) as ToastFn,
  /** A title with a small scrollable preview of captured text, e.g. toast.text("Text captured", { preview }). */
  text: ((message, options) => showToast(message, { ...options, variant: "text" })) as ToastFn,
  card: cardToast,
  /** Copy text to clipboard and trigger a confirmation toast. */
  copy(text: string, options?: ToastOptions): ToastHandle {
    const failed = () => showToast("Couldn't copy to clipboard", { variant: "destructive" });
    if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) return failed();
    const handle = showToast(options?.title ?? "Copied to clipboard", {
      ...options,
      variant: options?.variant ?? "success",
    });
    navigator.clipboard.writeText(text).catch(() => {
      handle.dismiss();
      failed();
    });
    return handle;
  },
  /** Dismiss one toast by id, or all of them. */
  dismiss(id?: string): void {
    if (id) live.get(id)?.dismiss();
    else for (const entry of [...live.values()]) entry.dismiss();
  },
});
