import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { ebook } from "@/lib/shop/ebook";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

// Checked on every visit: the page reads the Stripe order from the link.
export const dynamic = "force-dynamic";

type OrderCheck = "paid" | "not-paid" | "no-order";

// Stripe sends buyers here with ?session_id=cs_... (set in the Payment Link's
// "After payment" redirect). The download is shown only for a paid order.
//
// The shop has its own live key, STRIPE_SHOP_SECRET_KEY, so the rest of the
// site (courses, STILroom) keeps its own Stripe key untouched. A restricted
// key with read access to Checkout Sessions (rk_live_...) is enough.
async function checkOrder(sessionId: string | undefined): Promise<OrderCheck> {
  // Forgive stray spaces or quote marks pasted in with the key.
  const key = (process.env.STRIPE_SHOP_SECRET_KEY ?? "").trim().replace(/^["']+|["']+$/g, "");
  // Without a live shop key, live orders can't be looked up. Rather than lock
  // real buyers out, show the download and leave a note in the Vercel logs.
  if (!/^(sk|rk)_[a-z_]*live_/.test(key)) {
    console.error("[youbased] STRIPE_SHOP_SECRET_KEY is missing or not a live key, so orders are not being checked.");
    return "paid";
  }
  if (!sessionId || !sessionId.startsWith("cs_")) return "no-order";
  try {
    const session = await new Stripe(key).checkout.sessions.retrieve(sessionId);
    return session.payment_status === "paid" || session.payment_status === "no_payment_required"
      ? "paid"
      : "not-paid";
  } catch (err) {
    console.error("[youbased] Could not look up Stripe order", err);
    return "no-order";
  }
}

// TEMPORARY diagnostic: which kind of shop key the server sees. Shows only
// the key's type (e.g. "rk_test", "missing"), never the key. Remove once the
// key is confirmed working.
function shopKeyStatus(): string {
  const raw = process.env.STRIPE_SHOP_SECRET_KEY;
  if (raw === undefined) return "missing";
  const key = raw.trim().replace(/^["']+|["']+$/g, "");
  if (!key) return "empty";
  const m = key.match(/^([a-z]+_(?:[a-z]+_)?(?:live|test))_/);
  return `${m ? m[1] : "unrecognised"}${raw !== key ? "+trimmed" : ""}`;
}

// A one-hour download link to the PDF in private storage. Null if the file
// or the Supabase keys are missing, so the page can say so instead of
// showing a broken button.
async function signedPdfUrl(): Promise<string | null> {
  try {
    const { data, error } = await createAdminClient()
      .storage.from(ebook.pdf.bucket)
      .createSignedUrl(ebook.pdf.path, 60 * 60, { download: ebook.pdf.downloadName });
    if (error) throw error;
    return data.signedUrl;
  } catch (err) {
    console.error(
      `[youbased] Could not sign the PDF link. Is "${ebook.pdf.path}" uploaded to the private "${ebook.pdf.bucket}" bucket in Supabase?`,
      err,
    );
    return null;
  }
}

export default async function YoubasedThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  const order = await checkOrder(session_id);
  const pdfUrl = order === "paid" ? await signedPdfUrl() : null;

  return (
    <section className="bg-cream-dark py-24 md:py-32" data-shop-key={shopKeyStatus()} data-build={(process.env.VERCEL_GIT_COMMIT_SHA ?? "local").slice(0, 7)}>
      <Container>
        <div className="max-w-xl mx-auto text-center flex flex-col items-center gap-6">
          {order === "paid" ? (
            <>
              <p className="font-sans text-xs uppercase tracking-[0.3em] text-sage">Order complete</p>
              <h1 className="font-serif text-5xl md:text-6xl leading-tight">Thank you, my love</h1>
              <p className="font-serif text-xl leading-relaxed text-espresso/75">
                Your copy of {ebook.name} is ready. Download the PDF below and save it somewhere you&apos;ll find it again.
              </p>
              {pdfUrl ? (
                <a
                  href={pdfUrl}
                  className="inline-flex items-center justify-center font-sans font-medium rounded-full transition-all duration-300 bg-espresso text-cream hover:bg-espresso-light px-9 py-4.5 text-lg"
                >
                  Download your PDF ↓
                </a>
              ) : (
                <p className="font-serif text-xl leading-relaxed text-espresso/75">
                  Your download isn&apos;t available right now. Message me on Instagram @niamhpadma with your Stripe receipt number and I&apos;ll send your copy.
                </p>
              )}
              <p className="font-sans text-xs leading-relaxed text-espresso/50">
                The download button works for an hour. Bookmark this page to download again later, or message me on Instagram @niamhpadma with your receipt number.
              </p>
              <p className="font-serif italic text-2xl">With so much love, Niamh x</p>
            </>
          ) : (
            <>
              <p className="font-sans text-xs uppercase tracking-[0.3em] text-sage">{ebook.name} ebook</p>
              <h1 className="font-serif text-4xl md:text-5xl leading-tight">
                {order === "not-paid" ? "Your payment hasn't come through yet" : "We couldn't find your order"}
              </h1>
              <p className="font-serif text-xl leading-relaxed text-espresso/75">
                {order === "not-paid"
                  ? "Some payment methods take a few minutes. Refresh this page shortly, or message me on Instagram @niamhpadma with your Stripe receipt number."
                  : "This page opens after checkout. If you've paid, message me on Instagram @niamhpadma with your Stripe receipt number and I'll send your copy."}
              </p>
              <Button href={`/shop/${ebook.slug}`} variant="outline" size="lg">Back to the ebook</Button>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
