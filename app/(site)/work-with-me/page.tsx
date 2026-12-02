import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceTabs } from "@/components/sections/ServiceTabs";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import {
  ServicesBento,
  type BentoService,
} from "@/components/services/ServicesBento";
import { client } from "@/lib/sanity/client";
import { testimonialsQuery, waysToWorkQuery } from "@/lib/sanity/queries";
import type { WaysToWorkConfig } from "@/components/sections/WaysToWorkSection";
import { modalitiesService } from "./modalities";

export const revalidate = 86400;

interface Testimonial {
  _id: string;
  name: string;
  location?: string;
  quote: string;
  service?: string;
  rating?: number;
}

export const metadata: Metadata = {
  title: "Work With Me",
  description:
    "1-1 somatic coaching, group yoga & breathwork classes, workshops, and corporate wellness in Lisbon and London. Find the right offering for your journey.",
};

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="font-sans text-sm text-espresso/70 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span className="text-sage mt-0.5">{"✓"}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const CALENDLY_URL = "https://calendly.com/hello-somatictherapyinlisbon/30min";
const KYND_SPACE_SCHEDULE = "https://www.thekyndspace.com/class-schedule";
const WHEELHOUSE_BOOKING = "https://luma.com/user/usr-N8eo8k1Vi6YPrHt";

type WeeklyClass = { name: string; when: string; where: string };

const kyndSpaceClasses: WeeklyClass[] = [
  { name: "Dynamic Vinyasa and Breathwork", when: "Tuesday 19:30", where: "The Kynd Space Anjos" },
  { name: "Power Yoga", when: "Friday 18:00", where: "The Kynd Space Príncipe Real" },
  { name: "Yin Yoga or Yoganidr\u0101", when: "Friday 19:30", where: "The Kynd Space Príncipe Real" },
  { name: "Vinyasa Yoga", when: "Saturday 11:15", where: "The Kynd Space Príncipe Real" },
  { name: "Breathwork and Sound", when: "Saturday 12:30", where: "The Kynd Space Príncipe Real" },
];

const wheelhouseClasses: WeeklyClass[] = [
  { name: "Conscious Connected Breathwork", when: "Tuesday 17:30", where: "The Wheelhouse" },
];

