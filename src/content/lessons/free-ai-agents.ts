import type { Lesson } from "../types";

// Free lesson 2 of 3 (src/lib/free-course.ts). Builds ambition: "this is powerful." Works on a phone.
const lesson: Lesson = {
  id: "free-ai-agents",
  title: "Introduction to AI agents and automation",
  minutes: 20,
  outcome: "Your first AI assistant for a business: written instructions that make Claude answer customers from real facts, take a booking properly and pass hard questions to the owner, tested with three customer messages.",
  intro:
    "A customer messages a business at 9pm asking for a price. Nobody replies until morning, and by then they've bought somewhere else. Moments like that cost small businesses sales every week, and fixing them is one of the most useful things you can learn. In this lesson you'll learn the three kinds of helpers businesses now use, see exactly where businesses lose money, and build and test your first assistant for a business in about ten minutes.",
  core: "A chatbot answers, an automation does a fixed job when something happens, and an AI agent decides what to do; businesses pay when these work where their customers already are.",
  youNeed: [
    "Your free Claude account from Free lesson 1",
    "A phone or a laptop",
    "The business you used in Free lesson 1, or Bisi's tailoring shop",
    "About 20 minutes",
  ],
  sections: [
    {
      heading: "Three kinds of helpers",
      blocks: [
        { t: "p", text: "People use these three words as if they mean the same thing. They don't, and knowing the difference is how you explain your work to a business owner in one minute." },
        {
          t: "define",
          term: "Chatbot",
          like: "the menu board outside a restaurant: it answers “what do you sell and how much?” the same way every time, but it can't take your order.",
          meaning: "A program that answers questions in a chat. Simple ones follow a fixed script of buttons and replies. It tells, but it can't do anything else.",
        },
        {
          t: "define",
          term: "Automation",
          like: "a standing order at the bank: on the 1st of every month the money moves by itself, and nobody has to remember.",
          meaning: "A fixed job that runs by itself when something happens: when a payment arrives, send the receipt. It does the same steps every time and makes no decisions.",
        },
        {
          t: "define",
          term: "Trigger",
          like: "pressing a doorbell: that one press is what makes someone come to the door.",
          meaning: "The event that starts an automation: a form is sent, a payment arrives, a new message comes in.",
        },
        {
          t: "define",
          term: "AI agent",
          like: "a good shop assistant: listens to what you want, checks the store room, confirms you've paid and tells the kitchen, without running to the owner every time.",
          meaning: "An AI that's given a job, the facts it may use and some actions it can take, then decides which steps to take to get the job done. A good one hands over to a person when it isn't sure.",
        },
        {
          t: "table",
          columns: ["Helper", "At a restaurant in Surulere"],
          rows: [
            ["Chatbot", "Tells you the menu and opening hours when you ask"],
            ["Automation", "When you pay, sends your receipt, the same way every time"],
            ["AI agent", "Takes your order, checks what's available, confirms you've paid and tells the kitchen"],
          ],
        },
        {
          t: "sketch",
          sketch: { layout: "flow", nodes: [{ draw: "chat", label: "chatbot: answers" }, { draw: "gear", label: "automation: one fixed job" }, { draw: "robot", label: "AI agent: decides and acts", hot: true }] },
          caption: "Three helpers, from simplest to smartest: a chatbot answers, an automation repeats one job when it's triggered, and an AI agent decides what to do next.",
        },
        {
          t: "check",
          q: "When a customer pays, a receipt goes out by itself, the same way every time. What is that?",
          options: ["A chatbot", "An automation", "An AI agent"],
          answer: 1,
          why: "It's one fixed job started by an event (the payment), with no decisions to make. That's an automation.",
        },
      ],
    },
    {
      heading: "Where businesses lose money",
      blocks: [
        { t: "p", text: "Here's where small businesses lose customers every week. None of it needs a bigger shop or more staff. It needs quicker, more reliable replies." },
        {
          t: "list",
          items: [
            "**Slow replies.** The customer who messaged at night has bought elsewhere by morning.",
            "**Forgotten follow up.** Someone asked for a price, said “I'll get back to you”, and nobody ever checked in.",
            "**Booking chaos.** Appointments in a notebook, two customers on the same slot, people who forget to come.",
            "**The same questions all day.** Prices, location, opening hours, delivery, answered one by one, by hand.",
          ],
        },
        { t: "p", text: "In Lagos, as in many cities, a lot of small businesses run on WhatsApp: it's where customers already ask, order and pay. That makes fast, reliable WhatsApp help one of the most useful things you can offer them." },
        {
          t: "scenario",
          title: "A night at Stitches by Bisi",
          text: "It's 9:40pm. Three people message Bisi: one wants the price of a skirt and blouse, one asks if she can copy a style from a photo, one wants a fitting on Saturday. Bisi is asleep. By morning, one has gone to another tailor. An assistant that replied in seconds with her real prices, took the Saturday customer's name, date and phone number, and passed the style question to Bisi with a short summary would have kept all three. (Bisi is the course's practice client; her story is illustrative.)",
        },
        {
          t: "explainer",
          explainer: "agent-loop",
          title: "How a good AI agent answers, and when it passes the chat to a person",
          steps: [
            "A customer asks Bisi's **AI agent** in the chat how much a skirt and blouse set costs.",
            "The agent looks for the answer in the facts Bisi wrote down for it: her prices, opening hours and delivery.",
            "It answers from what it found, in Bisi's friendly tone, and offers the next step: booking a fitting.",
            "Then a question the facts don't cover: can she copy a style from a photo? A good agent doesn't guess.",
            "It passes the chat to Bisi with a short summary, so the customer gets a real answer from her, never a made-up one.",
          ],
        },
        {
          t: "define",
          term: "Hallucination",
          like: "someone giving confident directions to a place they've never been, because they don't want to say “I don't know”.",
          meaning: "When an AI states something false as if it were true, like a price the business never set. The fix: give it the real facts, and tell it exactly what to do when the answer isn't there.",
        },
      ],
    },
    {
      heading: "Quick win: build your first business assistant",
      blocks: [
        {
          t: "define",
          term: "System prompt",
          like: "the briefing a new shop assistant gets on day one: who we are, what we sell, how we talk to customers and when to call the owner.",
          meaning: "The standing instructions an AI assistant follows in every reply: its job, the only facts it may use, its tone and its rules. You write it once; customers never see it.",
        },
        { t: "p", text: "The simplest way to test a system prompt is to paste it as your first message and ask Claude to stay in that role. Then you play the customers." },
        {
          t: "prompt",
          title: "Your assistant's instructions (fill in the [brackets])",
          text: `For the rest of this chat, act as the customer assistant for [Business name] in [area, city]. I'll write as customers. Stay in this role until I write STOP.

Your job: answer customers' questions about [what the business sells] and help them book.

Facts you may use (only these):
- Services and prices: [e.g. Skirt and blouse from ₦25,000, depending on the style]
- Opening hours: [days and times]
- Location: [address or area]
- Delivery: [where and how long]

How to talk: friendly and brief, like a helpful person at the counter. Two or three short sentences at most.

Rules:
- If someone wants to book, ask for their name, the date they want and their phone number, then repeat them back to confirm.
- If the answer isn't in the facts above, don't guess. Say: "Good question! I'll pass this to [owner's first name], who'll get back to you shortly."
- Never invent prices, discounts, delivery times or promises.`,
        },
        {
          t: "try",
          title: "Test your assistant with three customers",
          minutes: 10,
          steps: [
            "Open a new chat in Claude. Copy the instructions above and fill in the [brackets] with your business's details. Don't know them yet? Use Bisi's: skirt and blouse from ₦25,000, Monday to Saturday 8am to 7pm, Yaba, delivery within Lagos in 3 to 5 days.",
            "Send it, then write as three different customers, one message at a time.",
            "Customer 1, an easy question: “How much is a skirt and blouse?” It should answer from your facts and nothing else.",
            "Customer 2, a booking: “I want a fitting on Saturday.” It should ask for a name, the date and a phone number, then confirm them.",
            "Customer 3, something not in the facts: “Can you make a wedding gown in 3 days?” It should pass you to the owner, not invent an answer.",
            "If any reply is wrong, add a rule to the instructions (for example “Only quote the prices listed”), start a new chat and test again.",
          ],
        },
        {
          t: "sketch",
          sketch: {
            layout: "stack",
            frame: "phone",
            rows: ["Customer: How much is a skirt and blouse?", "Assistant: From ₦25,000, depending on the style. Want to book a fitting?", "Customer: Can you make a gown in 3 days?", "Assistant: Good question! I'll pass this to Bisi."],
            hot: 3,
          },
          caption: "A good test chat: an easy price question answered from the facts, then a hard one passed to the owner instead of guessed.",
        },
        {
          t: "warn",
          text: "Testing in your own chat is safe. Never put an assistant in front of a business's real customers until the owner has checked every fact and reply, and agreed to it.",
        },
        {
          t: "win",
          title: "You built the core of what businesses pay for",
          proved: "You wrote instructions that make an AI assistant answer from real facts, take a booking properly and pass hard questions to the owner: the same three things a business needs before it trusts a bot with its customers.",
          cue: "Save your instructions in your notes: your mission uses them.",
        },
      ],
    },
    {
      heading: "What's still missing",
      blocks: [
        { t: "p", text: "Your assistant works, but it lives in a chat window only you can see. To be worth paying for, it has to work where customers already are, and with the rest of the business:" },
        {
          t: "list",
          items: [
            "**On WhatsApp or the website**, where customers actually message.",
            "**Connected to a calendar**, so a booking lands in a real diary, not just a chat.",
            "**Connected to a customer list**, so every enquiry is saved once and nobody is forgotten.",
            "**With follow up that runs by itself**, like a reminder the day before a fitting.",
          ],
        },
        { t: "p", text: "That's what businesses pay for: not a clever chat, but a system that answers, books and remembers. The Main Track builds it step by step, on free plans first." },
        {
          t: "check",
          q: "The assistant is asked “Can you deliver to Abuja tomorrow?”, and Abuja isn't in its facts. What should it do?",
          options: ["Say yes, to keep the customer happy", "Pass the question to the owner instead of guessing", "Ignore the message"],
          answer: 1,
          why: "Anything not in the facts goes to the owner. A wrong promise costs far more than a short wait for a real answer.",
        },
      ],
    },
  ],
  task: {
    title: "Build and test an assistant for a real business",
    steps: [
      "Write the instructions for the business from Free lesson 1 (or Bisi's shop), with its real services, prices, hours and location. Put anything you're not sure of in [brackets] to ask the owner.",
      "Test it with the three customers from this lesson: a price question, a booking and something it doesn't know.",
      "Add one question real customers of this business often ask, and test that too.",
      "Fix any wrong reply by adding a rule, then test again until all four replies are right.",
      "Save the final instructions in your notes.",
    ],
    done: ["My assistant quotes prices only from the facts I gave it", "It asks for a name, date and phone number for a booking and repeats them back", "It passes questions it can't answer to the owner instead of guessing", "I saved the final instructions"],
  },
  recap: [
    "A **chatbot** answers questions, an **automation** does one fixed job when a **trigger** happens, and an **AI agent** decides what to do and takes actions.",
    "Businesses lose sales through slow replies, forgotten follow up, messy bookings and the same questions answered all day, and much of it happens on WhatsApp.",
    "A **system prompt** is the assistant's standing briefing: its job, the only facts it may use, its tone and its rules.",
    "A good assistant never guesses: anything not in its facts goes to the owner, which prevents a **hallucination** (a confident made-up answer).",
    "Test every assistant with real-style messages (an easy question, a booking and one it can't answer) before any real customer sees it.",
    "To earn money, an assistant must work on WhatsApp or the website and connect to a calendar, a customer list and follow up that runs by itself.",
  ],
  resources: [
    { label: "Building effective agents (Anthropic)", url: "https://www.anthropic.com/engineering/building-effective-agents", note: "How the makers of Claude think about agents versus fixed steps. Technical in places: the first half is the useful part for now." },
    { label: "Prompting guide (Claude docs)", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview", note: "Official tips for writing clear instructions." },
    { label: "WhatsApp Business app", url: "https://business.whatsapp.com/products/business-app", note: "The free app many small businesses start with: greetings, away messages and quick replies." },
  ],
  quiz: [
    { q: "Which helper decides what to do next and takes actions, like taking an order and telling the kitchen?", options: ["An AI agent", "A chatbot", "A printed menu", "A receipt that sends itself"], answer: 0, why: "A chatbot only answers; an AI agent decides on the steps and acts on them.", from: 0, aim: "core" },
    { q: "What belongs in an assistant's system prompt?", options: ["Its job, the only facts it may use, its tone and its rules", "The customers' bank details", "A list of other shops' prices", "The owner's passwords"], answer: 0, why: "The system prompt is the standing briefing: job, facts, tone and rules. Nothing private or unchecked.", from: 2, aim: "agents-personas-kb" },
    { q: "A customer asks something that isn't in the assistant's facts. What should it do?", options: ["Pass it to the owner instead of guessing", "Make up the most likely answer", "Stop replying", "Say the business is closed"], answer: 0, why: "Guessing is how assistants state false things with confidence. Passing it on keeps the business's word good.", from: 3, aim: "core" },
    { q: "Which test shows an assistant is ready to show a business owner?", options: ["An easy question, a booking and one it can't answer, all handled correctly", "One easy question answered nicely", "Asking it to write a poem about the shop", "Asking the same easy question ten times"], answer: 0, why: "Real customers ask easy questions, book, and ask things it doesn't know. Test all three before anyone relies on it.", from: 4, aim: "client-work" },
    { q: "Why do businesses pay for more than a clever chat window?", options: ["The value comes from working on WhatsApp or the website, connected to a calendar, a customer list and follow up", "Chat windows are against the law", "Customers prefer to wait until morning", "Chat windows can't show prices"], answer: 0, why: "A chat only you can see helps no one. Working where customers are, and remembering bookings and enquiries, is the product.", from: 5, aim: "whatsapp-bots-cs-agents" },
  ],
  celebrate: {
    title: "Free lesson 2 complete: your first business assistant",
    proved: "You can tell a chatbot from an automation and an AI agent, and you built an assistant that answers from real facts, books properly and passes hard questions to the owner.",
    badge: "Assistant builder",
    badgeDesc: "Built and tested a business assistant",
  },
};

export default lesson;
