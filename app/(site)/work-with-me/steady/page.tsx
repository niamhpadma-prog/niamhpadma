import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FAQSection } from "@/components/sections/FAQSection";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { EventEnquiryForm } from "@/components/forms/EventEnquiryForm";

// Copy from Niamh's "Rooted — January Launch Kit" doc (sales page section).
// Bracketed placeholders in the doc (session time, her story, testimonials,
// gift link, refund policy) are left out until she provides them.

export const metadata: Metadata = {
  title: "Steady: January Reset",
  description:
    "A six-week live online programme for busy professionals and creatives who want goals that actually last. Starts Thursday 14 January 2027.",
  alternates: { canonical: "/work-with-me/steady" },
};

const JOIN = "#join";
const BOOK_CALL = "https://calendly.com/hello-somatictherapyinlisbon/30min";

const numbers: { lead: string; text: string }[] = [
  {
    lead: "Almost half of us give up by February.",
    text: "Around 23% of people drop their resolution in the first week, and 43% by the end of January (Ohio State University).",
  },
  {
    lead: "We’re running on empty.",
    text: "Google searches for “work burnout” rise by 13% every January (Google Trends, via TheJournal.ie).",
  },
  {
    lead: "What we want is changing.",
    text: "Nearly 4 in 10 Americans planned to make mental health a priority in 2026, up 5% on the year before (American Psychiatric Association).",
  },
  {
    lead: "We still want to feel strong.",
    text: "Exercising more was the top resolution for 2026 (25%, YouGov), and 35% of people in the UK set goals for their physical and mental wellbeing (Finder).",
  },
  {
    lead: "We want habits that last.",
    text: "Every January, searches for habit-building books peak, and “why do New Year’s resolutions fail” is one of the month’s top questions (Google Trends).",
  },
];

const together = [
  "rest and recover first, so you start from steadiness, not exhaustion",
  "get clear on what really matters, setting goals from your values rather than pressure",
  "understand how your body and mind work, so your choices are informed, not guesswork",
  "manage stress with practical tools you’ll use every day",
  "build habits that stick, small, specific and supported",
  "get comfortable starting something new, without the fear of getting it wrong",
  "slow down and stop rushing ahead, giving your goals time to grow",
  "practise together every week: energising movement and breathwork to match your January drive, plus meditation to ground it, live and at home",
];

const weeks = [
  { theme: "Reset", text: "rest, recover and arrive" },
  { theme: "Priorities", text: "your values and what really matters" },
  { theme: "Goals", text: "starting something new, without burning out" },
  { theme: "Habits", text: "making them stick" },
  { theme: "Routine", text: "the small daily details that keep you going" },
  { theme: "Pace", text: "planning your energy for the year ahead" },
];

const takeaways: React.ReactNode[] = [
  <>
    Nervous system regulation techniques that support <em>your</em> body-<b className="font-semibold">first</b>
  </>,
  "A renewed set of values",
  "A goal-setting framework and a personal plan to carry your goals through spring and beyond, into the following months and even years",
  "A sequence of somatic (body-led) practices and an energising movement practice you can return to at home, any time, to support you in feeling clear and energised",
  "Subconscious mind reprogramming around beliefs that may have previously held you back from building consistency in your habits",
  "Knowledge on nutrition that supports your brain in continuing to make the right choices, no matter what time of the year",
  "Specialised breathing techniques for different times of the day, depending on what you are feeling, including tools to switch off and sleep more deeply",
  "Your personal 5-minute daily routine, built around you",
  "A community of like-minded people who understand what you’re building",
  "Recordings of every session, to come back to whenever you need them",
];

const included = [
  "Six live 75-minute sessions on Zoom, every Thursday evening. Each one includes teaching on body and mind, then movement, breathwork, meditation and guided reflection. All sessions are recorded. The programme also includes one online breathwork session together: a longer, deeper live practice.",
  "Weekly home practices: an energising movement practice, a breathwork recording and a guided meditation, so you keep practising between sessions",
  "The Steady journal, with weekly reflections, values work, habit planning and seasonal prompts",
  "A private community group where you share your small steps and feel supported",
  "Your seasonal plan, built in Week 6, to carry your goals gently through spring and beyond",
];