function ClassList({
  title,
  bookingUrl,
  classes,
}: {
  title: string;
  bookingUrl: string;
  classes: WeeklyClass[];
}) {
  return (
    <div className="pt-2">
      <p className="font-sans text-sm uppercase tracking-widest text-sage mb-3">{title}</p>
      <ul className="divide-y divide-sand/60 border-y border-sand/60">
        {classes.map((c) => (
          <li key={c.name + c.when}>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/class flex items-center justify-between gap-4 py-3"
            >
              <span>
                <span className="block font-medium text-espresso group-hover/class:text-terracotta transition-colors">
                  {c.name}
                </span>
                <span className="block text-sm text-espresso/60">
                  {c.when} · {c.where}
                </span>
              </span>
              <span aria-hidden className="text-terracotta">→</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-4">
        <Button href={bookingUrl} variant="outline" size="sm">
          Book at {title}
        </Button>
      </div>
    </div>
  );
}

// The 1-1 coaching cards come from Studio → Ways to Work, so Niamh can rename
// them and change prices there. Images are matched by position.
const coachingImages = [
  { src: "/images/shoot-2026/niamh-desk-thinking.jpg", alt: "Niamh at her desk with a notebook and laptop", position: "object-top" },
  { src: "/images/shoot-2026/niamh-hands-on-heart.jpg", alt: "Niamh with her hands on her heart, eyes closed", position: "object-top" },
  { src: "/images/shoot-2026/niamh-walking-sleeves.jpg", alt: "Niamh moving with arms swept back", position: "object-top" },
];

// If an offering is renamed in the Studio, update its title here too.
const programmePages: Record<string, string> = {
  "listen in": "/work-with-me/listen-in",
  "1-1 one off somatic coaching": "/work-with-me/one-off-session",
  "one-off somatic coaching session": "/work-with-me/one-off-session",
};

function coachingServices(config: WaysToWorkConfig | null): BentoService[] {
  if (!config?.enabled) return [];
  return (config.offerings ?? [])
    .filter((o) => o?.title)
    .map((o, i) => {
      const ctas: BentoService["ctas"] = [];
      // Offerings with their own programme page, matched by the title set in the Studio.
      const page = programmePages[o.title.trim().toLowerCase()];
      if (page) ctas.push({ label: "More information", href: page, variant: "outline" });
      if (o.onlineUrl) ctas.push({ label: "Enquire", href: o.onlineUrl, variant: "primary" });
      if (o.inPersonUrl) ctas.push({ label: "Book in person", href: o.inPersonUrl, variant: "outline" });
      if (ctas.length === 0) {
        ctas.push({ label: "Book a Free Discovery Call", href: "/discovery-call", variant: "primary" });
      }
      return {
        id: `coaching-${o._key}`,
        category: "1-1 Coaching" as const,
        title: o.title.trim(),
        image: coachingImages[i] ?? coachingImages[0],
        body: (
          <>
            {o.duration && <p className="font-serif italic text-lg text-espresso/80">{o.duration}</p>}
            {o.description && <p className="whitespace-pre-line">{o.description}</p>}
          </>
        ),
        pricing: o.price,
        ctas,
      };
    });
}

// Replace these image paths in /public/images/services/ to update the bento imagery.
const services: BentoService[] = [
  {
    id: "group-steady",
    category: "Group Classes",
    title: "Steady: January Reset",
    image: { src: "/images/shoot-2026/niamh-desk-thinking.jpg", alt: "Niamh at her desk, deep in thought", position: "object-center" },
    body: (
      <p>
        A 6-week live group programme from Thursday 14 January to Thursday 18 February 2027, meeting live every
        Thursday evening, with every session recorded. It gives busy professionals and creatives one calm place each
        week to get clear on their goals, practise together and build habits that last, at the pace of the season
        rather than against it.
      </p>
    ),
    pricing: "From €167",
    ctas: [{ label: "More information", href: "/work-with-me/steady", variant: "primary" }],
  },
  {
    id: "group-weekly",
    category: "Group Classes",
    title: "Weekly Group Classes",
    image: { src: "/images/home-hero.jpg", alt: "Group shavasana in a candlelit studio" },
    summary:
      "Join our community for weekly somatic yoga and breathwork classes in beautiful Lisbon studios. All levels welcome — from complete beginners to experienced practitioners.",
    body: (
      <>
        <p>
          Join our community for weekly somatic yoga and breathwork classes in beautiful Lisbon studios.
          All levels welcome — from complete beginners to experienced practitioners.
        </p>
        <ClassList title="The Kynd Space" bookingUrl={KYND_SPACE_SCHEDULE} classes={kyndSpaceClasses} />
        <ClassList title="The Wheelhouse" bookingUrl={WHEELHOUSE_BOOKING} classes={wheelhouseClasses} />
      </>
    ),
    pricing: "€15–€25/class",
  },
  {
    id: "group-monthly",
    category: "Group Classes",
    title: "Monthly Group Practices",
    image: { src: "/images/services/group-monthly.jpg", alt: "Monthly somatic practice gathering" },
    body: (
      <div className="space-y-3">
        <p>Leave your details for information on upcoming online group programmes.</p>
        <Button href={CALENDLY_URL} variant="outline" size="sm">
          Leave your details
        </Button>
      </div>
    ),
  },
  {
    id: "corporate-managing-stress",
    category: "Corporate",
    title: "Managing Stress Before It Arrives",
    image: { src: "/images/shoot-2026/niamh-speaking-mic.jpg", alt: "Niamh seated, speaking into a microphone", position: "object-[center_30%]" },
    body: (
      <p>
        A 90-minute, movement-based stress management workshop for teams. Your people learn how stress lives in the
        body and leave with simple breath, movement and desk practices they can use in under two minutes.
      </p>
    ),
    ctas: [
      { label: "Learn more", href: "/work-with-me/managing-stress", variant: "outline" },
      { label: "Book a Free Discovery Call", href: "/discovery-call", variant: "primary" },
    ],
  },
  {
    id: "corporate-intro",
    category: "Corporate",
    title: "Nervous System–Informed Wellbeing",
    image: { src: "/images/shoot-2026/niamh-headshot.jpg", alt: "Niamh smiling, hand at her chin", position: "object-[center_35%]" },
    summary:
      "Practical, nervous-system-informed wellbeing programmes for organisations navigating pressure, growth and change — helping teams stay clear, resilient and effective. Delivered on-site in London and Lisbon, and online worldwide.",
    body: (
      <>
        <p>
          Padma Collective design and deliver practical, nervous system{"–"}informed wellbeing
          programmes for organisations looking to support their people through pressure, growth, and
          change. The focus is on building sustainable capacity at work, helping employees stay
          clear-headed, resilient, and effective in demanding environments.
        </p>
        <p className="font-medium text-espresso/80">Programmes are designed to support:</p>
        <BulletList
          items={[
            "Stress resilience and burnout prevention",
            "Focus, clarity, and sustainable productivity",
            "Emotional intelligence and effective communication",
            "Creativity, adaptability, and decision-making",
            "Nervous system regulation in everyday working life",
          ]}
        />
        <p className="font-medium text-espresso/80">
          Programmes combine evidence-informed practices adapted for modern workplaces, including:
        </p>
        <BulletList
          items={[
            "Breathing practices for focus, regulation, and energy management",
            "Accessible movement practices suitable for desk-based or remote work",
            "Stress regulation and resilience workshops",
            "Mindful approaches to eating, energy, and recovery",
            "Emotional resilience and self-regulation training",
            "Team connection and culture-building sessions",
          ]}
        />
        <p>
          With a background in international communications strategy, public speaking, and
          facilitation, sessions are designed to meet your team in the now with grounded, inclusive,
          and empowering sessions.
        </p>
        <p>
          No prior experience is required, and all practices are practical, accessible, and
          immediately applicable to real working moments such as meetings, presentations, deadlines,
          and challenging conversations. In-person programmes are delivered on-site in London and
          Lisbon, and online for distributed teams anywhere.
        </p>
        <h4 className="font-serif text-2xl text-espresso pt-4">Foundations Programme</h4>
        <p className="text-sm text-terracotta">Ongoing wellbeing support for modern workplaces.</p>
        <p>
          A structured programme designed to support both new starters and existing employees through
          periods of growth and change.
        </p>
        <p>
          Weekly live sessions introduce practical tools for managing stress, focus, and energy, while
          encouraging habit formation through repetition and simple real-world application.
        </p>
        <p>
          Delivered online, with recordings available for a short period and regular feedback loops
          to ensure sessions remain relevant to employee needs.
        </p>
      </>
    ),
    ctas: [
      { label: "Book a Free Discovery Call", href: "/discovery-call", variant: "primary" },
    ],
  },
  {
    id: "corporate-onsite",
    category: "Corporate",
    title: "On-Site Wellbeing Day",
    image: { src: "/images/shoot-2026/niamh-seated-white-top.jpg", alt: "Niamh smiling, seated in a white top", position: "object-top" },
    body: (
      <>
        <p className="text-sm text-terracotta">Immersive experiences to support teams through change.</p>
        <p>
          In-person wellbeing days designed to support teams at key moments, such as the start or
          completion of a project. These half-day experiences combine education, physiological reset,
          supportive movement, and integration, helping teams restore focus, energy, and connection.
        </p>
        <p>
          Often used as onboarding intensives, quarterly resets, or preparation for demanding project
          phases.
        </p>
        <p>
          On-site days run at your offices in London or Lisbon. Teams elsewhere are welcome to get in
          touch — travel can usually be arranged.
        </p>
      </>
    ),
    ctas: [
      { label: "Book a Free Discovery Call", href: "/discovery-call", variant: "primary" },
    ],
  },
];

const faqItems = [
  {
    question: "Do I need experience to work with you?",
    answer:
      "Not at all. My sessions are designed to meet you exactly where you are. Whether you've never done yoga before or have years of practice, we'll find the right approach for you.",
  },
  {
    question: "What should I wear / bring?",
    answer:
      "Comfortable clothing you can move in. I provide all mats, props, and equipment for in-studio sessions. For online sessions, a yoga mat and quiet space is all you need.",
  },
  {
    question: "Do you offer online sessions?",
    answer:
      "Yes! 1-1 coaching and select group classes are available online via Zoom. The experience is just as transformative — many of my clients work with me remotely from across Europe.",
  },
  {
    question: "What's your cancellation policy?",
    answer:
      "I ask for 24 hours notice for cancellations. Late cancellations are charged at 50% of the session fee. I understand life happens — just communicate with me and we'll find a solution.",
  },
  {
    question: "How do I know which service is right for me?",
    answer:
      "Take the questionnaire! It takes 2 minutes and helps me understand your needs so I can recommend the perfect starting point for your journey.",
  },
  {
    question: "How are 1:1 Sessions Structured?",
    answer:
      "We begin by exploring what you are seeking support with, how you want to feel and what’s possible in our time together. We co-create a programme that supports your future self and revisit your intentions as you evolve. Every session begins with a somatic check-in to settle into your body and the present moment. We explore what’s been present for you, what’s felt supportive or challenging, what your body is communicating, and coaching around your current relationship towards nutrition and your body. Sessions flow intuitively while remaining anchored in your long-term goals and intentions.",
  },
  {
    question: "What can I expect physically?",
    answer:
      "Somatics is a body-led approach. We work with your nervous system, current sensations that arise, breath and movement. Sessions include accessible movement designed to release tension, enhance focus and creativity, improve body awareness, and reconnect you with your relationship to rest. Your body may express emotion through movement, breath or sensation. We allow this expression to move gently and safely.",
  },
  {
    question: "What can I expect emotionally & mentally?",
    answer:
      "1:1 sessions can be grounding, supportive and compassionate, while being inspiring, creative, open and driven. You may experience emotional release, clarity and insight, energy and motivation. We build your capacity to feel and process emotions rather than suppress them. You are always in choice.",
  },
  {
    question: "What can I expect between sessions?",
    answer:
      "You’ll receive weekday email check-ins, additional practices and resources, and a programme structure designed for reflection and integration between sessions.",
  },
  {
    question: "What does Somatic mean?",
    answer:
      "The word ‘Somatic’ comes from the Greek word ‘Soma’ which refers to your living, breathing, sensing body. Intentional somatic practices, such as Yoga, Tai Chi, dancing, making art, going for a walk, nourishing yourself through food and even breathing, aim to guide you towards being more aware, present and understanding of your inner experience. The more you become aware of your somatic or bodily experience, the more likely you are to recognise your emotional needs and learn how to manage or cope with the range of human experiences. Rather than thinking “I need to be calm all the time”, it reminds you that you are human with a wide range of emotional needs that all need to be expressed and validated. This helps you grow your capacity and learn to respond or adapt to life in a healthy and non-harming way. It encourages you to connect with the natural rhythms and cycles of being human — rather than forcing yourself into ‘machine mode’.",
  },
];

export default async function WorkWithMePage() {
  // Real client testimonials, from Sanity — the same source the homepage uses.
  // This page used to pass a hardcoded array of invented quotes attributed to
  // named people, none of which carried a `service` matching the default
  // "Retreat" tab, which is why the section rendered as empty.
  // Both fetched together so one slow query doesn't hold up the other. The
  // offerings block is Sanity-only on purpose: it is the part Niamh reshapes
  // most, and it must never need a deploy.
  const [testimonials, waysToWork] = await Promise.all([
    client.fetch<Testimonial[]>(testimonialsQuery),
    client.fetch<WaysToWorkConfig | null>(waysToWorkQuery).catch(() => null),
  ]);
  // Cards hidden for now (Niamh is reworking them). Remove an id here to show it again.
  const hiddenServices = new Set(["corporate-intro"]);
  const allServices = [...coachingServices(waysToWork), modalitiesService, ...services].filter((s) => !hiddenServices.has(s.id));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }}
      />

      <HeroSection
        headline="Work With Me"
        subheadline="Find the practice that fits your life. From private sessions to group experiences."
        imageSrc="/images/work-with-me-hero.jpg"
        imageAlt="Two practitioners in prayer pose during a yoga class in Lisbon"
        imagePosition="top"
        ctas={[
          { label: "Take the Questionnaire", href: "/questionnaires/coaching", style: "primary" as const },
        ]}
      />

      <ServiceTabs
        tabs={["All", "1-1 Coaching", "Group Classes", "Corporate"]}
        tabContent={{
          All: <ServicesBento services={allServices} filter="All" />,
          "1-1 Coaching": <ServicesBento services={allServices} filter="1-1 Coaching" />,
          "Group Classes": <ServicesBento services={allServices} filter="Group Classes" />,
          Corporate: <ServicesBento services={allServices} filter="Corporate" />,
        }}
      />

      <TestimonialsSection
        heading="What Clients Say"
        items={testimonials}
        background="cream"
      />

      <FAQSection heading="Common Questions" items={faqItems} />

      <CTASection
        heading="Not Sure Where to Start?"
        body="Take a 2-minute questionnaire and I'll personally recommend the best path for your wellness journey."
        ctas={[
          { label: "Start the Questionnaire", href: "/questionnaires/coaching", style: "primary" },
        ]}
        background="sage"
      />
    </>
  );
}
