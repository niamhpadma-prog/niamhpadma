import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ebook } from "@/lib/shop/ebook";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

export default function YoubasedThankYouPage() {
  return (
    <section className="bg-cream-dark py-24 md:py-32">
      <Container>
        <div className="max-w-xl mx-auto text-center flex flex-col items-center gap-6">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-sage">Order complete</p>
          <h1 className="font-serif text-5xl md:text-6xl leading-tight">Thank you, my love</h1>
          <p className="font-serif text-xl leading-relaxed text-espresso/75">
            Your copy of {ebook.name} is ready. Download the PDF below and save it somewhere you&apos;ll find it again.
          </p>
          <Button href={ebook.pdfDownloadLink} size="lg">Download your PDF ↓</Button>
          <p className="font-sans text-xs leading-relaxed text-espresso/50">
            If the download doesn&apos;t open, message me on Instagram @niamhpadma with your Stripe receipt number.
          </p>
          <p className="font-serif italic text-2xl">With so much love, Niamh x</p>
        </div>
      </Container>
    </section>
  );
}