const whoFor = [
  "work in demanding jobs or run their own creative work, and feel the pressure to hit the ground running in January",
  "have set resolutions before and watched them fade once deadlines and projects took over",
  "are stressed, stretched or recovering from a full-on year",
  "want practical stress tools that fit into a working day, whether at a desk, in a studio or on the move",
  "would value one protected hour a week to reset, practise and stay on track",
];

const pricing = [
  { option: "Early bird (until 20 Dec)", price: "€167", includes: "The full six-week programme" },
  { option: "Standard", price: "€217", includes: "The full six-week programme" },
  {
    option: "VIP",
    price: "€417",
    includes: "The full programme, plus two private 1:1 sessions and a personalised habit plan",
  },
];

const faqs = [
  {
    question: "I don’t have a clear goal yet. Is that OK?",
    answer: "Yes. Getting clear is part of the process. Week 2 is all about values and what really matters to you.",
  },
  {
    question: "What if I miss a live session?",
    answer: "Every session is recorded, and the home practices keep you connected.",
  },
  {
    question: "How much time does it take?",
    answer:
      "One 75-minute session a week, live on Thursday evenings outside working hours (and recorded if you can’t make it), plus 10–20 minutes of practice on most days. The practices are short enough to fit in before work, at lunch or between creative sessions.",
  },
  {
    question: "I’m not flexible or fit. Can I still do the movement?",
    answer:
      "Absolutely. Every practice has gentler and stronger options, so you can go as dynamic or as easy as you like.",
  },
  {
    question: "Is this a weight-loss or fitness programme?",
    answer: "No. It’s about steadiness, clarity and habits you can keep, whatever your goals are.",
  },
];

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-6">{children}</h2>;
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

