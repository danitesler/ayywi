import { forwardRef, useEffect, useState, type ButtonHTMLAttributes, type CSSProperties, type HTMLAttributes, type ImgHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import { Alert02Icon, Cancel01Icon, CancelCircleIcon, CheckmarkCircle02Icon, Copy01Icon, InformationCircleIcon, Tick02Icon } from "../../lib/icons";
import { Icon } from "../icon/icon.react";
import { HoverAction } from "../hover-actions/hover-actions.react";
import { Tooltip } from "../tooltip/tooltip.react";
import type { TooltipSide } from "../tooltip/tooltip";
import { configureToaster, inlineToastClass, type ToastPosition } from "./toast";

export interface ToasterProps {
  position?: ToastPosition;
  /** Accessible name of the notifications region. Translate it. Default "Notifications". */
  label?: string;
  /** Accessible name of each toast's close button. Translate it. Default "Dismiss". */
  closeLabel?: string;
  /** Label of the "Clear all" button shown when the stack is open. Translate it. Default "Clear all". */
  clearLabel?: string;
}

/**
 * Optional: configures where toasts appear and their translated labels. Toasts work without it —
 * call toast() from anywhere. Renders nothing.
 */
export function Toaster({ position, label, closeLabel, clearLabel }: ToasterProps) {
  useEffect(() => {
    configureToaster({
      ...(position ? { position } : {}),
      ...(label ? { label } : {}),
      ...(closeLabel ? { closeLabel } : {}),
      ...(clearLabel ? { clearLabel } : {}),
    });
  }, [position, label, closeLabel, clearLabel]);
  return null;
}

export interface NotificationToastProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: "default" | "success" | "warning" | "destructive" | "info" | "card" | "long" | "text";
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  /** "text" variant: the content of the scrollable preview under the title. A string keeps its line breaks; pass elements for formatting. */
  preview?: ReactNode;
  action?: { label: string; onClick?: () => void };
  copyable?: boolean;
  copyText?: string;
  onClose?: () => void;
  closeLabel?: string;
}

export const NotificationToast = /* @__PURE__ */ forwardRef<HTMLDivElement, NotificationToastProps>(function NotificationToast(
  {
    variant = "default",
    title,
    description,
    icon,
    preview,
    action,
    copyable,
    copyText,
    onClose,
    closeLabel = "Dismiss",
    className,
    children,
    ...props
  },
  ref,
) {
  const [copied, setCopied] = useState(false);
  const isDestructive = variant === "destructive";
  const showCopy = copyable ?? (variant === "long" || variant === "text");
  const classes = cx(
    "ayy-toast",
    variant !== "default" && `ayy-toast--${variant}`,
    className,
  );

  const defaultIcon = icon ?? (
    variant === "success" ? <Icon icon={CheckmarkCircle02Icon} name="circle-check" /> :
    variant === "warning" ? <Icon icon={Alert02Icon} name="triangle-alert" /> :
    variant === "destructive" ? <Icon icon={CancelCircleIcon} name="circle-x" /> :
    variant === "info" ? <Icon icon={InformationCircleIcon} name="info" /> : null
  );

  const handleCopy = (e: MouseEvent) => {
    e.stopPropagation();
    const text =
      copyText ??
      (typeof preview === "string" ? preview : null) ??
      (typeof title === "string"
        ? description && typeof description === "string"
          ? `${title}\n${description}`
          : title
        : "");
    if (typeof navigator === "undefined" || !navigator.clipboard?.writeText || !text) return;
    // Only say "Copied" once the write has gone through; otherwise the button stays as it was, ready to try again.
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }, () => {});
  };

  return (
    <div ref={ref} className={classes} role={isDestructive ? "alert" : undefined} {...props}>
      {defaultIcon && <span className="ayy-toast__icon" aria-hidden="true">{defaultIcon}</span>}
      {(title || description || preview != null) && (
        <div className="ayy-toast__content">
          {title && <p className="ayy-toast__title">{title}</p>}
          {description && <p className="ayy-toast__description">{description}</p>}
          {preview != null && (
            <div
              className="ayy-toast__preview"
              tabIndex={0}
              role="region"
              aria-label={typeof title === "string" ? title : "Text preview"}
            >
              {preview}
            </div>
          )}
        </div>
      )}
      {action && (
        <div className="ayy-toast__actions">
          <button
            type="button"
            className="ayy-button ayy-button--secondary ayy-button--sm"
            onClick={action.onClick}
          >
            {action.label}
          </button>
        </div>
      )}
      {showCopy && (
        <Tooltip content={copied ? "Copied" : "Copy"}>
          <button
            type="button"
            className="ayy-toast__copy"
            aria-label={copied ? "Copied" : "Copy"}
            data-copied={copied ? "" : undefined}
            onClick={handleCopy}
          >
            <Icon icon={copied ? Tick02Icon : Copy01Icon} name={copied ? "check" : "copy"} />
          </button>
        </Tooltip>
      )}
      {onClose && <CardToastClose label={closeLabel} onClick={onClose} />}
      {children}
    </div>
  );
});

