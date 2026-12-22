import { onProductionSite, product } from "@/config/product";

type LivePaddleApi = {
  Initialize: (options: {
    token: string;
    checkout: { settings: { displayMode: "overlay"; variant: "one-page" } };
    eventCallback: (event: { name: string }) => void;
  }) => void;
  Checkout: { open: (options: { items: Array<{ priceId: string; quantity: number }> }) => void };
};

const { clientToken, priceId, liveEnabled } = product.checkout.paddle;

// Only the live browser token is used. Checkout must be explicitly approved
// and opened on the configured production HTTPS origin.
export function paddleLiveReady(): boolean {
  return product.checkout.enabled && liveEnabled && onProductionSite() &&
    /^live_[A-Za-z0-9_]+$/.test(clientToken) && /^pri_[a-z0-9]{26}$/.test(priceId);
}

let initialization: Promise<LivePaddleApi> | undefined;
let notify: ((message: string) => void) | undefined;

async function ensurePaddle(): Promise<LivePaddleApi> {
  if (!paddleLiveReady()) throw new Error("Paddle checkout is unavailable.");
  if (initialization) return initialization;
  initialization = (async () => {
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        script.remove();
        reject(new Error("Paddle could not load. Please retry or use Gumroad."));
      };
      document.head.append(script);
    });
    const paddle = (window as unknown as { Paddle?: LivePaddleApi }).Paddle;
    if (!paddle) throw new Error("Paddle is unavailable.");
    paddle.Initialize({
      token: clientToken,
      checkout: { settings: { displayMode: "overlay", variant: "one-page" } },
      eventCallback: event => {
        if (event.name === "checkout.completed") {
          notify?.("Checkout completed. Your license and installation instructions will be emailed after payment verification.");
        }
        if (event.name === "checkout.payment.failed" || event.name === "checkout.error") {
          notify?.("Checkout could not be completed. Please retry or choose another payment option.");
        }
      },
    });
    return paddle;
  })();
  try {
    return await initialization;
  } catch (error) {
    initialization = undefined;
    throw error;
  }
}

export async function openPaddleLiveCheckout(onStatus: (message: string) => void): Promise<void> {
  notify = onStatus;
  const paddle = await ensurePaddle();
  if (!paddleLiveReady()) throw new Error("Paddle checkout is unavailable.");
  paddle.Checkout.open({ items: [{ priceId, quantity: 1 }] });
}
