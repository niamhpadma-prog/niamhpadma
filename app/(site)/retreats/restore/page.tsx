import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FAQSection } from "@/components/sections/FAQSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { EventEnquiryForm } from "@/components/forms/EventEnquiryForm";
import { AGUA_SLUG, aguaCard } from "@/lib/retreats/agua";
import { PhotoCarousel, type CarouselPhoto } from "@/components/retreats/PhotoCarousel";

// Copy from Niamh's "Água: Recovery — Retreat Landing Page" doc. Her internal
// planning notes and "details to confirm" checklist are not published, nor is
// the unfinished Wi-Fi FAQ answer.

// Pricing. Early bird applies to deposits placed before 21 December 2026
// (Lisbon is on UTC in winter). The page re-checks hourly, so it switches to
// the full price by itself on the 21st — no edit needed.
const EARLY_BIRD_PRICE = "€1,250";
const FULL_PRICE = "€1,350";
const DEPOSIT = "€250";
const DEPOSIT_LINK = "https://buy.stripe.com/4gMbJ25F4a51fjL2oG00001";
const EARLY_BIRD_ENDS = Date.parse("2026-12-21T00:00:00Z");
export const revalidate = 3600;
// Re-checked at least hourly (revalidate above), so the price flips on its own.
function isEarlyBird() {
  return Date.now() < EARLY_BIRD_ENDS;
}

export const metadata: Metadata = {
  title: "Restore: September Reset · Água, a Water Retreat in Northern Portugal",
  description:
    "A somatic retreat in the wild north of Portugal, 17–21 September 2027. Recovery, water, distilling your goals and creative immersion. Limited to 12 guests.",
  alternates: { canonical: `/retreats/${AGUA_SLUG}` },
};

const waterThemes = [
  {
    name: "Connect",
    text: "deepen your relationship with water’s natural intelligence, within your body and in the world around you.",
  },
  { name: "Engage", text: "learn about water’s transformative power, with practical tools to take meaningful action." },
  {
    name: "Protect",
    text: "see water as a living being worthy of care, and explore what restoring that reverence looks like.",
  },
];

const journey = [
  {
    lead: "Arrive in Porto.",
    text: "We meet in Porto and spend the afternoon together in the city. Then we travel together by shuttle to Tinhela610, a wilderness sanctuary about 1h30 from Porto.",
  },
  {
    lead: "Arrive on the land.",
    text: "Our first evening is for getting to know one another, sharing our intentions for the retreat and settling into the land of northern Portugal.",
  },
  {
    lead: "Immersion.",
    text: "The days that follow are spent in nature. There’s morning practice and sauna, conversations by the river, breathwork, wild swimming, practice on a platform high in the treetops, and nights under the stars.",
  },
  {
    lead: "A day in the Alvão mountains.",
    text: "One day, we venture out to the Alvão Natural Park to hike to the Fisgas de Ermelo, one of the highest waterfalls in Europe. We’ll swim in the clear natural pools above the falls and practise breathwork with the whole valley below us.",
  },
  {
    lead: "Closing.",
    text: "On the last day we gather your insights and distil your goals for the season ahead, before travelling back to Porto together.",
  },
];

const day = [
  { time: "7:00", activity: "Wake to the sound of the river, with herbal tea and a light snack to gently start the day" },
  { time: "7:30", activity: "Morning practice (movement, somatics and meditation), followed by sauna or a river dip" },
  { time: "10:00", activity: "A hearty shared brunch" },
  { time: "11:30", activity: "Water conversation by the river" },
  { time: "14:00", activity: "Afternoon snack" },
  {
    time: "15:00",
    activity: "Free time and creative space: swim, rest in a hammock, or write, draw and work on your project",
  },
  { time: "17:00", activity: "Breathwork" },
  { time: "19:00", activity: "Dinner around the long table, or outside under the stars" },
  { time: "21:00", activity: "Stargazing" },
];

