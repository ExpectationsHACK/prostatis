import { A, Arrow, At, Bot, Browser, C, Card, d, Envelope, f, Key, Lock, No, o, Ok, Packet, Person, Phone, Pill, r, Ring, Scene, T, trip, u } from "./kit";

/* ---------- 5. Contact form: the page hands the message to a form service, which emails it ---------- */
export function FormToInbox() {
  const id = "xfi";
  const field = (y: number, label: string, value: string, i: number) => (
    <g>
      <T x={30} y={y} size={8.5} plain weight={600} fill={C.muted}>{label}</T>
      <rect x={28} y={y + 6} width={90} height={i === 2 ? 34 : 18} rx={5} fill={C.card} stroke={C.ink} strokeWidth={1.4} />
      <A cls={f(0, "l")} style={{ transitionDelay: `${0.3 + i * 0.5}s` }}>
        <T x={33} y={y + 15.5} size={8.5} plain weight={600}>{value}</T>
      </A>
    </g>
  );
  return (
    <Scene id={id} label="A customer sends the contact form; the page passes it with the access key to the form service, which checks the key, blocks robots and emails Bisi.">
      {/* The customer's phone */}
      <Phone x={16} y={22} w={112} h={232}>
        <T x={30} y={48} size={11} plain weight={800}>Contact Bisi</T>
        {field(68, "Name", "Ada", 0)}
        {field(104, "Email", "ada@mail.com", 1)}
        {field(140, "Message", "Aso-ebi for June?", 2)}
        <rect x={28} y={192} width={90} height={22} rx={7} fill={C.brand} stroke={C.ink} strokeWidth={1.6} />
        <T x={73} y={203.5} size={10} plain weight={700} anchor="middle">Send</T>
        <A cls={f(3, "pop")}>
          <rect x={22} y={34} width={100} height={210} rx={8} fill={C.greenWash} />
          <Ok x={72} y={118} rr={16} />
          <T x={72} y={150} size={11} plain weight={800} anchor="middle">Thank you!</T>
          <T x={72} y={166} size={9} plain weight={500} anchor="middle" fill={C.muted}>Bisi will reply soon</T>
        </A>
      </Phone>
      <Ring x={73} y={203} rr={20} cls={o(0)} />

      {/* The form service */}
      <A cls={f(1, "pop")}>
        <Card x={182} y={94} w={126} h={92} r={12} fill={C.purpleWash}>
          <T x={245} y={114} size={11.5} anchor="middle">Form service</T>
          <T x={245} y={130} size={9.5} weight={500} fill={C.muted} anchor="middle">Web3Forms</T>
          <rect x={214} y={142} width={62} height={30} rx={8} fill={C.card} stroke={C.ink} strokeWidth={1.8} />
          <Lock x={245} y={156} s={0.85} />
        </Card>
      </A>
      <Arrow id={id} d="M132 150 H176" cls={d(1)} />
      <At x={110} y={124}>
        <A cls={o(1)}>
          <g className={r("travel", 1)} style={trip(96, 10, 1.7)}>
            <Packet text="message" size={9.5} />
          </g>
        </A>
      </At>
      <At x={112} y={176}>
        <A cls={o(1)}>
          <g className={r("travel", 1)} style={trip(106, -20, 1.7, 0.25)}>
            <Key x={0} y={0} s={0.75} />
          </g>
        </A>
      </At>
      <A cls={f(2, "pop")}>
        <Key x={262} y={156} s={0.7} />
        <Ok x={300} y={98} rr={11} />
        <Pill x={245} y={76} text="key ✓ → Bisi's inbox" anchor="middle" size={10} fill={C.card} />
      </A>

      {/* Bisi's inbox */}
      <Browser x={330} y={26} w={140} h={176} url="mail">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={338} y={96 + i * 30} width={124} height={22} rx={5} fill={C.sunk} />
            <rect x={344} y={104 + i * 30} width={70 - i * 12} height={6} rx={3} fill={C.faint} />
          </g>
        ))}
        <A cls={f(3, "down")}>
          <rect x={336} y={58} width={128} height={30} rx={6} fill={C.brandWash} stroke={C.brandText} strokeWidth={1.6} />
          <T x={342} y={68} size={8.5} plain weight={800}>New enquiry from</T>
          <T x={342} y={80} size={8.5} plain weight={800}>the website · Ada</T>
        </A>
      </Browser>
      <A cls={f(3, "up")}>
        <Person x={400} y={242} name="Bisi" />
      </A>
      <Arrow id={id} d="M312 132 H324" cls={d(3)} />
      <At x={288} y={118}>
        <A cls={o(3)}>
          <g className={r("travel", 3)} style={trip(70, -52, 1.6)}>
            <Envelope x={-16} y={-11} w={32} />
          </g>
        </A>
      </At>

      {/* A robot's junk is blocked */}
      <A cls={f(4, "up")}>
        <Bot x={208} y={270} s={0.8} fill={C.redWash} />
        <T x={240} y={300} size={9.5} weight={500} fill={C.muted}>robot fills the hidden</T>
        <T x={240} y={313} size={9.5} weight={500} fill={C.muted}>&quot;botcheck&quot; box</T>
      </A>
      <At x={236} y={250}>
        <A cls={o(4)}>
          <g className={r("travel", 4)} style={trip(6, -46, 1.4)}>
            <Packet text="junk" fill={C.red} size={9.5} />
          </g>
        </A>
      </At>
      <A cls={f(4, "pop")}>
        <No x={245} y={192} rr={12} />
        <T x={262} y={232} size={10.5} fill={C.red}>blocked</T>
      </A>
    </Scene>
  );
}

