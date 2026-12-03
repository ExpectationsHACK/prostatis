import type { Lesson } from "../types";

// Free lesson 1 of 3 (src/lib/free-course.ts). Builds belief: "I can do this." Works on a phone.
const lesson: Lesson = {
  id: "free-first-website",
  title: "Introduction to web development: your first business page",
  minutes: 20,
  outcome: "A one-page website for a real business near you, with its name, what it sells and a button that opens a WhatsApp chat, made with Claude on your phone or laptop. And you'll know what every website is made of.",
  intro:
    "Walk past any row of shops and every business there needs customers to find it, trust it and contact it. Many still have no website, or one that's slow, out of date or hard to use on a phone. That gap is your opportunity. In this lesson you'll learn what a website is really made of, then build a page for a real business near you in about ten minutes, using Claude, a free chat assistant that also works on your phone. No coding background, no money spent.",
  core: "Every website is made of three layers: HTML for the structure, CSS for the look and JavaScript for the behaviour, kept on hosting so anyone can open it by its domain.",
  youNeed: [
    "A phone or a laptop with an internet connection (this lesson works on either)",
    "A free Claude account, on the web at claude.ai or in the Claude app for Android or iPhone",
    "The name of one real business near you: a salon, a food vendor, a tailor, a gravel supplier",
    "About 20 minutes",
  ],
  sections: [
    {
      heading: "Why websites are still the best first skill",
      blocks: [
        { t: "p", text: "Count the businesses on one busy street: salons, food vendors, tailors, pharmacies, building materials suppliers. Every one of them needs customers to **find them, trust them and contact them**. Many rely only on word of mouth and social media posts that disappear in a day." },
        { t: "p", text: "Businesses already pay people to build websites. You aren't creating a need, you're meeting one that's already there. That's why it's the best first skill: it's easy to explain, easy to show, and every business owner understands what you're offering." },
        {
          t: "scenario",
          title: "Bisi's problem",
          text: "Bisi Adeyemi runs **Stitches by Bisi**, a tailoring shop in Yaba, Lagos. She's the practice client you'll meet all through the course (her story is illustrative). Customers ask her the same questions on WhatsApp every day: where are you, what do you charge, can you make this style? Someone searches Google for “tailor in Yaba” and finds three other shops with websites, but not Bisi. One simple page with her services, her area and a WhatsApp button would answer those questions before anyone has to ask.",
        },
        {
          t: "sketch",
          sketch: {
            layout: "versus",
            left: { title: "No website", nodes: [{ draw: "chat", label: "same questions every day" }, { draw: "search", label: "not found on Google" }] },
            right: { title: "One good page", nodes: [{ draw: "page", label: "services and area in one place" }, { draw: "whatsapp", label: "one tap to start an order", hot: true }] },
          },
          caption: "Before and after one simple page: the same questions on repeat and customers who can't find her, versus one page that answers them and a button that starts the order.",
        },
        { t: "p", text: "So how will you build websites without being a programmer? With a tool that writes the code for you, while you decide what to build." },
        {
          t: "define",
          term: "AI",
          like: "a very well-read assistant who has studied millions of documents: you explain what you want in plain words and it drafts it in seconds. Like any assistant, it can be wrong, so you check its work.",
          meaning: "Artificial intelligence: computer programs that understand and write text, code and more from your instructions. Claude, ChatGPT and Gemini are AI chats. In this course the AI writes the code; you decide what to build and check the result.",
        },
      ],
    },
    {
      heading: "How a website actually works",
      blocks: [
        { t: "p", text: "You won't write code by hand, but you need to know what you're looking at, so you can ask for the right changes. Every website has the same three layers. Think of a house." },
        {
          t: "define",
          term: "HTML",
          like: "the walls, rooms and doors of a house: what is there and where it goes.",
          meaning: "The language a web page is written in. It says what's on the page and in what order: a heading, a paragraph, a photo, a button. A web page's file name ends in .html.",
        },
        {
          t: "define",
          term: "CSS",
          like: "the paint, tiles and curtains: how the house looks once the walls are up.",
          meaning: "The instructions that decide how a page looks: colours, fonts, sizes and spacing. The same HTML can look plain or beautiful depending on its CSS.",
        },
        {
          t: "define",
          term: "JavaScript",
          like: "the electricity and wiring: flip a switch and something happens, the fan turns or the gate opens.",
          meaning: "The language that makes a page do things when you tap or type: open a menu, check a form, slide through photos. Simple business pages need very little of it.",
        },
        {
          t: "sketch",
          sketch: { layout: "flow", nodes: [{ draw: "house", label: "HTML: the walls" }, { draw: "palette", label: "CSS: the paint" }, { draw: "bolt", label: "JavaScript: the electricity", hot: true }], arrows: ["then", "then"] },
          caption: "A web page is built like a house: HTML puts up the walls, CSS paints and furnishes them, and JavaScript wires the electricity so things happen when you tap.",
        },
        { t: "p", text: "Two more words, and you'll understand how a page gets from one person's phone to the whole world." },
        {
          t: "define",
          term: "Domain",
          like: "a shop's name on its signboard: the name people remember and ask for, like “Stitches by Bisi”.",
          meaning: "The name people type to reach a website, like stynark.com. You rent one by the year from a company that sells them. The course shows you how to go live free first, then connect a domain when a client is ready.",
        },
        {
          t: "define",
          term: "Hosting",
          like: "renting a shop on a busy street that never closes: customers can walk in at any hour and the goods are always on the shelves.",
          meaning: "A computer that's always on and connected to the internet, keeping a copy of your website and handing it to everyone who visits. Good hosting for a small business site can be free; the course uses Cloudflare's free hosting.",
        },
        {
          t: "explainer",
          explainer: "page-layers",
          title: "How a web page is made, from one file to a page anyone can open",
          steps: [
            "You ask an AI chat for Bisi's home page, and it writes the whole page into one file called `index.html`.",
            "**HTML** is the structure: a heading, a sentence, a photo and a link. On its own it looks plain, like a page from the 1990s.",
            "**CSS** is the look. The same parts get Bisi's colours, fonts, spacing and a proper button, and the structure doesn't change.",
            "To share it, a copy of the file goes to **hosting**: a computer that stays on day and night and hands the page to every visitor.",
            "Now anyone can open it by its name, on a phone or a laptop. Later, Bisi can give it her own **domain**, like stitchesbybisi.com.ng.",
          ],
        },
        {
          t: "check",
          q: "Bisi wants the button on her page to be orange instead of grey. Which layer changes?",
          options: ["HTML", "CSS", "JavaScript"],
          answer: 1,
          why: "Colour is part of the look, and the look is CSS. The button itself (the HTML) stays exactly where it is.",
        },
      ],
    },
    {
      heading: "Quick win: build a business page in 10 minutes",
      blocks: [
        { t: "p", text: "Time to build. Three words first, because you're about to use all three." },
        {
          t: "define",
          term: "Prompt",
          like: "a clear order to a tailor: the style, the fabric, the measurements and the date, so nothing is left to guessing.",
          meaning: "The message you type to an AI chat telling it what you want. A clear prompt says what to make, who it's for, the rules to follow and what to give back.",
        },
        {
          t: "define",
          term: "Browser",
          like: "a car's windscreen: you look through it to see the road, and it's the same road whichever car you drive.",
          meaning: "The app you open websites in: Chrome, Safari, Edge or Firefox. Every website is made to be opened in one, on a phone or a computer.",
        },
        {
          t: "define",
          term: "Call to action",
          also: ["CTA"],
          like: "a market seller calling “Fresh tomatoes, come and buy!”: one clear invitation to do the next thing.",
          meaning: "The button or link that tells a visitor exactly what to do next: “Order on WhatsApp”, “Book a fitting”. A good page has one main call to action (CTA), and it's easy to spot.",
        },
        { t: "p", text: "Below is a starter page with everything a first page needs: the business name, a heading, a sentence about it and a WhatsApp button. Copy the whole prompt, fill in the [brackets] and Claude will turn it into a page for your business." },
        {
          t: "prompt",
          title: "Your starter page (copy it all, then fill in the [brackets])",
          text: `Here is a starter web page. Rewrite it for this business:
- Business name: [name]
- What they sell, in one line: [e.g. Fresh jollof and small chops for parties]
- Area and city: [e.g. Surulere, Lagos]
- WhatsApp number in international format, digits only: [e.g. 2348031234567]

Keep it as one single HTML file with the CSS inside. Make it look clean and modern on a phone first, in colours that suit this business. Keep one big WhatsApp button that opens a chat with this message already typed: "Hello, I found you online and I'd like to ask about your [service]." Don't invent prices, reviews, awards or years in business: use [brackets] for anything the owner must fill in. Show me the page as a preview.

<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Business name</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 0; padding: 32px 20px; max-width: 560px; color: #151515; }
    h1 { font-size: 32px; line-height: 1.1; margin: 8px 0 12px; }
    .btn { display: inline-block; margin-top: 16px; background: #25D366; color: #111; padding: 14px 20px; border-radius: 12px; font-weight: 700; text-decoration: none; }
  </style>
</head>
<body>
  <p>Business name</p>
  <h1>What the business does, in one line</h1>
  <p>One or two sentences: who it's for and where to find it.</p>
  <a class="btn" href="https://wa.me/2348000000000?text=Hello%2C%20I%20found%20you%20online">Chat on WhatsApp</a>
</body>
</html>`,
        },
        {
          t: "try",
          title: "Build the page",
          minutes: 10,
          steps: [
            "Open Claude: go to claude.ai in your browser, or open the Claude app, and sign in with your free account.",
            "Copy the prompt above. Replace each [bracket] with your business's real name, what it sells and its area. Use the owner's WhatsApp number only with their permission; for practice, use your own.",
            "Send it. Claude writes the page and usually shows it as a preview beside the chat. On a phone, tap the preview card to open it.",
            "Look at it like a customer would: is the name clear, does the heading say what they sell, is the WhatsApp button easy to tap?",
            "Ask for one improvement in plain words, like “Add the opening hours under the heading” or “Use dark green and cream”. Watch the page change.",
          ],
        },
        {
          t: "tip",
          text: "**No preview?** In Claude's **Settings**, open **Capabilities** and turn on file creation (it may be called “Create and edit files”), then ask again. On a laptop you can also copy the code into Notepad (Windows) or TextEdit (Mac, switched to plain text), save it as `business.html` and double-click it to open it in your browser. The free plan has usage limits: if you reach one, come back a little later, or paste the same prompt into another free AI chat.",
        },
        {
          t: "warn",
          text: "Never invent reviews, prices or awards for a real business, even on a practice page. Leave [brackets] and let the owner fill in the real details. Honest pages are the only kind worth showing.",
        },
        {
          t: "sketch",
          sketch: { layout: "flow", nodes: [{ draw: "chat", label: "you describe it" }, { draw: "code", label: "Claude writes the page" }, { draw: "phone", label: "you check it on a phone", hot: true }], arrows: ["send", "preview"], loop: "ask for a change" },
          caption: "The build loop you'll use all through the course: describe what you want in plain words, Claude writes the page, you check it like a customer and ask for changes.",
        },
        {
          t: "win",
          title: "You just built a business page",
          proved: "You turned one plain starter into a page for a real business, with its own name, its own words and a button that starts a WhatsApp chat, in minutes and without writing a line of code.",
          cue: "Take a screenshot: it's the start of your mission below.",
        },
      ],
    },
    {
      heading: "What separates a hobbyist from a paid web designer",
      blocks: [
        { t: "p", text: "Anyone can make a page. Businesses pay for pages that **bring them customers**. The difference is four things, and the course teaches each one step by step:" },
        {
          t: "table",
          columns: ["A hobby page", "A page a business pays for"],
          rows: [
            ["Looks fine on the maker's laptop", "Built for phones first and checked on a cheap phone and a slow network"],
            ["Nobody can find it", "Shows up when people search Google for what the business sells"],
            ["Lots of buttons, no clear next step", "One clear call to action, like your WhatsApp button"],
            ["Made once and forgotten", "Real details the owner has checked, kept up to date"],
          ],
        },
        { t: "p", text: "What you made today is one page in a chat window. A business needs the full version: several pages, a contact form whose messages really arrive, live on the internet at its own name, fast on any phone and found on Google. That's exactly what the tracks build next." },
      ],
    },
  ],
  task: {
    title: "Build a page for a real business near you",
    steps: [
      "Pick one real business near you (or Bisi's shop, if you'd rather practise first).",
      "Build its page with the starter prompt, using the real name, what it sells and its area.",
      "Ask Claude for at least one improvement of your own: opening hours, three services, or colours that suit the business.",
      "Take a screenshot of the finished page.",
      "Optional, when you feel ready: show it to the owner or a friend and ask one question, “Would this help your customers find and contact you?” Write down what they say.",
    ],
    done: ["My page shows a real business name and what it sells in one line", "It has one WhatsApp button that opens a chat", "I asked Claude for at least one change and saw the page update", "I took a screenshot of the finished page"],
  },
  recap: [
    "Businesses already pay for websites, so building them is a skill people need right now, and every business owner understands it.",
    "**HTML** is the structure (the walls), **CSS** is the look (the paint) and **JavaScript** is the behaviour (the electricity).",
    "A **domain** is the name people type to find a website; **hosting** is the always-on computer that keeps it and hands it to every visitor.",
    "A clear **prompt** says what to make, for whom and the rules; then you check the result like a customer and ask for changes in plain words.",
    "Every business page needs one clear **call to action**, like a WhatsApp button that opens a chat with the message already typed.",
    "Paid work is fast on any phone, easy to find on Google, honest (no invented reviews or prices) and has one clear next step.",
  ],
  resources: [
    { label: "What are artifacts? (Claude Help Center)", url: "https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them", note: "How Claude shows a page it made, on the web and in the phone apps, and the setting that turns it on." },
    { label: "MDN: Learn web development", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development", note: "The most trusted free guide to HTML, CSS and JavaScript, for when you want to go deeper." },
    { label: "WhatsApp: click to chat", url: "https://faq.whatsapp.com/5913398998672934", note: "How wa.me links work, including a message that's already typed." },
  ],
  quiz: [
    { q: "In the house picture of a web page, which part is CSS?", options: ["The paint and curtains: how it looks", "The walls: what's on the page", "The electricity: what happens when you tap", "The name people type to find it"], answer: 0, why: "CSS decides colours, fonts and spacing: the look. HTML is the walls, JavaScript the electricity.", from: 1, aim: "core" },
    { q: "What does hosting do for a website?", options: ["Keeps it on an always-on computer and hands it to every visitor", "Chooses the colours of the page", "Writes the page for you", "Decides what the business sells"], answer: 0, why: "Hosting is the always-on computer that keeps your site and serves it to everyone who visits.", from: 2, aim: "build-business-site" },
    { q: "Which is the best main call to action for a tailor's page?", options: ["“Chat with us on WhatsApp to book a fitting”", "“Click here”", "Five buttons: Facebook, Instagram, TikTok, email and phone", "“Welcome to our website”"], answer: 0, why: "One clear button that says exactly what happens next. Five buttons split attention; “Click here” says nothing.", from: 4, aim: "client-work" },
    { q: "Claude's page includes “Best tailor in Lagos, 500 happy customers”, but the owner never said that. What do you do?", options: ["Remove it, or replace it with [brackets] for the owner to fill in with real reviews", "Keep it: it makes the business look popular", "Change it to 1,000 customers", "Ask Claude to add more reviews like it"], answer: 0, why: "Invented claims break trust and can get a business into trouble. Only real, checked details go on the page.", from: 5, aim: "client-work" },
    { q: "What's the right way to improve a page Claude made?", options: ["Check it like a customer would, then ask for one change at a time in plain words", "Accept the first version without looking", "Learn to write all the code yourself first", "Start again from scratch every time"], answer: 0, why: "You're the director: check the result like a customer, then ask for clear changes. That's the build loop of the whole course.", from: 3, aim: "core" },
  ],
  celebrate: {
    title: "Free lesson 1 complete: your first business page",
    proved: "You know what every website is made of, and you turned a plain starter into a page for a real business with a button that starts a WhatsApp chat.",
    badge: "First page maker",
    badgeDesc: "Built a business page in a free lesson",
  },
};

export default lesson;