const alvao = [
  {
    time: "7:45",
    stop: "Tinhela610",
    what: "Tea, fruit and a packed brunch from the kitchen, then we set off together",
  },
  {
    time: "~9:00",
    stop: "Rio Cabrão trailhead",
    what: "Arrive and stretch, with a short grounding practice before the walk",
  },
  {
    time: "9:30",
    stop: "Fisgas de Ermelo viewpoint",
    what: "Hike to the falls, then breathwork and meditation overlooking the canyon",
  },
  {
    time: "11:00",
    stop: "Upper Piocas",
    what: "Swim in the natural rock pools on the Ôlo river, then rest in the sun",
  },
  { time: "12:30", stop: "By the river", what: "A picnic lunch, followed by a slow somatic practice by the water" },
  {
    time: "14:30",
    stop: "Loop back to the trailhead",
    what: "The second half of the loop, at an easy pace with time for silence",
  },
  { time: "16:00", stop: "Ermelo village (optional)", what: "A short wander through a traditional granite village" },
  { time: "19:00", stop: "Tinhela610", what: "Sauna, dinner and an early night" },
];

const land = [
  <>
    outdoor movement platforms by the river, and the <b className="font-medium text-espresso">Bird&rsquo;s Nest</b>, a
    platform up among the treetops
  </>,
  <>a Japanese-style bathhouse and a Finnish wood-fired sauna</>,
  <>a stone mill converted into a cosy living room with a fireplace above the river</>,
  <>a fire pit for evening gatherings, hammocks hidden around the land, and a 360° viewpoint</>,
  <>a glamping tent beside a fresh spring</>,
];

const included = [
  "Accommodation in a shared cabin for two",
  "All meals: an early-morning snack, a hearty brunch, an afternoon snack and dinner. The menu is flexitarian, using organic, seasonal and local produce, some from the land’s own garden.",
  "Daily movement, somatic practice, breathwork and meditation",
  "Water educational sessions with a special guest collaborator",
  "Sauna",
  "A day trip to the Alvão Natural Park: a hike to the Fisgas de Ermelo waterfalls, wild swimming in natural pools and a riverside picnic",
  "Daily creative prompts and embodied journaling to help you deepen a personal or professional project",
  "An afternoon in Porto, plus the shuttle to and from the retreat",
  "Integration session to carry you through the rest of the year",
];

const whoFor = [
  "need real rest, not just a weekend off",
  "want to reconnect with their body and with nature",
  "are curious about water, living in alignment with their natural cycle, sustainability and our relationship with the living world",
  "are working on a creative project (a book, a body of work, a business or a new idea) and want space for fresh inspiration to surface",
  "want to revisit their goals for the year with clarity, not pressure",
  "would love to share all this with a small, like-minded group",
];

// Photos of Tinhela610 by Matilde Viegas (2025), in public/images/agua/, plus
// a few from Niamh's own past retreats. Niamh's brief: people shown are women
// only, no clear faces, and nobody on a laptop.
const img = (name: string) => `/images/agua/${name}.jpg`;

// Cabins first (that's what sells it), then the shared spaces.
const stayPhotos: CarouselPhoto[] = [
  { src: img("cabin-exterior"), alt: "A handmade wooden cabin with its own steps, among roses and stone walls" },
  { src: img("cabin-hillside"), alt: "Wooden cabins set into the green hillside" },
  { src: img("cabin-washbasin"), alt: "The washbasin, enamel pitcher and window inside a cabin" },
  { src: img("cabin-steps-dog"), alt: "A dog resting on the steps of a wooden cabin" },
  { src: img("cabin-porch"), alt: "A guest stepping out onto a cabin porch" },
  { src: img("cabins-among-grasses"), alt: "Cabins glimpsed through tall wild grasses" },
  { src: img("cabins-roses"), alt: "Two cabins behind a bed of red roses" },
  { src: img("cabins-from-above"), alt: "Cabins among the rocks and grasses, seen from above" },
  { src: img("kitchen"), alt: "The warm wooden kitchen, with open shelves and pendant lights" },
  { src: img("fruit-table"), alt: "Bowls of fresh fruit and a sprig of flowers on the wooden table" },
  { src: img("enamel-pitcher"), alt: "An enamel pitcher on the wooden table" },
];