/* ---------- 6. A payment: Paystack, the bank, the webhook, verifying with the secret key ---------- */
export function PaymentWebhook() {
  const id = "xpw";
  return (
    <Scene id={id} label="The customer pays on Paystack's checkout, the bank approves, Paystack sends a webhook to the serverless function, which confirms with the secret key before marking the order paid.">
      {/* The customer's phone: the shop, then Paystack's checkout */}
      <Phone x={14} y={40} w={106} h={210}>
        <rect x={19} y={50} width={96} height={18} fill={C.brandWash} />
        <T x={26} y={59.5} size={8.5} plain weight={800}>Stitches by Bisi</T>
        <rect x={26} y={76} width={82} height={60} rx={8} fill={C.purpleWash} stroke={C.ink} strokeWidth={1.5} />
        <T x={26} y={150} size={10} plain weight={800}>Aso-ebi set</T>
        <T x={26} y={166} size={11} plain weight={800} fill={C.brandText}>₦25,000</T>
        <rect x={26} y={184} width={82} height={24} rx={7} fill={C.brand} stroke={C.ink} strokeWidth={1.6} />
        <T x={67} y={196.5} size={10} plain weight={700} anchor="middle">Pay</T>
        <A cls={f(1, "up")}>
          <rect x={19} y={70} width={96} height={170} rx={10} fill={C.card} stroke={C.ink} strokeWidth={1.8} />
          <T x={26} y={88} size={9} plain weight={800}>paystack</T>
          <Lock x={104} y={88} s={0.55} />
          <rect x={26} y={102} width={82} height={18} rx={4} fill={C.sunk} stroke={C.line} />
          <T x={31} y={111.5} size={8.5} weight={500}>•••• 4081</T>
          <rect x={26} y={126} width={38} height={18} rx={4} fill={C.sunk} stroke={C.line} />
          <rect x={70} y={126} width={38} height={18} rx={4} fill={C.sunk} stroke={C.line} />
          <rect x={26} y={156} width={82} height={22} rx={6} fill={C.green} stroke={C.ink} strokeWidth={1.5} />
          <T x={67} y={167.5} size={8.5} plain weight={700} fill="#fff" anchor="middle">Pay ₦25,000</T>
        </A>
      </Phone>
      <Ring x={67} y={196} rr={20} cls={o(0)} />

      {/* Paystack and the bank */}
      <A cls={f(1, "pop")}>
        <Card x={150} y={30} w={122} h={64} r={12} fill={C.tealWash}>
          <T x={211} y={52} size={12} anchor="middle">Paystack</T>
          <Lock x={211} y={74} s={0.8} />
        </Card>
      </A>
      <Arrow id={id} d="M124 120 C140 120 150 100 158 98" cls={d(1)} />
      <A cls={f(2, "up")}>
        <g>
          <path d="M175 166 L211 146 L247 166 z" fill={C.sunk} stroke={C.ink} strokeWidth={2.2} strokeLinejoin="round" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={181 + i * 17} y={170} width={8} height={30} fill={C.card} stroke={C.ink} strokeWidth={1.8} />)}
          <rect x={173} y={200} width={76} height={8} fill={C.sunk} stroke={C.ink} strokeWidth={2} />
          <T x={211} y={224} size={11} anchor="middle">Bank</T>
          <Ok x={258} y={160} rr={11} />
        </g>
      </A>
      <path d="M211 98 V140" stroke={C.ink} strokeWidth={2.2} className={`${f(2, "")} ${r("flow", 2)}`} />

      {/* The serverless function */}
      <A cls={f(3, "pop")}>
        <Card x={318} y={22} w={150} h={96} r={12} fill={C.blueWash}>
          <T x={330} y={42} size={11}>Your serverless</T>
          <T x={330} y={57} size={11}>function</T>
          <T x={330} y={82} size={9.5} weight={500} fill={C.muted}>verify(ref)</T>
          <A cls={f(4, "pop")}>
            <Key x={428} y={86} s={0.8} />
            <T x={416} y={106} size={8.5} weight={600} fill={C.brandText}>secret key</T>
          </A>
        </Card>
      </A>
      <Arrow id={id} d="M276 52 H312" cls={d(3)} />
      <At x={260} y={40}>
        <A cls={o(3)}>
          <g className={r("travel", 3)} style={trip(58, 0, 1.5)}>
            <Packet text="webhook: paid" size={9} />
          </g>
        </A>
      </At>
      <A cls={f(4, "")}>
        <path d="M340 122 C330 150 300 150 280 96" fill="none" stroke={C.ink} strokeWidth={2.2} strokeDasharray="5 5" markerEnd={`url(#${id}-ah)`} />
      </A>
      <At x={336} y={142}>
        <A cls={o(4)}>
          <g className={r("travel", 4)} style={trip(-34, -6, 1.8)}>
            <Packet text="really paid?" fill={C.blue} size={9} />
          </g>
        </A>
      </At>
      <A cls={f(4, "pop")}>
        <Pill x={372} y={172} text="yes · ₦25,000 ✓" anchor="middle" size={10} fill={C.greenWash} color={C.green} stroke={C.green} />
      </A>

      {/* The order is marked paid */}
      <A cls={f(5, "up")}>
        <Card x={318} y={204} w={150} h={98} r={12}>
          <T x={330} y={222} size={11}>Orders</T>
          <rect x={326} y={234} width={134} height={24} rx={6} fill={C.greenWash} stroke={C.green} strokeWidth={1.6} />
          <T x={332} y={246.5} size={9}>#1042 Aso-ebi</T>
          <T x={454} y={246.5} size={9} fill={C.green} anchor="end">PAID</T>
          <rect x={326} y={264} width={134} height={14} rx={5} fill={C.sunk} />
          <T x={332} y={290} size={8.5} weight={500} fill={C.muted}>Bisi alerted · receipt sent</T>
        </Card>
        <Ok x={462} y={206} rr={11} />
      </A>
    </Scene>
  );
}

