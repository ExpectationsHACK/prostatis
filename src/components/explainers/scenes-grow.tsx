import type { CSSProperties, ReactNode } from "react";
import { A, Arrow, At, Bot, Browser, C, Card, d, Doc, Envelope, f, No, o, Ok, Packet, Person, Phone, Pill, r, Ring, Scene, T, trip, u } from "./kit";

/* ---------- 8. How Google finds a page: crawl, read, index, search, rank ---------- */
export function CrawlIndexRank() {
  const id = "xci";
  const page = (x: number, y: number, name: string) => (
    <g>
      <rect x={x + 3} y={y + 3} width={68} height={46} rx={7} fill={C.ink} />
      <rect x={x} y={y} width={68} height={46} rx={7} fill={C.card} stroke={C.ink} strokeWidth={2} />
      <rect x={x} y={y} width={68} height={12} rx={6} fill={C.brandWash} />
      <T x={x + 6} y={y + 25} size={9} plain weight={700}>{name}</T>
      <rect x={x + 6} y={y + 34} width={44} height={5} rx={2.5} fill={C.wash} />
    </g>
  );
  const words = ["tailor", "Yaba", "aso-ebi"];
  return (
    <Scene id={id} label="Google's robot follows the links between Bisi's pages, reads them, files them in its index, and ranks them when someone searches.">
      {/* Bisi's site: pages joined by links */}
      <A cls={f(0, "")}>
        <path d="M54 76 L38 118 M74 76 L110 118 M44 168 L66 208 M118 168 L96 208" stroke={C.ink} strokeWidth={2} strokeDasharray="4 5" className={r("flow", 0)} />
      </A>
      {page(30, 28, "Home")}
      {page(4, 122, "Services")}
      {page(84, 122, "About")}
      {page(44, 212, "Contact")}
      <T x={78} y={290} size={10.5} plain weight={600} fill={C.muted} anchor="middle">Bisi&apos;s website</T>

      {/* The crawler hopping along the links */}
      <At x={92} y={30}>
        <A cls={o(0)}>
          <g className={r("travel", 0)} style={trip(-56, 104, 2.4)}>
            <Bot x={0} y={0} s={0.55} />
          </g>
        </A>
      </At>
      <At x={130} y={128}>
        <A cls={o(1)}>
          <Bot x={0} y={0} s={0.55} />
        </A>
      </At>
      <At x={84} y={126}>
        <A cls={o(1)}>
          <g className={r("scan", 1)} style={{ "--dy": "36px", "--t": "1.1s" } as CSSProperties}>
            <rect x={0} y={0} width={68} height={4} fill={C.brand} opacity={0.75} />
          </g>
        </A>
      </At>
      {words.map((w, i) => (
        <A key={w} cls={f(1, "l")} style={{ transitionDelay: `${0.5 + i * 0.4}s` }}>
          <Pill x={168} y={112 + i * 30} text={w} size={10} fill={C.blueWash} color={C.blue} stroke={C.blue} />
        </A>
      ))}

      {/* The index: a catalogue sorted by what pages are about */}
      <A cls={f(2, "up")}>
        <Card x={176} y={196} w={118} h={104} r={10} fill={C.sunk}>
          <T x={235} y={212} size={11} anchor="middle">Google&apos;s index</T>
          {words.map((w, i) => (
            <g key={w}>
              <rect x={186} y={224 + i * 24} width={98} height={18} rx={4} fill={C.card} stroke={C.ink} strokeWidth={1.6} />
              <rect x={226} y={231 + i * 24} width={18} height={4} rx={2} fill={C.ink} />
              <T x={192} y={233.5 + i * 24} size={8.5} weight={500} fill={C.muted}>{w}</T>
            </g>
          ))}
        </Card>
      </A>
      <At x={210} y={150}>
        <A cls={o(2)}>
          <g className={r("travel", 2)} style={trip(10, 64, 1.5)}>
            <Doc x={-12} y={-15} w={24} h={30} />
          </g>
        </A>
      </At>

      {/* Someone searches; Google answers from its index */}
      <Browser x={310} y={14} w={158} h={292} url="google.com">
        <A cls={f(3, "down")}>
          <rect x={320} y={50} width={138} height={24} rx={12} fill={C.card} stroke={C.ink} strokeWidth={1.8} />
          <T x={332} y={62.5} size={10} plain weight={600}>tailor in Yaba</T>
          <rect x={426} y={56} width={1.5} height={13} fill={C.ink} className={r("blink", 3)} />
        </A>
        <Arrow id={id} d="M298 240 C316 240 318 150 318 120" cls={d(3)} />
        <A cls={f(3, "up")}>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={320} y={88 + i * 50} width={138} height={40} rx={6} fill={C.sunk} />
              <rect x={326} y={96 + i * 50} width={90 - i * 8} height={6} rx={3} fill={C.blue} opacity={0.45} />
              <rect x={326} y={108 + i * 50} width={110} height={5} rx={2.5} fill={C.faint} />
            </g>
          ))}
        </A>
        {/* Bisi's result: fourth, then climbing to second */}
        <A cls={`${f(3, "")} ${u(4)}`}>
          <rect x={320} y={238} width={138} height={40} rx={6} fill={C.brandWash} stroke={C.brandText} strokeWidth={1.8} />
          <T x={326} y={250} size={9} plain weight={800} fill={C.brandText}>Stitches by Bisi</T>
          <T x={326} y={265} size={8} plain weight={500} fill={C.muted}>Tailor in Yaba, Lagos</T>
        </A>
        <A cls={f(4, "up")}>
          <rect x={320} y={138} width={138} height={40} rx={6} fill={C.brandWash} stroke={C.brandText} strokeWidth={1.8} />
          <T x={326} y={150} size={9} plain weight={800} fill={C.brandText}>Stitches by Bisi</T>
          <T x={326} y={165} size={8} plain weight={500} fill={C.muted}>Tailor in Yaba, Lagos</T>
          <T x={452} y={158} size={14} fill={C.green} anchor="end">↑</T>
        </A>
      </Browser>
      <A cls={f(4, "pop")}>
        {["clear words", "fast", "real details"].map((x, i) => (
          <Pill key={x} x={168} y={112 + i * 30} text={x} size={10} fill={C.greenWash} color={C.green} stroke={C.green} />
        ))}
      </A>
    </Scene>
  );
}

