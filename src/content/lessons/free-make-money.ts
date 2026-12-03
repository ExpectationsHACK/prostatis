import type { Lesson } from "../types";

// Free lesson 3 of 3 (src/lib/free-course.ts). Builds urgency: "this pays, and I need the full
// system." Honest about money: example prices only, no income promises.
const lesson: Lesson = {
  id: "free-make-money",
  title: "How to make money from these skills",
  minutes: 20,
  outcome: "A clear picture of the four ways people earn from websites and AI assistants, an honest first-client plan, and a list of 10 real businesses near you, each with what it's missing and a first message ready to send.",
  intro:
    "This lesson is about money, so it's honest. Nobody can promise you an income, and anyone who does is selling a dream. What we can show you is how people really earn from these skills, what businesses pay for, a realistic path to a first client, and how to start today with a list of real businesses near you. How fast it goes depends on your effort, your consistency and how many businesses you talk to.",
  core: "You earn by solving a problem a business can see: start with one clear offer, show it on real work, and add monthly support so one client keeps paying.",
  youNeed: [
    "Your page from Free lesson 1 and your assistant from Free lesson 2",
    "Google Maps on your phone or laptop",
    "A notes app or a sheet of paper",
    "About 20 minutes",
  ],
  sections: [
    {
      heading: "Four ways to earn",
      blocks: [
        { t: "p", text: "There are four common ways people turn these skills into income. Most start with the first and add the others over time." },
        {
          t: "define",
          term: "Care plan",
          also: ["Retainer"],
          like: "a monthly arrangement with your mechanic: a set fee, and he checks the car before anything breaks down.",
          meaning: "A monthly fee a business pays you for ongoing work agreed in advance: updates, checks and keeping its assistant's answers current. Also called a **retainer**. A project pays once; a care plan pays every month.",
        },
        {
          t: "table",
          columns: ["Way to earn", "What you sell", "Example"],
          rows: [
            ["1. Client projects", "A website or an assistant built for one business", "A five-page website for a salon"],
            ["2. Care plans", "Monthly updates, checks and support", "Keeping a restaurant's menu, prices and chat assistant up to date"],
            ["3. Packages", "A fixed-price bundle with one clear result", "“Website + WhatsApp assistant” at one price"],
            ["4. Your own products", "Templates, guides or lessons you make once and sell many times", "A ready-made website template for caterers"],
          ],
        },
        { t: "p", text: "**What do businesses pay?** In the course's Lagos examples, a five-page business website is priced at around ₦250,000 and a bigger package with bookings or a shop at around ₦500,000, with a monthly care plan on top. These are **examples only**: real prices depend on your city, the business and your experience, and the tracks show you how to set yours." },
        {
          t: "check",
          q: "A bakery pays you every month to update its prices, check its site and keep its assistant's answers current. Which way to earn is that?",
          options: ["A client project", "A care plan", "A product you sell to many people"],
          answer: 1,
          why: "Ongoing work for a fixed monthly fee, agreed in advance, is a care plan. It's what turns one client into steady income.",
        },
      ],
    },
    {
      heading: "Why websites plus assistants win",
      blocks: [
        { t: "p", text: "Someone who only builds websites sells one thing, once. Someone who can also set up assistants and automation solves more of a business's problems, so one client can grow into a bigger project and a monthly care plan." },
        {
          t: "sketch",
          sketch: {
            layout: "versus",
            left: { title: "Website only", nodes: [{ draw: "page", label: "one site" }, { draw: "coins", label: "paid once" }] },
            right: { title: "Website + assistant", nodes: [{ draw: "robot", label: "site, assistant, bookings" }, { draw: "calendar", label: "paid every month", hot: true }] },
          },
          caption: "One skill sells once; combined skills grow one client into a bigger project and a monthly care plan.",
        },
        {
          t: "scenario",
          title: "One client, three pieces of work",
          text: "Bisi first asks for a simple website. Once it's live, you show her how many customers ask the same questions at night, and offer an assistant that answers them and takes fitting bookings. A month later she asks you to keep her prices, photos and assistant's answers up to date every month. One client: a site, an assistant and a care plan. (Bisi is the course's practice client; this is illustrative.)",
        },
      ],
    },
    {
      heading: "Quick win: map your first 10 businesses",
      blocks: [
        {
          t: "define",
          term: "Prospect",
          like: "a customer a trader spots walking towards her stall: not buying yet, but likely to need what she sells.",
          meaning: "A business that might need what you offer and hasn't said yes yet. Every client starts as a name on a list of prospects.",
        },
        { t: "p", text: "Most beginners wait for clients to find them. Clients come from conversations you start, and the easiest place to start is businesses you already know." },
        {
          t: "try",
          title: "List 10 businesses and what each is missing",
          minutes: 8,
          steps: [
            "Open Google Maps and search near you: “salon near me”, “restaurant in [your area]”, “tailor in [your area]”. Add businesses you already know from your street, your place of worship or the market.",
            "Pick 10 that have no website, a website that's broken or hard to use on a phone, or slow replies on WhatsApp (their reviews and posts often show it).",
            "For each one, write one sentence: “They are losing [what] because [why].” For example: “Mama Tolu's Kitchen is losing evening orders because nobody replies on WhatsApp after 8pm.”",
            "Put a star next to the three you'd most like to help.",
          ],
        },
        {
          t: "table",
          columns: ["Business", "They are losing…", "Because…"],
          rows: [
            ["[Business name]", "[what]", "[why]"],
            ["A salon in Surulere (example)", "weekend bookings", "customers can't see prices or book without calling"],
            ["A gravel supplier in Ikorodu (example)", "orders from builders", "there's no number or price list anywhere online"],
          ],
        },
        { t: "p", text: "Then write a short, honest first message. Make it about them, not you, and end with a question instead of asking for money." },
        {
          t: "code",
          lang: "text",
          text: `Hello [owner's name], I'm [your name]. I came across [business] on [Google Maps / Instagram] and I like [one real thing you noticed].

I noticed [the problem, said kindly: e.g. your prices aren't online, so customers have to message to ask].

I'm learning to build websites and WhatsApp assistants for businesses like yours, and I made a quick sample page for you. Would you like to see it?`,
        },
        {
          t: "warn",
          text: "Be honest in every message: say you're learning if you are, never claim results you haven't had, and don't send the same message to dozens of people at once. One personal message beats fifty copies.",
        },
        {
          t: "win",
          title: "You have a real list of businesses",
          proved: "You turned “I don't know who would pay me” into 10 real businesses, each with a problem you can name and a reason to contact them.",
          cue: "Keep this list: the full tracks build on it.",
        },
      ],
    },
    {
      heading: "A realistic path",
      blocks: [
        { t: "p", text: "Here's a sample path for someone learning in their spare time. It's a guide, not a promise: how fast it goes depends on your effort, your consistency and how many businesses you talk to." },
        {
          t: "define",
          term: "Case study",
          like: "the before-and-after photos a barber hangs on his wall: proof of what he can do, from real customers.",
          meaning: "A short, honest story of one real project: the problem, what you built and what changed, shared with the client's permission. It's how new clients learn to trust you.",
        },
        {
          t: "steps",
          items: [
            { title: "Weeks 1 to 4: learn and build two samples", detail: "Work through a track and build two sample projects, for example one for the practice business and one for a real business near you, so you have work to show." },
            { title: "Month 2: your first client", detail: "Talk to the businesses on your list. Your first client may pay less than later ones: agree the price in writing, do excellent work, and ask to share it as a case study." },
            { title: "Month 3 onwards: raise prices, add care plans", detail: "With real work to show, raise your prices every two or three projects and offer each client a monthly care plan." },
          ],
        },
        {
          t: "sketch",
          sketch: { layout: "flow", nodes: [{ draw: "book", label: "learn + 2 samples" }, { draw: "handshake", label: "first client" }, { draw: "calendar", label: "care plans", hot: true }], arrows: ["talk to your list", "do great work"] },
          caption: "The honest path: learn and build two samples, win a first client from your own list, then grow with better prices and monthly care plans.",
        },
        {
          t: "check",
          q: "Your first client offers less than you hoped, but it would be a strong example of your work. What's a sensible move?",
          options: ["Refuse: never work for less", "Agree the price in writing, do excellent work and ask to share it as a case study", "Accept, then do the minimum"],
          answer: 1,
          why: "A first project's biggest payment is the proof it gives you. Put the price in writing, deliver well, and use it to win the next client.",
        },
        { t: "p", text: "The full tracks give you the rest of the system, so you're not working it out alone: the complete build process, a way to show your work honestly, pricing and packages, a written agreement before work starts, the messages that open conversations, and how to deliver and get paid in full." },
      ],
    },
  ],
  task: {
    title: "Your first 10 businesses and one message",
    steps: [
      "List 10 real businesses near you, from Google Maps and the places you already know.",
      "Write one sentence for each: “They are losing [what] because [why].”",
      "Star the three you'd most like to help.",
      "Write a first message to one of them using the template, with one real thing you noticed about the business.",
      "Optional, if you feel ready: send it, personally and honestly.",
    ],
    done: ["I have 10 real businesses on my list", "Each has one sentence saying what it's losing and why", "I starred my top three", "I wrote one honest, personal first message"],
  },
  recap: [
    "There are four ways to earn: **client projects**, monthly **care plans**, fixed-price **packages** and your own **products**, like templates.",
    "Websites plus assistants win because one client can grow into a bigger project and a monthly care plan.",
    "A **prospect** is a business that might need what you offer; every client starts as a name on a list of prospects.",
    "Describe each business's problem in one sentence, “They are losing [what] because [why]”, and start your message with it, kindly and honestly.",
    "A first client may pay less: agree the price in writing, do excellent work and ask to share it as a **case study**.",
    "Nobody can promise an income: results depend on your effort, your consistency and how many businesses you talk to.",
  ],
  resources: [
    { label: "Google Maps", url: "https://www.google.com/maps", note: "Find businesses near you, read their reviews and see whether they have a website." },
    { label: "HubSpot Academy: free sales courses", url: "https://academy.hubspot.com/courses/sales", note: "Free, practical lessons on starting conversations with businesses." },
    { label: "WhatsApp Business app", url: "https://business.whatsapp.com/products/business-app", note: "What many of your future clients already use, so you know what they see." },
  ],
  quiz: [
    { q: "Which of these is a care plan?", options: ["A monthly fee for agreed updates, checks and support", "A one-off website paid once", "A template sold to many people", "A discount for paying early"], answer: 0, why: "A care plan is ongoing monthly work agreed in advance. It turns one project into steady income.", from: 0, aim: "proposals-pricing" },
    { q: "Why does knowing websites and assistants together usually earn more than websites alone?", options: ["One client can grow into a bigger project and a monthly care plan", "Assistants are free to build, so you can charge anything", "Businesses no longer buy websites", "Clients never compare prices"], answer: 0, why: "Combined skills solve more of one business's problems, so the same client buys more and keeps paying.", from: 1, aim: "core" },
    { q: "Which sentence best describes a prospect's problem?", options: ["“They are losing evening orders because nobody replies on WhatsApp after 8pm”", "“They need a website”", "“Their business is bad”", "“They should hire me”"], answer: 0, why: "It names what they lose and why, in their terms. That's what makes an owner want to keep reading.", from: 3, aim: "find-prospects" },
    { q: "How should your first message to a business begin?", options: ["Start with their problem, kindly and honestly, then ask a question", "List every skill you have", "Promise to double their sales", "Ask for payment in the first line"], answer: 0, why: "Owners care about their problem, not your skills list. Honest and kind beats big promises every time.", from: 3, aim: "client-work" },
    { q: "What's the honest answer to “How much will I earn?”", options: ["It depends on your effort, your consistency and how many businesses you talk to", "₦1,000,000 in your first month, guaranteed", "Nothing at all until you finish both tracks", "The same as everyone else who takes the course"], answer: 0, why: "Nobody can promise an income. What you control is the work, the consistency and the number of conversations.", from: 5, aim: "core" },
  ],
  celebrate: {
    title: "Free lessons complete: you have a plan and a list",
    proved: "You know the four ways people earn from these skills and why combining them grows one client into steady work, and you have 10 real businesses with a problem you can name for each.",
    badge: "First ten",
    badgeDesc: "Listed 10 real businesses to help",
  },
};

export default lesson;