export const Toast = NotificationToast;

export interface CardToastProps extends HTMLAttributes<HTMLDivElement> {
  split?: boolean | "horizontal" | "vertical";
  /** The picture's shape, width ÷ height (1.6, or "1440 / 900"). The card follows it between 6.75rem and 14rem
      tall, with the blurred backdrop filling the rest. Default 16 / 10. */
  ratio?: number | string;
}

export const CardToast = /* @__PURE__ */ forwardRef<HTMLDivElement, CardToastProps>(function CardToast(
  { split, ratio, className, style, children, ...props },
  ref,
) {
  const classes = cx(
    "ayy-toast ayy-toast--card",
    split && (split === "vertical" ? "ayy-toast--card-split ayy-toast--card-split--vertical" : "ayy-toast--card-split"),
    className,
  );

  const merged = (ratio === undefined ? style : { ...style, "--ayy-ratio": String(ratio) }) as CSSProperties | undefined;

  return (
    <div ref={ref} className={classes} style={merged} {...props}>
      {children}
    </div>
  );
});

export interface CardToastThumbProps extends HTMLAttributes<HTMLDivElement> {}

export const CardToastThumb = /* @__PURE__ */ forwardRef<HTMLDivElement, CardToastThumbProps>(function CardToastThumb(
  { className, children, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cx("ayy-toast__thumb", className)} {...props}>
      {children}
    </div>
  );
});

export interface CardToastBackdropProps extends ImgHTMLAttributes<HTMLImageElement> {}

export const CardToastBackdrop = /* @__PURE__ */ forwardRef<HTMLImageElement, CardToastBackdropProps>(function CardToastBackdrop(
  { className, alt = "", width, height, ...props },
  ref,
) {
  return (
    <img
      ref={ref}
      className={cx("ayy-toast__backdrop", className)}
      alt={alt}
      aria-hidden="true"
      draggable={false}
      width={width}
      height={height}
      {...props}
    />
  );
});

export interface CardToastImageProps extends ImgHTMLAttributes<HTMLImageElement> {}

export const CardToastImage = /* @__PURE__ */ forwardRef<HTMLImageElement, CardToastImageProps>(function CardToastImage(
  { className, alt = "", width, height, ...props },
  ref,
) {
  return (
    <img
      ref={ref}
      className={cx("ayy-toast__image", className)}
      alt={alt}
      draggable={false}
      width={width}
      height={height}
      {...props}
    />
  );
});

export interface CardToastMediaProps extends HTMLAttributes<HTMLSpanElement> {}

export const CardToastMedia = /* @__PURE__ */ forwardRef<HTMLSpanElement, CardToastMediaProps>(function CardToastMedia(
  { className, children, ...props },
  ref,
) {
  return (
    <span ref={ref} className={cx("ayy-toast__media", className)} aria-hidden="true" {...props}>
      {children}
    </span>
  );
});

export interface CardToastScrimProps extends HTMLAttributes<HTMLDivElement> {}