const dayPhotos: { src: string; alt: string; position?: string }[] = [
  { src: img("floating-swimmer"), alt: "A guest floating in the dark, rippling river" },
  { src: "/images/retreats/retreat-010.jpg", alt: "A woman pouring a nourishing drink into glasses" },
  { src: img("quiet-seat"), alt: "A wooden seat on the grass beneath the trees at Tinhela610" },
];

const faqs = [
  {
    question: "How do I get there?",
    answer:
      "Fly into Porto (OPO). We meet in Porto on the first day, then travel together by shuttle. The retreat is about 1h30 from the airport.",
  },
  {
    question: "Can I come on my own?",
    answer: "Absolutely. Many guests do. Cabins are shared between two, and if you’d like a private cabin, please ask.",
  },
  {
    question: "What’s the food like?",
    answer:
      "Flexitarian, organic, seasonal and local, inspired by the Blue Zones approach to nourishment. Let us know about any dietary needs when you book.",
  },
  {
    question: "What should I bring?",
    answer:
      "Layers for cool mountain mornings and evenings, swimwear, sturdy walking shoes, a water bottle, a journal and anything you need for your creative project, such as a sketchbook, a notebook or an instrument. A full packing list will be sent after booking.",
  },
  {
    question: "Do I need to do the January programme first?",
    answer: (
      <>
        No. Restore stands on its own. If you&rsquo;d like to begin earlier, though, the online programme is a lovely way
        to start the year (see below).
      </>
    ),
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-sans text-xs uppercase tracking-[0.25em] text-sage mb-5">{children}</p>;
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] mb-8">{children}</h2>;
}

function Prose({ children }: { children: React.ReactNode }) {
  return <div className="font-sans text-base md:text-lg text-espresso/75 leading-relaxed space-y-4">{children}</div>;
}

