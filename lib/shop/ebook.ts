// The YOUbased ebook. Bought through a Stripe Payment Link (set up in the
// Stripe Dashboard), which sends buyers back to /shop/youbased/thank-you,
// where they download the PDF.

export const ebook = {
  slug: "youbased",
  name: "YOUbased",
  tagline: "Vegetarian recipes and meal inspiration with YOU at the centre",
  headline: "Nourish your body and mind",
  priceEur: 9.99,
  format: "PDF, 75 pages",
  // Live Stripe Payment Link. In Stripe, its "After payment" setting should
  // redirect to
  // https://www.niamhpadma.com/shop/youbased/thank-you?session_id={CHECKOUT_SESSION_ID}
  stripePaymentLink: "https://buy.stripe.com/9B6aEY1oOb954F70gy00002",
  // The PDF lives in a private Supabase Storage bucket (never in this public
  // repo). The thank-you page signs a one-hour download link for it, only
  // once Stripe confirms the order is paid.
  pdf: {
    bucket: "shop-downloads",
    path: "YOUbased.pdf",
    downloadName: "YOUbased.pdf",
  },
  intro:
    "61 home-cooked recipes for busy days and slow ones, from a 30-minute lunch to a dinner that surprises your guests. Every dish is vegetarian, and many are fully vegan.",
  welcome: [
    'Through studying functional nutrition, mindful eating and the body, I live by the fact that there is no "one size fits all". These recipes put you first. They don\'t follow a diet plan or fit into a square box.',
    "Use them as a baseline and bring your own flavour to the chopping board. And before you eat, take a moment to think about the journey each ingredient took to reach your plate. One deep breath helps your body digest, and keeps you fuller for longer.",
  ],
  chapters: [
    { name: "Breakfast & brunch", count: 9, examples: "Christmas apple baked oats, banana & oat pancakes, home-made granola, smashed avo with roast chickpeas" },
    { name: "Smoothies & shakes", count: 3, examples: "Blueberry breakfast shake, mango, ginger & turmeric smoothie, morning smoothie boost" },
    { name: "Salads, bowls & light lunches", count: 12, examples: "Rainbow Buddha bowl with tahini sauce, beetroot & goats cheese salad, feta-stuffed sweet potato skins" },
    { name: "Pasta & noodles", count: 8, examples: "Creamy cashew pesto pasta, lentil spag bol, satay noodles, sweet potato & aubergine lasagne" },
    { name: "Bakes, roasts, tarts & pies", count: 13, examples: "Lentil cottage pie, turmeric yogurt whole roast cauliflower, ricotta, spinach & mushroom tart" },
    { name: "Curries, stews, one-pots & wraps", count: 8, examples: "Friday-night sweet potato & chickpea curry, BBQ pulled jackfruit tacos, veggie Vietnamese pho" },
    { name: "Soups, dips & sharing plates", count: 4, examples: "Spicy sweet potato soup, sun-dried tomato hummus, falafel mezze board with tabbouleh, bruschetta" },
    { name: "Sweet treats", count: 4, examples: "3-ingredient vegan chocolate mousse, vegan protein cookies, gooseberry crumble, strawberry & mascarpone tart" },
  ],
  bonus:
    "Plus a bonus chapter: twelve recipes from other chefs that inspire me, each with my own twist.",
  notes: [
    { heading: "How it's written", body: "Every recipe serves 4 unless it says otherwise, with prep and cook times. Spoon measures are level and tins are 400 g." },
    { heading: "For every oven", body: "Temperatures are given for conventional, fan and gas ovens, with metric measurements throughout." },
    { heading: "Vegan when you want", body: "Swaps such as oat milk for dairy or maple syrup for honey are noted wherever they work." },
  ],
};