export default function SteadyPage() {
  return (
    <>
      {/* Hero: words on the left, photo on the right. */}
      <section className="bg-espresso text-cream pt-28 md:pt-32 pb-16 md:pb-24">
        <Container>
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="font-sans text-xs md:text-sm uppercase tracking-widest text-cream/70 mb-5">
                Online group programme · Starts 14 January 2027
              </p>
              <h1 className="font-serif text-5xl md:text-7xl font-semibold leading-[1.05] mb-5">
                Steady: <span className="block text-3xl md:text-5xl font-normal mt-2">January Reset</span>
              </h1>
              <p className="font-serif italic text-2xl md:text-3xl text-cream/90 mb-8">
                Six weeks online to build energy and focus that lasts past February.
              </p>
              <div className="font-sans text-base md:text-lg text-cream/80 leading-relaxed space-y-4 mb-10">
                <p>
                  A six-week live programme for busy professionals and creatives who want goals that actually last,
                  built calmly around a full working life, in tune with the season and with weekly support. Starts
                  Thursday 14 January 2027. Live on Thursday evenings, and every session is recorded.
                </p>
              </div>
              <Button href={JOIN} variant="secondary" size="lg">
                Register my interest
              </Button>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl">
              <Image
                src="/images/shoot-2026/niamh-desk-thinking.jpg"
                alt="Niamh at her desk, deep in thought"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Book a call, early on the page so people know they can talk first. */}
      <section className="bg-cream pt-12 md:pt-16">
        <Container>
          <div className="max-w-4xl mx-auto rounded-3xl bg-white border border-sand/30 p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <div className="flex-1">
              <p className="font-sans text-xs uppercase tracking-widest text-sage mb-3">Prefer to talk first?</p>
              <h2 className="font-serif text-2xl md:text-3xl leading-tight mb-3">Book a free discovery call</h2>
              <p className="font-sans text-sm md:text-base text-espresso/60 leading-relaxed">
                A relaxed 20-minute conversation about Steady, your goals, and whether it&rsquo;s right for you.
              </p>
            </div>
            <div className="flex-none">
              <Button href={BOOK_CALL} variant="outline" size="md">
                Book a Call
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Midwinter */}
      <Section background="cream">
        <Container>
          <div className="max-w-3xl mx-auto">
            <Heading>It&rsquo;s midwinter. Why are we starting the year like it&rsquo;s summer?</Heading>
            <Prose>
              <p>
                In January, the trees are still bare, flowers haven&rsquo;t blossomed just yet, the ground is resting
                and roots are deepening underground to gather strength for spring.
              </p>
              <p>And yet every January we&rsquo;re told to leap: new year, new you, big goals, total overhaul, starting Monday.</p>
              <p>
                So we sprint, back to inboxes, deadlines and new projects, while we&rsquo;re tired, stressed and still
                recovering from December. By the end of January, almost half of us have given up. Then we decide
                we&rsquo;re the problem.
              </p>
              <p className="font-serif text-2xl text-espresso">You&rsquo;re not the problem. The timing and the pace are.</p>
              <p>
                You are ready for something big in 2027, even life-changing. The commitment to sustainable change in
                this 6-week programme helps you distil your goals into a longer-term reality. So the &lsquo;new
                year&rsquo; passion turns a spark into a fire that continues to burn throughout the year.
              </p>
            </Prose>
          </div>
        </Container>
      </Section>

      {/* Why January goals fade */}
      <Section background="white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <Heading>Why January goals fade, and what people really want</Heading>
            <Prose>
              <p>You&rsquo;re not imagining it. The numbers tell the same story every year:</p>
              <Bullets
                items={numbers.map((n) => (
                  <>
                    <b className="font-medium text-espresso">{n.lead}</b> {n.text}
                  </>
                ))}
              />
              <p>
                We all want to feel better in body and mind, and to make it stick. The goals aren&rsquo;t the problem.
                The method is: too much, too fast, at the most depleted point of the year.
              </p>
              <p>
                Steady is built for exactly this. It gives your January energy somewhere steady to go, so the change
                actually lasts.
              </p>
            </Prose>
          </div>
        </Container>
      </Section>

      {/* A different way to begin */}
      <Section background="cream">
        <Container>
          <div className="max-w-3xl mx-auto">
            <Heading>A different way to begin</Heading>
            <Prose>
              <p>
                Steady is a place to come back to every week, from early January to late February. It&rsquo;s for busy
                professionals and creatives who want to change things, but sustainably, gently and in a way that fits
                around demanding work and full lives.
              </p>
              <p>Together, we&rsquo;ll:</p>
              <Bullets items={together} mark="✓" />
            </Prose>
          </div>
        </Container>
      </Section>

      {/* How it unfolds */}
      <Section background="white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <Heading>How it unfolds</Heading>
          </div>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {weeks.map((w, i) => (
              <li key={w.theme} className="rounded-3xl bg-cream p-7">
                <p className="font-sans text-xs uppercase tracking-widest text-sage mb-2">Week {i + 1}</p>
                <h3 className="font-serif text-2xl mb-2">{w.theme}</h3>
                <p className="font-sans text-base text-espresso/70 leading-relaxed">{w.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* What you'll take with you */}
      <Section background="cream">
        <Container>
          <div className="max-w-3xl mx-auto">
            <Heading>What you&rsquo;ll take with you</Heading>
            <Prose>
              <p>
                Spanning the pillars of movement, breath, nutrition and community, you will leave with:
              </p>
              <Bullets items={takeaways} />
              <p>We also share one dedicated online breathwork session together, a longer and deeper practice.</p>
              <p>
                With every technique, you&rsquo;ll learn what&rsquo;s actually happening in your body and mind, and why
                it works. That understanding is the missing piece in most resolutions. When you know why a habit
                matters, feel the difference it makes, and link it to what you value, you have a bigger why. And a
                bigger why is what keeps you going long after January&rsquo;s motivation has faded.
              </p>
            </Prose>
          </div>
        </Container>
      </Section>

      {/* What's included + who it's for */}
      <Section background="white">
        <Container>
          <div className="max-w-5xl mx-auto grid gap-12 md:grid-cols-2">
            <div>
              <Heading>What&rsquo;s included</Heading>
              <div className="font-sans text-base md:text-lg text-espresso/75 leading-relaxed">
                <Bullets items={included} mark="✓" />
              </div>
            </div>
            <div>
              <Heading>Who it&rsquo;s for</Heading>
              <div className="font-sans text-base md:text-lg text-espresso/75 leading-relaxed space-y-4">
                <p>Steady is for busy professionals and creatives, women and men, who:</p>
                <Bullets items={whoFor} />
                <p>
                  You don&rsquo;t need any experience of yoga, breathwork or meditation. Everything is accessible, with
                  options for every body.
                </p>
                <p className="text-sm text-espresso/60">
                  Steady isn&rsquo;t therapy or medical treatment. If you&rsquo;re managing a health condition or going
                  through a mental health crisis, please speak to your GP first. I&rsquo;m happy to talk about whether
                  Steady is right for you.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* About me */}
      <Section background="cream">
        <Container>
          <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-[2fr_3fr] md:items-center">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="/images/shoot-2026/niamh-seated-white-top.jpg"
                alt="Niamh Byron seated, wearing a white top"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <Heading>About me</Heading>
              <Prose>
                <p>
                  I&rsquo;m Niamh Byron, a somatic coach, breathwork facilitator and yoga teacher, training as a yoga
                  therapist. My work is about helping people listen to their bodies, especially when life is loud. I
                  created Steady because I kept seeing the same thing every January: capable, busy professionals and
                  creatives burning out on goals they set in a rush, on top of already full workloads. I wanted to offer
                  a slower, kinder way to begin, one that follows the rhythm of the seasons.
                </p>
              </Prose>
            </div>
          </div>
        </Container>
      </Section>

      {/* Investment */}
      <Section background="white">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center">
              <Heading>Investment</Heading>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {pricing.map((p) => (
                <div key={p.option} className="rounded-3xl bg-cream p-8 flex flex-col">
                  <p className="font-sans text-xs uppercase tracking-widest text-sage mb-3">{p.option}</p>
                  <p className="font-serif text-5xl mb-4">{p.price}</p>
                  <p className="font-sans text-base text-espresso/70 leading-relaxed">{p.includes}</p>
                </div>
              ))}
            </div>
            <p className="font-sans text-base text-espresso/70 leading-relaxed text-center mt-8">
              Places are limited to 20. You can also buy a place as a gift. Employers can sponsor places for their
              teams, and invoices are available.
            </p>
            <div className="mt-8 text-center">
              <Button href={JOIN} variant="primary" size="lg">
                Register my interest
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <FAQSection heading="FAQs" items={faqs} background="cream" />

      {/* Final call to action + waitlist form */}
      <Section background="sage" id="join">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading>You don&rsquo;t have to bloom in January. Nothing in nature does.</Heading>
            <p className="font-sans text-base md:text-lg text-espresso/70 leading-relaxed">
              This year, start slowly. Put down roots. Let your goals grow in their own time.
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <EventEnquiryForm
              retreatTitle="Steady: January Reset"
              retreatSlug="steady"
              primaryLabel="Register my interest"
              messagePlaceholder="Anything you'd like me to know..."
              callBlurb="A relaxed 20-minute conversation about Steady, your goals, and whether it's right for you."
            />
          </div>
        </Container>
      </Section>

      {/* Restore cross-link */}
      <Section background="cream">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <Heading>Want to meet in person?</Heading>
            <Prose>
              <p>
                I&rsquo;m also hosting Restore: September Reset (Água), a small in-person retreat by the river in the wild north of
                Portugal, 17&ndash;21 September 2027. It&rsquo;s a chance to return to your goals as the year turns.
                It&rsquo;s booked separately from Steady: join one, or both.
              </p>
            </Prose>
            <div className="mt-8">
              <Link
                href="/retreats/restore"
                className="font-sans text-base underline underline-offset-4 hover:text-terracotta"
              >
                Discover the retreat &rarr;
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