function Bullets({ items, mark = "•" }: { items: React.ReactNode[]; mark?: string }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="text-sage mt-0.5 flex-none" aria-hidden>
            {mark}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Thread({
  n,
  title,
  photo,
  children,
}: {
  n: number;
  title: string;
  photo: { src: string; alt: string; position?: string };
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl bg-white overflow-hidden">
      <div className="relative aspect-[16/9]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          className={`object-cover ${photo.position ?? ""}`}
          sizes="(max-width: 768px) 100vw, 560px"
        />
      </div>
      <div className="p-8 md:p-10">
      <p className="font-sans text-xs uppercase tracking-widest text-sage mb-2">Thread {n}</p>
      <h3 className="font-serif text-3xl mb-5">{title}</h3>
      <div className="font-sans text-base text-espresso/75 leading-relaxed space-y-4">{children}</div>
      </div>
    </div>
  );
}

const enquiryButton =
  "inline-flex items-center justify-center font-sans font-medium rounded-full px-9 py-4 text-lg transition-colors";

export default function RestorePage() {
  const earlyBird = isEarlyBird();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: aguaCard.title,
          description: "A somatic retreat in the wild north of Portugal.",
          startDate: aguaCard.dateStart,
          endDate: aguaCard.dateEnd,
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: {
            "@type": "Place",
            name: "Tinhela610",
            address: { "@type": "PostalAddress", addressRegion: "Northern Portugal", addressCountry: "PT" },
          },
          organizer: { "@type": "Person", name: "Niamh Padma", url: "https://niamhpadma.com" },
        }}
      />

      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden text-cream">
        <div className="absolute inset-0 -z-10">
          <Image src={aguaCard.image.src} alt={aguaCard.image.alt} fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/65 via-espresso/60 to-espresso/80" />
        </div>
        <Container>
          <div className="text-center max-w-4xl mx-auto py-28 md:py-36">
            <p className="font-sans text-xs md:text-sm uppercase tracking-[0.25em] text-cream/75 mb-6">
              Água &middot; A somatic water retreat in the wild north of Portugal
            </p>
            <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[8.5rem] leading-[0.95] mb-8 text-cream">
              Restore:{" "}
              <span className="block text-4xl sm:text-5xl md:text-6xl mt-3">September Reset</span>
            </h1>
            <p className="font-serif italic text-2xl md:text-3xl text-cream/90 mb-6 max-w-2xl mx-auto">
              Five days in the wild north of Portugal to recover and come back clearer.
            </p>
            <p className="font-sans text-base md:text-lg text-cream/85 mb-4 max-w-2xl mx-auto">
              Reconnect with the water within you, and the waters that hold us all.
            </p>
            <p className="font-sans text-base text-cream/80 mb-10">
              17&ndash;21 September 2027, as summer turns towards the autumn equinox · Limited to 12 guests ·{" "}
              {earlyBird
                ? `Early bird ${EARLY_BIRD_PRICE} in a shared wooden cabin, until 21 December`
                : `${FULL_PRICE} in a shared wooden cabin`}
            </p>
            <a href="#enquiry" className={`${enquiryButton} bg-cream text-espresso hover:bg-white`}>
              Request details
            </a>
          </div>
        </Container>
      </section>

      {/* Book a call, early on the page so people know they can talk first. */}
      <section className="bg-white pt-12 md:pt-16">
        <Container>
          <div className="max-w-4xl mx-auto rounded-3xl bg-cream border border-sand/30 p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <div className="flex-1">
              <p className="font-sans text-xs uppercase tracking-widest text-sage mb-3">Prefer to talk first?</p>
              <h2 className="font-serif text-2xl md:text-3xl leading-tight mb-3">Book a free discovery call</h2>
              <p className="font-sans text-sm md:text-base text-espresso/60 leading-relaxed">
                A relaxed 20-minute conversation about the retreat, your goals, and whether the rhythm suits you.
              </p>
            </div>
            <div className="flex-none">
              <Button href="https://calendly.com/hello-somatictherapyinlisbon/30min" variant="outline" size="md">
                Book a Call
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* THE PHILOSOPHY */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden order-last lg:order-first">
              <Image
                src={img("swimmer-ripples")}
                alt="A swimmer in the river, seen from above among the ripples"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
            </div>
            <div>
              <Eyebrow>The philosophy</Eyebrow>
              <Prose>
                <p>
                  The equinox is a moment of balance, when day and night meet as equals. It&rsquo;s a natural pause to
                  look back at the year so far and choose how you want to move into the season ahead.
                </p>
                <p>
                  Restore is a retreat about recovery, and about the focus it takes to commit to a practice. It&rsquo;s
                  held in real, raw nature. Over these days you&rsquo;ll reconnect with your body, your emotions and the
                  natural world through somatic practice, breathwork and time in and around water.
                </p>
                <p>
                  Water gives us life, nourishment and cleanliness. It&rsquo;s soft and powerful, still and moving.
                  We&rsquo;ll explore how to bring that same fluidity into our own lives: to soften where we hold on too
                  tightly, and to find strength where we need to move.
                </p>
                <p>
                  There&rsquo;s also space. Real space for rest, for ideas to surface and for creativity to flow. Ideas
                  need stillness to take root.
                </p>
              </Prose>
            </div>
          </div>
        </Container>
      </Section>

      {/* WHAT YOU'LL EXPLORE */}
      <Section background="cream">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <Eyebrow>What you&rsquo;ll explore</Eyebrow>
            <Heading>The retreat weaves together four threads.</Heading>
          </div>
          <div className="grid gap-5 md:grid-cols-2 max-w-6xl mx-auto">
            <Thread n={1} title="The art of recovery" photo={{ src: img("resting-by-boulder"), alt: "A woman resting against a boulder by the river at Tinhela610", position: "object-[60%_center]" }}>
              <p>
                You&rsquo;ll experience somatic practices, breathwork and movement that bring the body out of constant
                doing and back into balance. This includes the river, the sauna and time to simply rest. You&rsquo;ll
                leave with practices that teach your body to be more fluid: to let go, adapt and recover in everyday
                life.
              </p>
            </Thread>
            <Thread n={2} title="Water: inner and outer" photo={{ src: img("hand-on-river-stone"), alt: "A hand resting on a stone in the clear river", position: "object-[center_25%]" }}>
              <p>
                In collaboration with water expert collaborators, we&rsquo;ll explore water as a living force, in our bodies and
                across the planet. Through conversations by the river, we&rsquo;ll learn about the threats facing water
                today (pollution, overuse and climate change) and the small actions that create bigger ripples.
              </p>
              <p>The water sessions follow three themes:</p>
              <Bullets
                items={waterThemes.map((t) => (
                  <>
                    <b className="font-medium text-espresso">{t.name}:</b> {t.text}
                  </>
                ))}
              />
            </Thread>
            <Thread n={3} title="Distilling your goals" photo={{ src: img("reading-on-rocks"), alt: "A woman reading quietly on the rocks with a cup of tea", position: "object-[center_40%]" }}>
              <p>
                September is a second new year. The equinox is a natural moment to come back to the intentions you set
                at the start of the year. Which have taken root? What needs tending? What&rsquo;s ready to let go?
                You&rsquo;ll leave with your goals distilled and a clear, calm way to carry them through the rest of the
                year.
              </p>
            </Thread>
            <Thread n={4} title="Creative immersion" photo={{ src: img("making-by-hand"), alt: "A woman’s hands shaping golden wire with scissors on the grass" }}>
              <p>
                Restore is also for anyone carrying a creative project: a book, a body of work, a business idea, a new
                offering, or something not yet named.
              </p>
              <p>
                Our best ideas rarely come when we force them. They tend to arrive on a walk, in the water, or in the
                stillness after a breath practice. Somatic practice quietens the busy, analytical mind and makes room
                for what the body already knows.
              </p>
              <p>
                Each day includes creative prompts that grow out of the practice: embodied journaling after breathwork,
                movement-to-page exercises, free writing or sketching by the river, and open afternoons to follow
                whatever surfaces. Bring your project. Leave with fresh ideas, a clearer direction and the next steps to
                take it deeper.
              </p>
            </Thread>
          </div>
        </Container>
      </Section>

      {/* THE JOURNEY + A DAY AT THE RETREAT */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto">
            <div>
              <Eyebrow>The journey</Eyebrow>
              <ol className="space-y-6 font-sans text-base md:text-lg text-espresso/75 leading-relaxed">
                {journey.map((j) => (
                  <li key={j.lead}>
                    <b className="font-medium text-espresso">{j.lead}</b> {j.text}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <Eyebrow>A day at the retreat</Eyebrow>
              <dl className="divide-y divide-sand/50 border-y border-sand/50">
                {day.map((d) => (
                  <div key={d.time} className="py-3.5 grid grid-cols-[4rem_1fr] gap-4">
                    <dt className="font-serif text-xl text-espresso">{d.time}</dt>
                    <dd className="font-sans text-base text-espresso/75 leading-relaxed">{d.activity}</dd>
                  </div>
                ))}
              </dl>
              <p className="font-sans text-base text-espresso/70 leading-relaxed mt-6">
                Space is built into every day on purpose. Real recovery, and real creative ideas, need room to arrive.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-6xl mx-auto mt-16">
            {dayPhotos.map((p) => (
              <div key={p.src} className="relative aspect-[4/3] rounded-3xl overflow-hidden">
                <Image src={p.src} alt={p.alt} fill className={`object-cover ${p.position ?? ""}`} sizes="(max-width: 640px) 100vw, 380px" />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* A DAY IN ALVÃO */}
      <Section background="cream">
        <Container>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-12">
              <div>
                <Eyebrow>Sample itinerary</Eyebrow>
                <Heading>A day in Alvão</Heading>
                <Prose>
                  <p>
                    On one retreat day, we swap the usual rhythm for the Alvão Natural Park: granite mountains, the Ôlo
                    river, and the Fisgas de Ermelo waterfalls, which tumble around 200 metres down the rock in a series
                    of cascades.
                  </p>
                </Prose>
              </div>
              <div className="relative aspect-[3/2] rounded-3xl overflow-hidden">
                <Image
                  src={img("trail-walk")}
                  alt="A woman walking a mountain path beside a rope handrail"
                  fill
                  className="object-cover object-[center_65%]"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />
              </div>
            </div>
            <div className="rounded-3xl bg-white p-6 md:p-10">
              <dl className="divide-y divide-sand/50">
                {alvao.map((a) => (
                  <div key={a.time + a.stop} className="py-4 grid gap-1 md:grid-cols-[5rem_14rem_1fr] md:gap-6">
                    <dt className="font-serif text-xl text-espresso">{a.time}</dt>
                    <dd className="font-sans text-sm uppercase tracking-widest text-sage md:pt-1">{a.stop}</dd>
                    <dd className="font-sans text-base text-espresso/75 leading-relaxed">{a.what}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </Section>

      {/* WHERE YOU'LL STAY — the photos sell it, so they lead */}
      <Section background="white" id="stay">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 max-w-6xl mx-auto items-start">
            <div className="lg:col-span-7">
              <PhotoCarousel photos={stayPhotos} label="Photos of the cabins and shared spaces" />
            </div>
            <div className="lg:col-span-5">
              <Eyebrow>Where you&rsquo;ll stay</Eyebrow>
              <Prose>
                <p>
                  You&rsquo;ll stay in handmade wooden cabins for two, each with a twin or double bed, natural mattresses,
                  locally woven linen, wool blankets, blackout curtains and a small desk for writing or drawing. Water is
                  fetched from the stone fountain in enamel pitchers. Toilets are shared and close to the cabins.
                </p>
              </Prose>
              <div className="mt-8 rounded-3xl bg-cream p-8">
                {earlyBird && (
                  <p className="font-sans text-xs uppercase tracking-widest text-sage-dark mb-2">Early bird</p>
                )}
                <p className="font-serif text-5xl text-espresso">{earlyBird ? EARLY_BIRD_PRICE : FULL_PRICE}</p>
                <p className="font-sans text-base text-espresso/70 mt-2 mb-6">
                  per person, in a shared room in a wooden cabin
                  {earlyBird && (
                    <>
                      , with your deposit placed before 21&nbsp;December. After that, the price is {FULL_PRICE}.
                    </>
                  )}
                </p>
                <a href="#enquiry" className={`${enquiryButton} !text-base !px-7 !py-3 bg-espresso text-cream hover:bg-espresso/90`}>
                  Request details
                </a>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* THE PLACE + WHAT'S INCLUDED */}
      <Section background="cream">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto">
            <div>
              <Eyebrow>The place</Eyebrow>
              <Heading>Tinhela610</Heading>
              <Prose>
                <p>
                  Tinhela610 is a wilderness retreat sanctuary in the wild north of Portugal, built around sustainable,
                  regenerative living. It sits at 700 metres on granite and shale, among green oak, pine, lavender and
                  cistus. The founders, Holly and Edouard, bring more than 30 years in wellness, and they created it as
                  a place to step away from modern noise and come back to yourself.
                </p>
                <p>
                  The air is so clean that lichen grows on the oaks. The Tinhela river runs clear and is perfect for
                  wild swimming, with several swimming holes along it. You might spot herons, owls, otters, foxes, eagles
                  and deer.
                </p>
                <p>The land includes:</p>
                <Bullets items={land} />
                <p>
                  The buildings are eco-designed: heated by biomass, with compost toilets and natural greywater
                  treatment. It&rsquo;s simple luxury, and a gentle return to simple living.
                </p>
              </Prose>
            </div>
            <div className="grid grid-cols-2 gap-4 content-start">
              <div className="relative col-span-2 aspect-[3/2] rounded-3xl overflow-hidden">
                <Image
                  src={img("tinhela-river")}
                  alt="The clear Tinhela river winding through ferns and trees"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 560px"
                />
              </div>
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
                <Image
                  src={img("stone-mill")}
                  alt="The old stone mill with its terracotta roof, above the river"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 270px"
                />
              </div>
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
                <Image
                  src={img("long-table-outdoors")}
                  alt="A long table laid for dinner outside on the grass"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 270px"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 max-w-3xl mx-auto rounded-3xl bg-white p-8 md:p-10">
            <h3 className="font-serif text-3xl mb-5">What&rsquo;s included</h3>
            <div className="font-sans text-base text-espresso/75 leading-relaxed">
              <Bullets items={included} mark="✓" />
            </div>
            <p className="font-sans text-sm text-espresso/60 leading-relaxed mt-6">
              <b className="font-medium text-espresso/80">Not included:</b> flights or travel to Porto, travel insurance
              and personal extras.
            </p>
          </div>
        </Container>
      </Section>

      {/* WHO IT'S FOR */}
      <Section background="white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <Eyebrow>Who it&rsquo;s for</Eyebrow>
            <Heading>Restore is for busy professionals and creatives who:</Heading>
            <Prose>
              <Bullets items={whoFor} mark="✓" />
              <p>No experience of yoga, breathwork or meditation is needed. Every practice has options to suit you.</p>
            </Prose>
          </div>
        </Container>
      </Section>

      <FAQSection heading="FAQs" items={faqs} background="cream" />

      {/* INVESTMENT + ENQUIRY */}
      <Section background="sage" id="enquiry">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Eyebrow>Investment</Eyebrow>
            <Heading>Request details</Heading>
            <p className="font-sans text-base md:text-lg text-espresso/70 leading-relaxed">
              {earlyBird
                ? `Early bird: ${EARLY_BIRD_PRICE} per person, in a shared room in a wooden cabin, with your deposit placed before 21 December. After that, the price is ${FULL_PRICE}.`
                : `${FULL_PRICE} per person, in a shared room in a wooden cabin.`}{" "}
              There are 12 places in total.
            </p>
            {earlyBird && (
              <div className="mt-8 rounded-3xl bg-cream border border-sand/30 p-8 text-center">
                <p className="font-sans text-xs uppercase tracking-widest text-sage mb-3">Secure the early bird rate</p>
                <p className="font-sans text-base md:text-lg text-espresso/70 leading-relaxed mb-6">
                  A deposit of {DEPOSIT} secures your place at the early bird rate of {EARLY_BIRD_PRICE}. You can pay
                  your deposit securely online here.
                </p>
                <Button href={DEPOSIT_LINK} variant="primary" size="lg">
                  Pay my {DEPOSIT} deposit
                </Button>
              </div>
            )}
            <p className="font-sans text-base md:text-lg text-espresso/70 leading-relaxed mt-8">
              If you&rsquo;d prefer to ask a question first, go ahead and fire away here:
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <EventEnquiryForm
              retreatTitle="Restore: September Reset (Água)"
              retreatSlug={AGUA_SLUG}
              primaryLabel="Request details"
              callBlurb="A relaxed 20-minute conversation about the retreat, your goals, and whether the rhythm suits you."
              replyNote="We will get back to you within 48h."
            />
          </div>
        </Container>
      </Section>

      {/* START YOUR JOURNEY IN JANUARY */}
      <Section background="espresso">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-cream/60 mb-5">
              Start your journey in January
            </p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] mb-8 text-cream">
              Can&rsquo;t wait until September? Begin online.
            </h2>
            <div className="font-sans text-base md:text-lg text-cream/80 leading-relaxed space-y-4">
              <p>
                <b className="font-medium text-cream">Steady: January Reset</b> is my six-week online programme for a grounded,
                energised start to the year. We meet live on Thursday evenings from 14 January (every session is
                recorded) for stress management, values-led goal setting and habits that stick, with weekly movement,
                breathwork and meditation together.
              </p>
              <p>
                It&rsquo;s a gentle opening to the year. Then, in September, Restore is the perfect place to return to the
                goals you set, in person, by the river. Book either one, or both.
              </p>
            </div>
            <div className="mt-10">
              <Link
                href="/work-with-me/steady"
                className={`${enquiryButton} border-2 border-cream/70 text-cream hover:bg-cream hover:text-espresso`}
              >
                Discover Steady &rarr;
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
