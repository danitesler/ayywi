import { useState } from "react";
import {
  Button,
  CardToast,
  CardToastAction,
  CardToastBackdrop,
  CardToastCenter,
  CardToastClose,
  CardToastCorner,
  CardToastImage,
  CardToastScrim,
  CardToastThumb,
  Icon,
  NotificationToast,
} from "@danitesler/ayywi/react";
import {
  CancelCircleIcon,
  CheckmarkCircle02Icon,
  CloudUploadIcon,
  Delete02Icon,
  Edit02Icon,
  Folder01Icon,
  PinIcon,
} from "@hugeicons/core-free-icons";

const SAMPLE_CARD =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='560' height='350' viewBox='0 0 560 350'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%236366f1'/><stop offset='100%' stop-color='%23ec4899'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g)'/><rect x='40' y='40' width='480' height='270' rx='12' fill='%23ffffff' fill-opacity='0.15'/><circle cx='80' cy='75' r='8' fill='%23ffffff' fill-opacity='0.6'/><circle cx='105' cy='75' r='8' fill='%23ffffff' fill-opacity='0.4'/><circle cx='130' cy='75' r='8' fill='%23ffffff' fill-opacity='0.4'/><rect x='60' y='110' width='200' height='20' rx='6' fill='%23ffffff' fill-opacity='0.8'/><rect x='60' y='145' width='440' height='12' rx='4' fill='%23ffffff' fill-opacity='0.4'/><rect x='60' y='170' width='380' height='12' rx='4' fill='%23ffffff' fill-opacity='0.4'/><rect x='60' y='210' width='120' height='36' rx='8' fill='%23ffffff' fill-opacity='0.9'/></svg>";

const OCR_TEXT =
  "Invoice INV-2041\nBilled to Northwind Traders, due Nov 30, 2026.\n- Design system audit — 12 h\n- Component build-out — 38 h\n- Accessibility review — 6 h\nPayment is due within 15 days of the invoice date. Late payments accrue interest at 1.5% per month, and work on open requests pauses until the balance is cleared.\nQuestions about this invoice? Reply to billing@northwind.example.";

export default function Example() {
  const [, setDismissed] = useState(false);

  return (
    <div className="ayy-stack" style={{ inlineSize: "min(100%, 24rem)", gap: "var(--ayy-space-3)" }}>
      {/* 1. Default toast */}
      <NotificationToast
        title="Default toast"
        onClose={() => setDismissed(true)}
      />

      {/* 2. Status toast (success) */}
      <NotificationToast
        variant="success"
        icon={<Icon icon={CheckmarkCircle02Icon} name="circle-check" size="sm" />}
        title="Success toast"
        description="Marketing site is live."
        onClose={() => setDismissed(true)}
      />

      {/* 3. With action */}
      <NotificationToast
        title="Action toast"
        action={{ label: "Undo", onClick: () => {} }}
        onClose={() => setDismissed(true)}
      />

      {/* 4. Error / Destructive */}
      <NotificationToast
        variant="destructive"
        icon={<Icon icon={CancelCircleIcon} name="circle-x" size="sm" />}
        title="Error toast"
        description="3 type errors in api/server.ts"
        onClose={() => setDismissed(true)}
      />

      {/* 5. Card toast */}
      <CardToast data-hover aria-label="Interactive card toast preview">
        <CardToastBackdrop src={SAMPLE_CARD} />
        <CardToastImage src={SAMPLE_CARD} alt="Card preview" />
        <CardToastScrim>
          <CardToastClose label="Dismiss preview" />
          <CardToastCorner position="top-start">
            <CardToastAction label="Annotate">
              <Icon icon={Edit02Icon} name="pen-line" size="sm" />
            </CardToastAction>
            <CardToastAction label="Pin to screen">
              <Icon icon={PinIcon} name="pin" size="sm" />
            </CardToastAction>
          </CardToastCorner>
          <CardToastCenter>
            <Button size="sm">Copy</Button>
            <Button size="sm" variant="secondary">Save</Button>
          </CardToastCenter>
          <CardToastCorner position="bottom-start">
            <CardToastAction label="Share link">
              <Icon icon={CloudUploadIcon} name="cloud-upload" size="sm" />
            </CardToastAction>
          </CardToastCorner>
          <CardToastCorner position="bottom-end">
            <CardToastAction label="Show in folder">
              <Icon icon={Folder01Icon} name="folder" size="sm" />
            </CardToastAction>
            <CardToastAction label="Delete">
              <Icon icon={Delete02Icon} name="trash" size="sm" />
            </CardToastAction>
          </CardToastCorner>
        </CardToastScrim>
      </CardToast>

      {/* 6. Split card toast (preview + text) */}
      <CardToast split aria-label="Screenshot preview">
        <CardToastThumb>
          <CardToastBackdrop src={SAMPLE_CARD} />
          <CardToastImage src={SAMPLE_CARD} alt="Screenshot thumbnail" />
        </CardToastThumb>
        <div className="ayy-toast__content">
          <p className="ayy-toast__title">Screenshot_2026-10-16.png</p>
          <p className="ayy-toast__description">1920×1080 • 1.2 MB</p>
          <div className="ayy-toast__actions">
            <Button size="sm">Copy</Button>
            <Button size="sm" variant="secondary">Share</Button>
          </div>
        </div>
        <CardToastClose label="Dismiss preview" />
      </CardToast>

      {/* 7. Long text toast with copy button */}
      <NotificationToast
        variant="long"
        title="Webhook verification secret"
        description="whsec_9b2e8a1f4c7d0e3b5a6f8c2e4d6a8b0c2d4e6f8a0b2c4d6e8f0a2b4c6d8e0f2"
        onClose={() => setDismissed(true)}
      />

      {/* 8. Text preview toast: captured text, scrolls inside and keeps its formatting */}
      <NotificationToast
        variant="text"
        title="Text captured"
        copyText={OCR_TEXT}
        onClose={() => setDismissed(true)}
        preview={
          <>
            <h4>Invoice INV-2041</h4>
            <p>Billed to <strong>Northwind Traders</strong>, due <strong>Nov 30, 2026</strong>.</p>
            <ul>
              <li>Design system audit — 12 h</li>
              <li>Component build-out — 38 h</li>
              <li>Accessibility review — 6 h</li>
            </ul>
            <p>Payment is due within 15 days of the invoice date. Late payments accrue interest at 1.5% per month, and work on open requests pauses until the balance is cleared.</p>
            <blockquote>Questions about this invoice? Reply to billing@northwind.example.</blockquote>
          </>
        }
      />
    </div>
  );
}