export const CardToastScrim = /* @__PURE__ */ forwardRef<HTMLDivElement, CardToastScrimProps>(function CardToastScrim(
  { className, children, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cx("ayy-toast__scrim", className)} {...props}>
      {children}
    </div>
  );
});

export interface CardToastCloseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name and tooltip. Default "Dismiss". */
  label?: string;
  /** false: no tooltip (the label stays the accessible name). */
  tooltip?: boolean;
  /** Tooltip side. Default "bottom". */
  side?: TooltipSide;
}

export const CardToastClose = /* @__PURE__ */ forwardRef<HTMLButtonElement, CardToastCloseProps>(function CardToastClose(
  { className, label = "Dismiss", tooltip = true, side = "bottom", ...props },
  ref,
) {
  const button = (
    <button ref={ref} type="button" className={cx("ayy-toast__close", className)} aria-label={label} {...props}>
      <Icon icon={Cancel01Icon} name="x" />
    </button>
  );
  return tooltip ? (
    <Tooltip side={side} content={label}>
      {button}
    </Tooltip>
  ) : (
    button
  );
});

export interface CardToastCornerProps extends HTMLAttributes<HTMLDivElement> {
  position?: "top" | "top-start" | "bottom-start" | "bottom-end";
}

export const CardToastCorner = /* @__PURE__ */ forwardRef<HTMLDivElement, CardToastCornerProps>(function CardToastCorner(
  { position = "top-start", className, children, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cx("ayy-toast__corner", `ayy-toast__corner--${position}`, className)} {...props}>
      {children}
    </div>
  );
});

export interface CardToastCenterProps extends HTMLAttributes<HTMLDivElement> {}

export const CardToastCenter = /* @__PURE__ */ forwardRef<HTMLDivElement, CardToastCenterProps>(function CardToastCenter(
  { className, children, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cx("ayy-toast__center", className)} {...props}>
      {children}
    </div>
  );
});

export interface CardToastActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** What it does: the accessible name and the tooltip. */
  label?: string;
  /** Extra tooltip content after the label, such as <Shortcut keys="Mod+C" />. */
  hint?: ReactNode;
  /** false: no tooltip (the label stays the accessible name). */
  tooltip?: boolean;
  side?: TooltipSide;
}

/** An icon button in a card toast's corner: a Hover action, sized and frosted the same way. */
export const CardToastAction = /* @__PURE__ */ forwardRef<HTMLButtonElement, CardToastActionProps>(function CardToastAction(
  { className, label, hint, tooltip = true, side, children, ...props },
  ref,
) {
  if (!label) {
    return (
      <button ref={ref} type="button" className={cx("ayy-hover-action ayy-toast__action", className)} {...props}>
        {children}
      </button>
    );
  }
  return (
    <HoverAction ref={ref} className={cx("ayy-toast__action", className)} label={label} hint={hint} tooltip={tooltip} side={side} {...props}>
      {children}
    </HoverAction>
  );
});

export interface InlineToastProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "default" | "success" | "busy" | "error";
  icon?: ReactNode;
}

export const InlineToast = /* @__PURE__ */ forwardRef<HTMLDivElement, InlineToastProps>(function InlineToast(
  { tone = "default", icon, className, children, ...props },
  ref,
) {
  return (
    <div ref={ref} className={inlineToastClass({ tone, className })} role="status" {...props}>
      {icon && <span className="ayy-toast__icon" aria-hidden="true">{icon}</span>}
      {typeof children === "string" ? <span>{children}</span> : children}
    </div>
  );
});

export interface CardToastStatusProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "default" | "success" | "busy" | "error";
  icon?: ReactNode;
}

export const CardToastStatus = /* @__PURE__ */ forwardRef<HTMLDivElement, CardToastStatusProps>(function CardToastStatus(
  { tone = "success", icon, className, children, ...props },
  ref,
) {
  return (
    <div ref={ref} className={inlineToastClass({ tone, className })} role="status" {...props}>
      {icon && <span className="ayy-toast__icon" aria-hidden="true">{icon}</span>}
      {typeof children === "string" ? <span>{children}</span> : children}
    </div>
  );
});
