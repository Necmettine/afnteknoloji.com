type OpenAIAdsEvent = "lead_created" | "phone_click" | "whatsapp_click";

type PixelCall =
  | ["consent", boolean]
  | ["init", { pixelId: string }]
  | ["measure", "lead_created", { type: "customer_action" }]
  | ["measure", "custom", { type: "custom" }, { custom_event_name: "phone_click" | "whatsapp_click" }];

type Pixel = ((...args: PixelCall) => void) & { q?: PixelCall[] };
type PixelWindow = Window & { oaiq?: Pixel };

const pixelId = "PRautex9UL1wgXjYiQQeS2";
const liveHosts = new Set(["afnteknoloji.com", "www.afnteknoloji.com"]);
let lastPixelConsent: boolean | undefined;

export function syncOpenAIAdsConsent() {
  if (typeof window === "undefined" || !liveHosts.has(window.location.hostname)) return;

  const pixelWindow = window as PixelWindow;
  let accepted = false;
  try {
    accepted = window.localStorage.getItem("afn-cookie-consent") === "accepted";
  } catch {
    // Storage may be unavailable in restricted browser contexts.
  }

  if (pixelWindow.oaiq) {
    if (accepted !== lastPixelConsent) {
      pixelWindow.oaiq("consent", accepted);
      lastPixelConsent = accepted;
    }
    return accepted ? pixelWindow.oaiq : undefined;
  }
  if (!accepted) return;

  const queue: PixelCall[] = [];
  const enqueue: Pixel = (...args) => { queue.push(args); };
  enqueue.q = queue;
  pixelWindow.oaiq = enqueue;
  enqueue("consent", true);
  lastPixelConsent = true;
  enqueue("init", { pixelId });

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://bzrcdn.openai.com/sdk/oaiq.min.js";
  script.onerror = () => {
    if (pixelWindow.oaiq === enqueue) {
      delete pixelWindow.oaiq;
      lastPixelConsent = undefined;
    }
    script.remove();
  };
  document.head.appendChild(script);
  return enqueue;
}

export function trackOpenAIAdsEvent(event: OpenAIAdsEvent) {
  try {
    const pixel = syncOpenAIAdsConsent();
    if (!pixel) return;

    if (event === "lead_created") {
      pixel("measure", event, { type: "customer_action" });
      return;
    }

    pixel("measure", "custom", { type: "custom" }, { custom_event_name: event });
  } catch {
    // Measurement must not interrupt form submission or contact links.
  }
}
