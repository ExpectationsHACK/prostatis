import { fastTrack, mainTrack, type Module, type Track } from "./curriculum";

/**
 * The free course: three short lessons anyone can take after creating an account and joining the
 * WhatsApp community. Each gives one real win in about 20 minutes, shows how much further the
 * paid tracks go, and ends on a bridge to a named locked lesson. In order they build belief
 * ("I can do this"), ambition ("this is powerful") and urgency ("this pays, and I need the full
 * system"). Every track lesson stays paid. The lessons live in src/content/lessons/free-*.ts.
 */
export type FreeModule = Module & {
  /** The dashboard's one-line promise: what this lesson gives you. */
  promise: string;
  /** Where it leads: a named lesson in a paid track, in words that say what that lesson really builds. */
  bridge: { track: Track["id"]; lesson: string; text: string };
};

export { FREE_COUNT, FREE_SLUG, FREE_START, START_PATH } from "./free-start";

export const freeCourse: { name: string; modules: FreeModule[] } = {
  name: "Free lessons",
  modules: [
    {
      day: 1,
      lesson: "free-first-website",
      week: 1,
      pillar: "web_dev",
      title: "Introduction to web development",
      summary: "What every website is made of, then a page for a real business with a WhatsApp button, built with a free AI chat.",
      promise: "How every website works, and a page for a real business, built on your phone in 10 minutes.",
      outcomes: ["How websites work", "A real business page", "A working WhatsApp button"],
      thumb: { product: "restaurant" },
      bridge: {
        track: "fast_track",
        lesson: "build-business-site",
        text: "What you built is one page in a chat window. In this lesson you build five pages for a real business (home, services, about, gallery and contact) with WhatsApp buttons that open a chat with the message ready and a contact form whose messages really arrive, then put it live on the internet for free.",
      },
    },
    {
      day: 2,
      lesson: "free-ai-agents",
      week: 1,
      pillar: "agents",
      title: "Introduction to AI agents & automation",
      summary: "Chatbot, automation or agent, where businesses lose money, and your first business assistant, tested with three customers.",
      promise: "Build an AI assistant that answers customers, takes bookings and knows when to call the owner.",
      outcomes: ["Chatbot vs automation vs agent", "Where businesses lose money", "Your first business assistant"],
      thumb: { product: "wabot" },
      bridge: {
        track: "main_track",
        lesson: "whatsapp-bots-cs-agents",
        text: "Your assistant lives in a chat only you can see. In this Main Track lesson you set up a business's WhatsApp properly, design the bot conversation and put a free chat assistant on its website that answers from the owner's facts and hands over to them. Lesson 18 connects website, automations and assistant into one system, and Lesson 24 packages it into offers you can sell.",
      },
    },
    {
      day: 3,
      lesson: "free-make-money",
      week: 1,
      pillar: "lead_gen",
      title: "How to make money from these skills",
      summary: "The four ways people earn, an honest path to a first client, and your first 10 businesses to approach.",
      promise: "The honest version: four ways to earn, a realistic path and 10 real businesses to approach.",
      outcomes: ["Four ways to earn", "A realistic first-client path", "Your first 10 businesses"],
      thumb: { product: "leadgen" },
      bridge: {
        track: "fast_track",
        lesson: "package-for-client",
        text: "You have the overview and a list of 10 businesses. The full track gives you the rest of the system, so you're not working it out alone: the complete build process, a portfolio with honest case studies, how to price and package your work, a written quote, the pitch messages and how to deliver and get paid in full.",
      },
    },
  ],
};

export const FREE_TOTAL = freeCourse.modules.length;

export const freeModule = (day: number) => freeCourse.modules.find((m) => m.day === day);

/** A bridge's target lesson in its paid track, with its lesson number there. */
export function bridgeTarget(b: FreeModule["bridge"]) {
  const track = b.track === "main_track" ? mainTrack : fastTrack;
  const mod = track.modules.find((m) => m.lesson === b.lesson);
  return mod ? { track, mod } : null;
}
