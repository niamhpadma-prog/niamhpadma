import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { SlideUp } from "@/components/animations/SlideUp";
import { formatEur } from "@/lib/shop/products";
import { ebook } from "@/lib/shop/ebook";
import { EbookCover } from "./EbookCover";

export const metadata: Metadata = {
  title: "YOUbased ebook",
  description:
    "YOUbased: 61 vegetarian recipes and meal inspiration with you at the centre, by Niamh Padma. PDF ebook, instant download.",
};

const label = "font-sans text-xs uppercase tracking-[0.3em] text-sage";

function BuyButton({ variant = "primary" as "primary" | "outline", className = "" }) {
  return (
    <Button href={ebook.stripePaymentLink} variant={variant} size="lg" className={className}>
      Buy the ebook →
    </Button>
  );
}

export default function YoubasedPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream-dark pt-16 pb-20">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center max-w-6xl mx-auto">
            <EbookCover className="max-w-md mx-auto w-full" />
            <div className="flex flex-col gap-6">
              <p className={label}>{ebook.name} · Ebook</p>
              <h1 className="font-serif text-5xl md:text-6xl leading-tight">{ebook.headline}</h1>
              <p className="font-serif italic text-xl md:text-2xl text-espresso/60">{ebook.tagline}</p>
              <p className="font-sans text-xs uppercase tracking-widest text-espresso/60">
                {formatEur(ebook.priceEur)} · {ebook.format}
              </p>
              <p className="font-serif text-xl leading-relaxed text-espresso/80">{ebook.intro}</p>
              <div className="flex flex-wrap gap-4">
                <BuyButton />
                <Button href="#inside" variant="outline" size="lg">Look inside</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* From my kitchen */}
      <Section background="cream">
        <Container>
          <div className="grid md:grid-cols-[5fr_6fr] gap-12 md:gap-16 items-center max-w-6xl mx-auto">
            <SlideUp>
              <Image
                src="/images/youbased/niamh-3.jpg"
                alt="Niamh laughing in her kitchen with a blue mug"
                width={900}
                height={1125}
                className="w-full h-auto rounded-sm"
              />
            </SlideUp>
            <SlideUp>
              <div className="flex flex-col gap-5">
                <p className={label}>From my kitchen</p>
                <h2 className="font-serif text-4xl md:text-5xl leading-tight">No one size fits all</h2>
                {ebook.welcome.map((p) => (
                  <p key={p.slice(0, 20)} className="font-sans text-base leading-[1.85] text-espresso/75">{p}</p>
                ))}
                <p className="font-serif italic text-2xl">Enjoy, my loves! x</p>
              </div>
            </SlideUp>
          </div>
        </Container>
      </Section>

      {/* What's inside */}
      <Section background="white" id="inside">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className={`${label} mb-4`}>What&apos;s inside</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-3">Eight chapters, morning to evening</h2>
            <p className="font-serif italic text-xl md:text-2xl text-espresso/60">From baked oats to strawberry &amp; mascarpone tart</p>
          </div>
          <ol className="grid md:grid-cols-2 gap-x-14 max-w-4xl mx-auto">
            {ebook.chapters.map((c) => (
              <li key={c.name} className="border-t border-sand/60 py-5">
                <div className="flex items-baseline justify-between gap-3 mb-1">
                  <h3 className="font-serif text-2xl">{c.name}</h3>
                  <span className="font-sans text-xs uppercase tracking-widest text-sage whitespace-nowrap">{c.count} recipes</span>
                </div>
                <p className="font-sans text-sm leading-relaxed text-espresso/65">{c.examples}</p>
              </li>
            ))}
          </ol>
          <p className="text-center font-serif italic text-xl text-espresso/60 mt-10">{ebook.bonus}</p>
        </Container>
      </Section>

      {/* Notes + photos */}
      <Section background="cream">
        <Container>
          <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto mb-16">
            {ebook.notes.map((n) => (
              <div key={n.heading}>
                <h3 className={`${label} mb-3`}>{n.heading}</h3>
                <p className="font-sans text-base leading-[1.85] text-espresso/75">{n.body}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-4 max-w-4xl mx-auto">
            <div className="relative row-span-2 overflow-hidden rounded-sm">
              <Image
                src="/images/youbased/niamh-4.jpg"
                alt="Niamh laughing over a table of bowls of chickpeas, corn, salad and tomatoes"
                fill
                sizes="(min-width: 768px) 440px, 50vw"
                className="object-cover object-[80%_center]"
              />
            </div>
            <Image src="/images/youbased/niamh-1.jpg" alt="Niamh at her kitchen counter with a notebook" width={900} height={1125} className="w-full h-auto rounded-sm" />
            <Image src="/images/youbased/niamh-2.jpg" alt="Niamh holding a mug of tea in her kitchen" width={670} height={838} className="w-full h-auto rounded-sm" />
          </div>
        </Container>
      </Section>

      {/* Order */}
      <Section background="sage" id="order">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className={`${label} mb-4`}>Order</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-3">One small ritual at a time</h2>
            <p className="font-serif italic text-xl md:text-2xl text-espresso/60">Pay securely, then download your PDF straight away</p>
          </div>
          <div className="max-w-lg mx-auto bg-white rounded-2xl border border-sand/40 p-7 flex flex-col gap-5">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="font-serif text-2xl">{ebook.name}</p>
                <p className="font-sans text-sm text-espresso/60">Ebook · {ebook.format}</p>
              </div>
              <p className="font-serif text-3xl">{formatEur(ebook.priceEur)}</p>
            </div>
            <BuyButton className="w-full" />
            <p className="font-sans text-xs leading-relaxed text-espresso/50 text-center">
              Secure checkout with Stripe by card, Apple Pay or Google Pay. After paying you come straight back to your download page, and Stripe emails you a receipt.
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
