import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonials",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      description:
        "Their words. Still worth filling in for a video testimonial — it shows under the video, and it is what search engines and screen readers can read.",
      // Required for a written testimonial, optional once there is a video, so
      // a video can stand on its own without inventing a quote for it.
      validation: (r) =>
        r.custom((value, context) => {
          const doc = context.document as { video?: { asset?: unknown } } | undefined;
          if (value) return true;
          if (doc?.video?.asset) return true;
          return "Add their quote, or upload a video below.";
        }),
    }),
    defineField({
      name: "video",
      title: "Video testimonial",
      type: "file",
      options: { accept: "video/mp4,video/webm,video/quicktime" },
      fields: [
        {
          name: "alt",
          title: "Description",
          type: "string",
          description:
            "What happens in the video, for people using a screen reader. E.g. “Sarah describes her experience of the Algarve retreat.”",
        },
      ],
      description:
        "Optional. Upload an .mp4, .webm or .mov. It does NOT play on its own — visitors see a still and press play, so nobody gets unexpected sound. Please keep clips short and make sure the person is happy to appear on a public website.",
    }),
    defineField({
      name: "videoPoster",
      title: "Video still image",
      type: "image",
      options: { hotspot: true },
      hidden: ({ document }) => !(document?.video as { asset?: unknown } | undefined)?.asset,
      description:
        "Optional. The picture shown before someone presses play. Without one, the browser picks a frame itself, which is sometimes an unflattering one.",
    }),
    defineField({
      name: "service",
      title: "Service",
      type: "string",
      options: { list: ["1-1 Coaching", "Group Classes", "Workshops", "Corporate", "Retreat"] },
    }),
    defineField({ name: "rating", title: "Rating", type: "number", validation: (r) => r.min(1).max(5) }),
    defineField({ name: "isFeatured", title: "Featured", type: "boolean", initialValue: false }),
  ],
  preview: {
    select: { title: "name", subtitle: "service", hasVideo: "video.asset" },
    prepare: ({ title, subtitle, hasVideo }) => ({
      // Marks the video ones so they are tellable apart in the list.
      title: hasVideo ? `${title} (video)` : title,
      subtitle,
    }),
  },
});