/* ---------- 7. Logins and Row Level Security: only your own rows come back ---------- */
export function LoginRls() {
  const id = "xlr";
  const rows: [string, string, boolean][] = [
    ["Ada", "Aso-ebi set", true],
    ["Tunde", "Kaftan", false],
    ["Ada", "Blouse", true],
    ["Chika", "Gown", false],
    ["Tunde", "Agbada", false],
  ];
  return (
    <Scene id={id} label="Ada signs in, her phone asks the database for orders, Row Level Security lets only her rows through, and a request for everyone's orders gets nothing.">
      {/* Ada's phone */}
      <Phone x={14} y={34} w={112} h={234}>
        <A cls={u(3)}>
          <T x={28} y={62} size={11} plain weight={800}>Sign in</T>
          <rect x={26} y={74} width={88} height={20} rx={5} fill={C.card} stroke={C.ink} strokeWidth={1.4} />
          <T x={31} y={84.5} size={8.5} plain weight={600}>ada@mail.com</T>
          <rect x={26} y={100} width={88} height={20} rx={5} fill={C.card} stroke={C.ink} strokeWidth={1.4} />
          <T x={31} y={110.5} size={10} weight={600}>••••••••</T>
          <rect x={26} y={128} width={88} height={22} rx={7} fill={C.brand} stroke={C.ink} strokeWidth={1.5} />
          <T x={70} y={139.5} size={9.5} plain weight={700} anchor="middle">Sign in</T>
        </A>
        <A cls={f(0, "pop")}>
          <rect x={26} y={166} width={88} height={34} rx={8} fill={C.greenWash} stroke={C.green} strokeWidth={1.5} />
          <Key x={40} y={182} s={0.65} />
          <T x={60} y={184} size={9} plain weight={700} fill={C.green}>Ada ✓</T>
        </A>
        <A cls={f(3, "up")}>
          <T x={28} y={62} size={11} plain weight={800}>My orders</T>
          {rows.filter((x) => x[2]).map(([, item], i) => (
            <g key={item}>
              <rect x={26} y={76 + i * 30} width={88} height={24} rx={6} fill={C.greenWash} stroke={C.ink} strokeWidth={1.4} />
              <T x={32} y={88.5 + i * 30} size={9} plain weight={700}>{item}</T>
            </g>
          ))}
        </A>
      </Phone>
      <Ring x={70} y={183} rr={26} cls={o(0)} />

      {/* The request */}
      <Arrow id={id} d="M132 130 H196" cls={d(1)} />
      <At x={128} y={112}>
        <A cls={o(1)}>
          <g className={r("travel", 1)} style={trip(54, 0, 1.6)}>
            <Packet text="my orders" size={9.5} />
          </g>
        </A>
      </At>
      <At x={136} y={146}>
        <A cls={o(1)}>
          <g className={r("travel", 1)} style={trip(46, 0, 1.6, 0.2)}>
            <Key x={0} y={0} s={0.6} />
          </g>
        </A>
      </At>

      {/* The rule at the door of the table */}
      <A cls={f(2, "pop")}>
        <rect x={202} y={40} width={30} height={240} rx={8} fill={C.yellowWash} stroke={C.ink} strokeWidth={2} />
        <text x={221} y={160} fontSize={11} fontWeight={700} fill={C.ink} textAnchor="middle" transform="rotate(-90 221 160)" dominantBaseline="middle">
          Row Level Security
        </text>
      </A>

      {/* The orders table in the database */}
      <Card x={250} y={30} w={218} h={222} r={10}>
        <rect x={251.5} y={31.5} width={215} height={24} rx={8.5} fill={C.sunk} />
        <T x={262} y={44} size={11}>orders</T>
        <T x={460} y={44} size={9} weight={500} fill={C.muted} anchor="end">database</T>
        <T x={262} y={70} size={9} weight={500} fill={C.muted}>owner</T>
        <T x={338} y={70} size={9} weight={500} fill={C.muted}>item</T>
        {rows.map(([owner, item, mine], i) => {
          const y = 82 + i * 32;
          return (
            <g key={item}>
              <rect x={258} y={y} width={202} height={26} rx={5} fill={C.card} stroke={C.line} strokeWidth={1.4} />
              <T x={264} y={y + 13.5} size={10}>{owner}</T>
              <T x={338} y={y + 13.5} size={10} weight={500}>{item}</T>
              {mine ? (
                <A cls={f(2, "")}>
                  <rect x={258} y={y} width={202} height={26} rx={5} fill="none" stroke={C.green} strokeWidth={2.4} />
                  <Ok x={448} y={y + 13} rr={8} />
                </A>
              ) : (
                <A cls={f(2, "")}>
                  <rect x={258} y={y} width={202} height={26} rx={5} fill={C.sunk} opacity={0.85} />
                  <Lock x={448} y={y + 12} s={0.55} fill={C.faint} />
                </A>
              )}
            </g>
          );
        })}
      </Card>

      {/* Someone asks for everything */}
      <A cls={f(4, "up")}>
        <Person x={160} y={262} fill={C.sunk} s={0.8} />
        <T x={160} y={306} size={9.5} plain weight={600} fill={C.muted} anchor="middle">someone else</T>
      </A>
      <At x={170} y={226}>
        <A cls={o(4)}>
          <g className={r("travel", 4)} style={trip(10, -8, 1.3)}>
            <Packet text="ALL orders" fill={C.red} size={9.5} />
          </g>
        </A>
      </At>
      <A cls={f(4, "pop")}>
        <No x={217} y={216} rr={13} />
        <Pill x={340} y={282} text="0 rows returned" anchor="middle" size={10.5} fill={C.redWash} color={C.red} stroke={C.red} />
      </A>
    </Scene>
  );
}
