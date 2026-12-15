// Paddle overlay checkout. Paddle.js loads on first click, so the landing
// page pays no upfront cost for it. The client-side token is public by
// design; never put the API key here.
const CLIENT_TOKEN = "live_1ecb1d65913ad2f1bffcccbfcb4";

let paddleReady: Promise<void> | null = null;

export function openPaddleCheckout(priceId: string) {
  paddleReady ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
    script.onload = () => {
      (window as unknown as { Paddle: { Initialize: (o: { token: string }) => void } }).Paddle.Initialize({
        token: CLIENT_TOKEN,
      });
      resolve();
    };
    script.onerror = () => reject(new Error("Failed to load Paddle.js"));
    document.head.appendChild(script);
  });

  paddleReady
    .then(() => {
      (window as unknown as {
        Paddle: { Checkout: { open: (o: { items: { priceId: string; quantity: number }[] }) => void } };
      }).Paddle.Checkout.open({ items: [{ priceId, quantity: 1 }] });
    })
    .catch(() => {
      // Fallback so a blocked script never traps the user on a dead button.
      window.location.href = `mailto:support@zeezee-polar.onrender.com?subject=${encodeURIComponent("ZeeZee subscription")}`;
    });
}