/* ---------- 9. An automation: trigger, modules, operations ---------- */
export function AutomationFlow() {
  const id = "xaf";
  const mod = (x: number, label: string, sub: string, fill: string, icon: ReactNode) => (
    <g>
      <circle cx={x + 3} cy={135} r={30} fill={C.ink} />
      <circle cx={x} cy={132} r={30} fill={fill} stroke={C.ink} strokeWidth={2.6} />
      {icon}
      <T x={x} y={180} size={11} anchor="middle">{label}</T>
      <T x={x} y={195} size={9.5} weight={500} fill={C.muted} anchor="middle">{sub}</T>
    </g>
  );
  return (
    <Scene id={id} label="A website enquiry triggers the automation; one module adds a row to a Google Sheet, the next emails Bisi, and each module that runs counts as an operation.">
      {/* The enquiry */}
      <A cls={f(0, "down")}>
        <Card x={14} y={16} w={150} h={56} r={10}>
          <T x={24} y={34} size={10} plain weight={800}>New enquiry</T>
          <T x={24} y={52} size={9.5} plain weight={500} fill={C.muted}>Ada · aso-ebi for June</T>
        </Card>
      </A>
      <Arrow id={id} d="M70 76 V96" cls={d(0)} />

      {/* The scenario: three modules joined in order */}
      <path d="M100 132 H200 M260 132 H362" stroke={C.ink} strokeWidth={2.4} strokeDasharray="3 7" strokeLinecap="round" />
      {mod(70, "Website form", "trigger", C.blueWash, <path d="M58 122 h24 M58 132 h24 M58 142 h14" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />)}
      {mod(230, "Google Sheets", "add a row", C.greenWash, <g>{[0, 1, 2].map((i) => <path key={i} d={`M216 ${122 + i * 10} h28`} stroke={C.green} strokeWidth={2.4} />)}<path d="M226 118 v28" stroke={C.green} strokeWidth={2.4} /></g>)}
      {mod(392, "Gmail", "email Bisi", C.redWash, <Envelope x={378} y={123} w={28} />)}
      <Ring x={70} y={132} rr={34} cls={o(0)} />
      <At x={70} y={132}>
        <A cls={o(0)}>
          <g className={r("pulse", 0)}>
            <circle r={30} fill="none" stroke={C.blue} strokeWidth={3} />
          </g>
        </A>
      </At>

      {/* Data moving along */}
      <At x={110} y={132}>
        <A cls={o(1)}>
          <g className={r("travel", 1)} style={trip(80, 0, 1.4)}>
            <circle r={8} fill={C.brand} stroke={C.ink} strokeWidth={2} />
          </g>
        </A>
      </At>
      <At x={272} y={132}>
        <A cls={o(2)}>
          <g className={r("travel", 2)} style={trip(80, 0, 1.4)}>
            <circle r={8} fill={C.brand} stroke={C.ink} strokeWidth={2} />
          </g>
        </A>
      </At>

      {/* Results: the new row, the email */}
      <A cls={f(1, "up")}>
        <Card x={168} y={214} w={124} h={84} r={8}>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <path d={`M168 ${234 + i * 16} h124`} stroke={C.line} strokeWidth={1.4} />
            </g>
          ))}
          <path d="M210 214 v84 M252 214 v84" stroke={C.line} strokeWidth={1.4} />
          <A cls={f(1, "l")} style={{ transitionDelay: "0.6s" }}>
            <rect x={169.5} y={267} width={121} height={14} fill={C.greenWash} />
            <T x={174} y={274.5} size={8.5} weight={600}>Ada</T>
            <T x={214} y={274.5} size={8.5} weight={500}>aso-ebi</T>
            <T x={256} y={274.5} size={8.5} weight={500}>June</T>
          </A>
        </Card>
      </A>
      <A cls={f(2, "up")}>
        <Person x={392} y={238} name="Bisi" />
        <Pill x={392} y={300} text="email: new enquiry" anchor="middle" size={9.5} fill={C.brandWash} color={C.brandText} stroke={C.brandText} />
      </A>

      {/* Operations */}
      <A cls={f(3, "down")}>
        {[70, 230, 392].map((x, i) => (
          <Pill key={x} x={x} y={84} text={`op ${i + 1}`} anchor="middle" size={10} fill={C.yellowWash} />
        ))}
        <Card x={192} y={18} w={168} h={42} r={10} fill={C.yellowWash}>
          <T x={276} y={33} size={10} anchor="middle">this enquiry used</T>
          <T x={276} y={48} size={11} anchor="middle" fill={C.brandText}>3 operations</T>
        </Card>
      </A>

      {/* Day or night, every time */}
      <A cls={f(4, "pop")}>
        <Card x={14} y={214} w={130} h={64} r={10}>
          <circle cx={36} cy={246} r={11} fill={C.yellow} stroke={C.ink} strokeWidth={2} />
          <path d="M66 236 a11 11 0 1 0 10 16 a9 9 0 0 1 -10 -16 z" fill={C.purpleWash} stroke={C.ink} strokeWidth={2} />
          <T x={88} y={240} size={9.5} plain weight={700}>day or</T>
          <T x={88} y={254} size={9.5} plain weight={700}>night</T>
        </Card>
        {[0, 1, 2].map((i) => (
          <At key={i} x={110} y={132}>
            <g className={r("travel", 4)} style={trip(280, 0, 2.4, i * 0.8)}>
              <circle r={6} fill={C.brand} stroke={C.ink} strokeWidth={1.8} />
            </g>
          </At>
        ))}
        <Ok x={450} y={100} rr={11} />
      </A>
    </Scene>
  );
}

