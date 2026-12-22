import { useRef, useState } from "react";
import { CreditCard } from "lucide-react";
import { product } from "@/config/product";
import { paddleLiveReady, openPaddleLiveCheckout } from "@/lib/paddleCheckout";
import { trackEvent } from "@/lib/analytics";

export default function PaddleCheckoutButton() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const opening = useRef(false);
  const ready = paddleLiveReady();

  async function handleClick() {
    if (!paddleLiveReady() || opening.current) return;
    opening.current = true;
    setBusy(true);
    setStatus("");
    try {
      await openPaddleLiveCheckout(setStatus);
      trackEvent("begin_checkout", {
        checkout_provider: "paddle",
        checkout_location: "pricing",
        currency: product.price.currency,
        value: product.price.amount,
      });
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Checkout could not open.");
    } finally {
      opening.current = false;
      setBusy(false);
    }
  }

  return <>
    <button type="button" disabled={!ready || busy} onClick={handleClick}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gradient-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
      <CreditCard className="h-5 w-5" />
      {busy ? "Opening checkout…" : `Get Migratora — ${product.price.display}`}
    </button>
    {status && <p role="status" className="text-sm text-muted-foreground">{status}</p>}
  </>;
}
