// Blog content for DD Cookers — single source of truth, same pattern as
// site-data.mjs (plain ESM so Next.js and Node can both import it).
//
// Rules for this file (SEO + editorial):
//   - Plain easy-English copy. Keep prices, place names, brand, Tamil terms.
//   - Only state facts that exist elsewhere on the site (prices, menu items,
//     services, staff, areas served). Never invent reviews, ratings, awards,
//     years, counts or certifications.
//   - Never use the word "quote" — booking/estimate wording only.
//   - Paragraphs may contain internal links as [label](/path) — the article
//     renderer turns them into <Link>. Keep them pointing at real pages.
//   - Each article targets ONE informational keyword (see docs/seo/
//     02-keyword-research.md, Group F) and links to money pages instead of
//     repeating their exact-match titles (cannibalisation control).

export const BLOG_POSTS = [
  {
    slug: 'how-to-choose-a-wedding-caterer',
    title: 'How to Choose a Wedding Caterer in Kanyakumari',
    description:
      'A simple checklist for choosing a wedding caterer in Kanyakumari: menu styles, per-plate prices, food safety, staff size, and booking tips.',
    date: '2026-12-28',
    intro:
      'Good food is the part of a wedding your guests remember longest. Picking the right catering team early saves stress later. Here is a simple checklist you can use when you compare caterers in Kanyakumari.',
    sections: [
      {
        h2: 'Decide the food style first',
        paragraphs: [
          'Weddings in our district usually choose one of three styles: a traditional banana leaf meal, a decorated buffet, or both. Some families also book pure cooking, where they buy the ingredients and we bring the chefs and staff. Decide your style before you call anyone — it changes the menu, the team size, and the price.',
          'See how each style works on our [complete catering service](/services/catering) page, or look at the [full menu with per-plate prices](/menu).',
        ],
      },
      {
        h2: 'Ask what the price per plate includes',
        paragraphs: [
          'A low price can hide extra costs. Ask for the price per plate in writing, and check what it covers: starters, main courses, desserts, drinks, servers, crockery, and cleaning after the event.',
          'Our prices are open on the website. Traditional catering starts at ₹350 per plate, and the Silver, Gold, and Platinum [packages](/packages) cost ₹499, ₹999, and ₹1799 per guest. The final price depends on your menu, guest count, and live counters.',
        ],
      },
      {
        h2: 'Check food safety and freshness',
        paragraphs: [
          'Ask where the food is cooked, how it travels, and how long it sits before serving. Food cooked the same day and carried in hot-food carriers tastes better and stays safe.',
          'DD Cookers works from a central kitchen in Yezhusattupathu, Kanyakumari, with hot-food carriers that take hot dishes straight to your venue. Read more about our kitchen and chefs on the [about page](/about).',
        ],
      },
      {
        h2: 'Match the team size to your guest count',
        paragraphs: [
          'A hundred guests and a thousand guests need very different numbers of servers and chefs. Ask how many staff will come on the day, and what they will do — serving, refills, and cleaning all need people.',
          'We handle events from 50 to 1000+ guests with 50+ uniformed staff who serve at the tables, refill dishes, and clean up after the event. Tell us your guest count and we will plan the team for it on the [booking page](/booking).',
        ],
      },
      {
        h2: 'Book early and keep one contact person',
        paragraphs: [
          'Wedding dates fill up fast, especially in the season. Once you fix the date, book your caterer and share the final guest count a few days before the event.',
          'You can [book online](/booking) or send a message on WhatsApp at 918508404151. One team handles your event from the first call to the last plate, so nothing gets lost between people.',
        ],
      },
    ],
    related: [
      { label: 'See catering packages and prices', href: '/packages' },
      { label: 'Browse the full menu', href: '/menu' },
      { label: 'Book your event', href: '/booking' },
    ],
  },
  {
    slug: 'south-indian-wedding-food-menu-ideas',
    title: 'South Indian Wedding Food Menu Ideas',
    description:
      'Plan a South Indian wedding menu with these ideas: starters, biryani, traditional sides, sweets, and live counters, with real prices from DD Cookers.',
    date: '2026-12-28',
    intro:
      'A South Indian wedding menu has a simple job: keep every guest happy, from the children who want snacks to the elders who want plain curd rice. Here is a menu plan that works for most weddings in Kanyakumari, with real dishes from our kitchen.',
    sections: [
      {
        h2: 'Start with welcome drinks and light starters',
        paragraphs: [
          'Guests arrive hungry, so start light. Traditional welcome drinks, juice, and filter coffee go well with small starters while the main meal is being served.',
          'Popular starters from our kitchen include Chicken 65, Chicken Tikka, Mutton Chukka, and Chettinad Chicken. Vegetarian guests can start with hot dosas and vadas from the tiffin section.',
        ],
      },
      {
        h2: 'Make the rice and biryani section strong',
        paragraphs: [
          'Rice dishes are the heart of the meal. Most families pick one biryani and two or three rice dishes so there is variety without too much waste.',
          'Our bestseller is Seeraga Samba Mutton Biryani, slow-cooked in a copper pot over a real wood fire. Chicken Biryani, Mutton Ghee Rice, Curd Rice, Lemon Rice, and Tamarind Rice are usual choices too. See the full [rice and biryani list with prices](/menu).',
        ],
      },
      {
        h2: 'Add traditional sides and gravies',
        paragraphs: [
          'Sambar, coconut chutney, and a couple of vegetable gravies tie the meal together. Home-style dishes like Kathirikai Gotsu and poriyal made with hand-ground spices make the meal feel like a family function, not a hotel buffet.',
          'If you want pure traditional cooking, where your family buys the ingredients and we cook at the venue, see our [bulk cooking service](/services/cooking).',
        ],
      },
      {
        h2: 'Finish with sweets and desserts',
        paragraphs: [
          'No South Indian wedding is complete without dessert. Kesari, Kanyakumari Wheat Halwa made with pure cow ghee, and Elaneer Payasam are the usual favourites on our menu.',
          'Planning a live dessert or snack counter for the evening? Our [live food stalls](/services/stall) include popcorn, cotton candy, and custom dessert bars.',
        ],
      },
      {
        h2: 'How much food should you plan per guest?',
        paragraphs: [
          'A safe plan is three to four dishes per person across starters and mains, plus one dessert and drinks. Our Silver, Gold, and Platinum [packages](/packages) list exactly how many starters, mains, and desserts each level includes, so you can match the package to your guest count.',
          'Tell us your guest count and food preferences on the [booking page](/booking), and we will suggest a menu that fits.',
        ],
      },
    ],
    related: [
      { label: 'See the full menu with prices', href: '/menu' },
      { label: 'Compare catering packages', href: '/packages' },
      { label: 'Ask about traditional cooking', href: '/services/cooking' },
    ],
  },
  {
    slug: 'banana-leaf-wedding-meal-what-to-expect',
    title: 'Banana Leaf Wedding Meal: What to Expect',
    description:
      'What is a banana leaf wedding meal? See how it works, what DD Cookers sets up, and how to plan one for your wedding in Kanyakumari.',
    date: '2026-12-28',
    intro:
      'The banana leaf meal is the traditional way to serve a South Indian wedding feast. Dishes are served in order on a fresh leaf, and guests eat without plates or cutlery. Here is what to expect and how to plan one for your event.',
    sections: [
      {
        h2: 'How a banana leaf meal is served',
        paragraphs: [
          'Each guest gets a fresh banana leaf. Small items like pickles and chutneys go on the top edge of the leaf, and rice with gravies is served in the middle. Dishes come in a set order, and guests eat with their right hand.',
          'Because the leaf is natural, there is no plastic or steel plate to wash after the meal — the leaves can be cleaned up with the rest of the waste.',
        ],
      },
      {
        h2: 'What DD Cookers sets up',
        paragraphs: [
          'We bring the leaves, the food in hot-food carriers, and the serving staff. Our 50+ uniformed servers walk down the rows, serve each dish in order, refill what guests ask for, and clean the area after the meal.',
          'Traditional welcome drinks and unlimited refills on the main dishes are part of the service. The same team handles the cooking, so the food arrives hot and the service stays steady from the first leaf to the last.',
        ],
      },
      {
        h2: 'Where a banana leaf meal works best',
        paragraphs: [
          'Banana leaf meals suit weddings, receptions, house warmings, poojas, and temple functions. They work indoors in a hall or outdoors under a pandal, as long as there is space for rows of chairs or mats.',
          'We travel across Kanyakumari district — Nagercoil, Marthandam, Thuckalay, Colachel, and Kovalam — with the full setup. Check our [wedding catering service](/services/catering) for buffet and banana leaf options together.',
        ],
      },
      {
        h2: 'Planning tips for your leaf meal',
        paragraphs: [
          'Confirm the guest count a few days before the event, because leaves and food are prepared for the exact number. Tell us about vegetarian-only tables, elderly guests who may need softer food, and any children coming.',
          'Ready to plan? See the [menu with per-plate prices](/menu) or send your date and guest count on the [booking page](/booking).',
        ],
      },
    ],
    related: [
      { label: 'Wedding catering service', href: '/services/catering' },
      { label: 'Menu and per-plate prices', href: '/menu' },
      { label: 'Book a banana leaf meal', href: '/booking' },
    ],
  },
  {
    slug: 'live-food-counters-for-weddings',
    title: 'Live Food Counters for Weddings',
    description:
      'Live food counters make weddings fun: dosa grills, chaat, barbecue, popcorn, and dessert bars. See which counters fit your guest count.',
    date: '2026-12-28',
    intro:
      'A live food counter is a small stall at your event where a chef cooks one dish in front of your guests. It keeps people talking and snacking between the main meals. Here is how to pick the right counters for your wedding.',
    sections: [
      {
        h2: 'What makes a counter work',
        paragraphs: [
          'A live counter needs three things: a chef, the equipment, and a small space with power. Guests place their order, watch it being made, and eat it hot. Nothing sits in a tray waiting — every item is fresh.',
          'DD Cookers brings the stall, the equipment, and the counter chefs to your venue. See the full [live food stalls and counters](/services/stall) page for the setup details.',
        ],
      },
      {
        h2: 'Popular counters at weddings',
        paragraphs: [
          'Hot dosa grills and pani puri or chaat counters are the usual crowd favourites. Live barbecue with kebabs and tikkas works well for evening receptions, while filter coffee and juice counters suit the afternoon meal.',
          'For children, popcorn and cotton candy counters are a hit, and a custom dessert bar closes the evening nicely. You can mix two or three counters depending on your space and guest count.',
        ],
      },
      {
        h2: 'How many counters do you need?',
        paragraphs: [
          'One or two counters are enough for a small reception of about a hundred guests. Larger weddings with 500 or more guests do better with two or three counters in different spots, so queues stay short.',
          'The Gold package includes one live counter and the Platinum package includes two. Compare what each level covers on the [packages page](/packages).',
        ],
      },
      {
        h2: 'Plan the counter with the main meal',
        paragraphs: [
          'Counters work best as a snack between the main dishes, not as a replacement for them. Tell us the event timeline — welcome, main meal, evening snacks — and we will place the counters where they help the flow.',
          'Add counters to your event on the [booking page](/booking), or ask our team on WhatsApp at 918508404151 which counters suit your venue.',
        ],
      },
    ],
    related: [
      { label: 'Live food stalls service', href: '/services/stall' },
      { label: 'Packages with live counters', href: '/packages' },
      { label: 'Book counters for your event', href: '/booking' },
    ],
  },
];

/** Find a post by its URL slug. Returns undefined for unknown slugs. */
export function getBlogPost(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