/* ---------- 10. An AI agent: knowledge base, answer, and a hand-off when it doesn't know ---------- */
export function AgentLoop() {
  const id = "xag";
  const bubble = (x: number, y: number, w: number, lines: string[], mine: boolean) => (
    <g>
      <rect x={x} y={y} width={w} height={14 + lines.length * 13} rx={9} fill={mine ? C.card : C.brandWash} stroke={C.ink} strokeWidth={1.6} />
      {lines.map((l, i) => (
        <T key={i} x={x + 8} y={y + 13 + i * 13} size={8.8} plain weight={mine ? 600 : 500}>{l}</T>
      ))}
    </g>
  );
  const kb: [string, string][] = [
    ["Prices", "skirt & blouse from ₦25,000"],
    ["Hours", "Mon–Sat 8am–7pm"],
    ["Delivery", "Lagos, 3–5 days"],
  ];
  return (
    <Scene id={id} label="A customer asks the AI agent a question; it finds the answer in the knowledge base and replies; when the answer isn't there it hands the chat to Bisi.">
      {/* The chat */}
      <Phone x={12} y={12} w={160} h={296}>
        <rect x={17} y={22} width={150} height={20} fill={C.brandWash} />
        <T x={26} y={32.5} size={9} plain weight={800}>Stitches by Bisi · chat</T>
        <A cls={f(0, "l")}>{bubble(24, 52, 132, ["How much is a skirt", "and blouse set?"], true)}</A>
        <A cls={f(2, "r")}>{bubble(28, 102, 136, ["From ₦25,000, depending", "on the fabric. Want to", "book a fitting?"], false)}</A>
        <A cls={f(3, "l")}>{bubble(24, 166, 132, ["Can you copy a style", "from a photo?"], true)}</A>
        <A cls={f(4, "r")}>{bubble(28, 216, 136, ["Good question! I'll pass", "you to Bisi, she'll reply", "here shortly."], false)}</A>
      </Phone>

      {/* The agent */}
      <A cls={f(0, "pop")}>
        <Bot x={236} y={128} s={1.1} />
        <T x={236} y={178} size={11} anchor="middle">AI agent</T>
      </A>
      <Arrow id={id} d="M176 80 C196 80 204 110 212 118" cls={d(0)} />
      <A cls={o(3)}>
        <circle cx={268} cy={86} r={13} fill={C.yellow} stroke={C.ink} strokeWidth={2} />
        <T x={268} y={87} size={14} anchor="middle">?</T>
      </A>

      {/* The knowledge base */}
      <Card x={298} y={14} w={170} h={164} r={10} fill={C.sunk}>
        <T x={310} y={33} size={11}>Knowledge base</T>
        {kb.map(([k, v], i) => (
          <g key={k}>
            <rect x={308} y={46 + i * 42} width={150} height={34} rx={6} fill={C.card} stroke={C.ink} strokeWidth={1.6} />
            <T x={315} y={56 + i * 42} size={9} fill={C.brandText}>{k}</T>
            <T x={315} y={70 + i * 42} size={8.6} plain weight={600}>{v}</T>
          </g>
        ))}
        <A cls={o(1, 2)}>
          <rect x={306} y={44} width={154} height={38} rx={7} fill="none" stroke={C.green} strokeWidth={2.6} />
        </A>
      </Card>
      <At x={318} y={50}>
        <A cls={o(1, 3)}>
          <g className={r("scan", 1, 3)} style={{ "--dy": "96px", "--t": "1.2s" } as CSSProperties}>
            <circle cx={128} cy={14} r={9} fill="none" stroke={C.ink} strokeWidth={2.4} />
            <path d="M135 21 l7 7" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
          </g>
        </A>
      </At>
      <Arrow id={id} d="M262 116 C280 100 284 80 294 74" cls={d(1)} />
      <A cls={f(2, "pop")}>
        <Ok x={466} y={46} rr={10} />
      </A>
      <A cls={f(3, "pop")}>
        <Pill x={383} y={196} text="not in the knowledge base" anchor="middle" size={9} fill={C.redWash} color={C.red} stroke={C.red} />
        <No x={466} y={180} rr={9} />
      </A>

      {/* The hand-off to Bisi */}
      <Arrow id={id} d="M258 158 C290 220 330 250 360 254" cls={d(4)} />
      <A cls={f(4, "up")}>
        <Person x={398} y={246} name="Bisi" />
        <Card x={300} y={214} w={70} h={30} r={8} fill={C.yellowWash}>
          <T x={335} y={229.5} size={8.5} anchor="middle">summary</T>
        </Card>
      </A>
      <At x={266} y={200}>
        <A cls={o(4)}>
          <g className={r("travel", 4)} style={trip(84, 36, 1.8)}>
            <Packet text="chat + summary" size={8.5} fill={C.purple} />
          </g>
        </A>
      </At>
    </Scene>
  );
}
