import { A, Arrow, At, Browser, C, Card, d, Doc, f, Folder, Lock, o, Ok, Packet, Phone, Pill, r, Ring, Scene, Server, T, trip, u } from "./kit";

/** The plain look of a page with no CSS: the browser's default serif font. */
const SERIF = { fontFamily: '"Times New Roman", Times, serif' };

/* ---------- 1. How a web page is made: a file, HTML structure, CSS look, deploy, live ---------- */
export function PageLayers() {
  const id = "xpl";
  return (
    <Scene id={id} label="A folder with index.html, the page as plain HTML, then styled with CSS, copied to hosting and opened at its web address.">
      {/* The prompt to the AI, and the file it writes */}
      <A cls={f(0, "down")}>
        <Card x={16} y={14} w={140} h={44} r={12} fill={C.purpleWash}>
          <T x={28} y={30} size={11} plain weight={600}>AI, make Bisi&apos;s</T>
          <T x={28} y={45} size={11} plain weight={600}>home page</T>
          <T x={134} y={37} size={16} fill={C.purple} anchor="middle">✦</T>
        </Card>
      </A>
      <Arrow id={id} d="M86 64 v14" cls={d(0)} />
      <A cls={f(0, "pop")}>
        <Doc x={66} y={82} w={40} h={50} tag="</>" />
      </A>
      <Folder x={34} y={104} w={104} h={66} />
      <A cls={f(0)}>
        <Pill x={86} y={186} text="index.html" anchor="middle" size={11} fill={C.card} />
      </A>
      <Ring x={86} y={108} rr={34} cls={o(0)} />

      {/* Hosting, and the copy on its way there */}
      <A cls={f(3, "up")}>
        <Server x={20} y={214} w={64} lights={false} />
        <T x={96} y={244} size={13}>Hosting</T>
        <T x={96} y={262} size={10.5} weight={500} fill={C.muted}>online 24/7</T>
      </A>
      <Arrow id={id} d="M52 196 v14" cls={d(3)} />
      <At x={92} y={198}>
        <A cls={o(3)}>
          <g className={r("travel", 3)} style={trip(-36, 30, 1.5)}>
            <Packet text="copy" fill={C.blue} />
          </g>
        </A>
      </At>

      {/* The browser */}
      <Browser x={172} y={14} w={292} h={226} url={undefined}>
        <rect x={218} y={19} width={236} height={14} rx={7} fill={C.card} stroke={C.line} strokeWidth={1.2} />
        <A cls={u(4)}>
          <T x={226} y={26.5} size={9.5} weight={500} fill={C.muted}>file:///…/index.html</T>
        </A>
        <A cls={f(4, "l")}>
          <T x={226} y={26.5} size={9.5} weight={600} fill={C.ink}>stitches-by-bisi.pages.dev</T>
        </A>

        {/* HTML only: structure, plain as a 1990s page */}
        <A cls={`${f(1)} ${u(2)}`}>
          <text x={186} y={60} style={SERIF} fontSize={19} fontWeight={700} fill={C.ink}>Stitches by Bisi</text>
          <text x={186} y={80} style={SERIF} fontSize={11.5} fill={C.ink}>Custom tailoring in Yaba.</text>
          <rect x={186} y={90} width={118} height={70} fill="#fff" stroke={C.ink} strokeWidth={1} />
          <path d="M186 90 L304 160 M304 90 L186 160" stroke={C.faint} strokeWidth={1} />
          <text x={186} y={184} style={SERIF} fontSize={12.5} fill="#0000EE" textDecoration="underline">Book a fitting</text>
          {[["<h1>", 54], ["<p>", 78], ["<img>", 124], ["<a>", 182]].map(([tag, y]) => (
            <Pill key={tag as string} x={398} y={y as number} text={tag as string} anchor="middle" size={11} fill={C.brandWash} color={C.brandText} stroke={C.brandText} />
          ))}
        </A>

        {/* With CSS: the same parts, dressed in Bisi's brand */}
        <A cls={f(2, "pop")}>
          <rect x={174} y={40} width={288} height={24} fill={C.brandWash} />
          <T x={186} y={52.5} size={11} plain weight={800}>Stitches by Bisi</T>
          {[0, 1, 2].map((i) => <rect key={i} x={356 + i * 30} y={49} width={22} height={6} rx={3} fill={C.brandText} opacity={0.55} />)}
          <T x={186} y={82} size={19} plain weight={800}>Made to</T>
          <T x={186} y={104} size={19} plain weight={800}>fit you.</T>
          <T x={186} y={124} size={10} plain weight={500} fill={C.muted}>Tailoring in Yaba</T>
          <rect x={186} y={136} width={96} height={24} rx={8} fill={C.brand} stroke={C.ink} strokeWidth={2} />
          <T x={234} y={148.5} size={10.5} plain weight={700} anchor="middle">Book a fitting</T>
          <rect x={314} y={74} width={130} height={92} rx={12} fill={C.purpleWash} stroke={C.ink} strokeWidth={2} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${326 + i * 28} 156 l20 -72`} stroke={[C.brand, C.yellow, C.purple, C.teal][i]} strokeWidth={7} strokeLinecap="round" opacity={0.8} />)}
          {[0, 1, 2].map((i) => <rect key={i} x={186 + i * 88} y={182} width={80} height={44} rx={10} fill={[C.blueWash, C.greenWash, C.yellowWash][i]} stroke={C.ink} strokeWidth={1.8} />)}
        </A>
        <A cls={o(2)}>
          <Pill x={318} y={230} text="color: #EB5E28;" anchor="middle" size={11} fill={C.ink} color={C.card} stroke={C.ink} />
        </A>
      </Browser>

      {/* Live: a customer opens it on a phone */}
      <A cls={f(4, "up")}>
        <Phone x={380} y={150} w={84} h={156}>
          <rect x={385} y={160} width={74} height={14} fill={C.brandWash} />
          <T x={390} y={190} size={10} plain weight={800}>Made to fit</T>
          <T x={390} y={203} size={10} plain weight={800}>you.</T>
          <rect x={390} y={214} width={50} height={14} rx={5} fill={C.brand} stroke={C.ink} strokeWidth={1.5} />
          <rect x={390} y={236} width={64} height={52} rx={8} fill={C.purpleWash} stroke={C.ink} strokeWidth={1.5} />
        </Phone>
        <Ok x={384} y={152} rr={10} />
      </A>
    </Scene>
  );
}

/* ---------- 2. What happens when someone opens your site: DNS, HTTPS, hosting, files ---------- */
export function WebRequest() {
  const id = "xwr";
  return (
    <Scene id={id} label="A browser asks DNS where the domain lives, then asks the hosting for the page over HTTPS, and the files come back.">
      {/* The visitor */}
      <Browser x={12} y={128} w={178} h={150} url={undefined}>
        <rect x={58} y={133} width={124} height={14} rx={7} fill={C.card} stroke={C.line} strokeWidth={1.2} />
        <A cls={f(0, "l")}>
          <T x={64} y={140.5} size={9} weight={600}>stitchesbybisi.com.ng</T>
        </A>
        <A cls={o(0)}>
          <rect x={175} y={134} width={1.6} height={12} fill={C.ink} className={r("blink", 0)} />
        </A>
        <A cls={u(4)}>
          {[0, 1, 2].map((i) => <rect key={i} x={26} y={172 + i * 26} width={150 - i * 30} height={12} rx={6} fill={C.wash} />)}
        </A>
        <A cls={f(4, "pop")}>
          <rect x={14} y={153} width={174} height={20} fill={C.brandWash} />
          <T x={26} y={163.5} size={9.5} plain weight={800}>Stitches by Bisi</T>
          <T x={26} y={188} size={13} plain weight={800}>Made to</T>
          <T x={26} y={204} size={13} plain weight={800}>fit you.</T>
          <rect x={26} y={214} width={66} height={16} rx={6} fill={C.brand} stroke={C.ink} strokeWidth={1.5} />
          <rect x={116} y={182} width={62} height={56} rx={8} fill={C.purpleWash} stroke={C.ink} strokeWidth={1.5} />
          <rect x={26} y={240} width={66} height={8} rx={4} fill={C.wash} />
        </A>
      </Browser>
      <Ring x={118} y={140} rr={22} cls={o(0)} />
      <A cls={f(0, "up")}>
        <T x={20} y={298} size={11.5} plain weight={600} fill={C.muted}>A customer types the address</T>
      </A>

      {/* DNS: the phone book */}
      <A cls={f(1, "down")}>
        <Card x={170} y={12} w={232} h={86} r={10}>
          <rect x={171.5} y={13.5} width={229} height={22} rx={8.5} fill={C.blueWash} />
          <T x={182} y={25} size={12}>DNS</T>
          <T x={216} y={25} size={9.5} weight={500} fill={C.muted}>the internet&apos;s phone book</T>
          <A cls={f(1, "")}>
            <rect x={176} y={42} width={220} height={22} rx={6} fill={C.brandWash} />
          </A>
          <T x={182} y={53.5} size={9.5}>stitchesbybisi.com.ng</T>
          <T x={390} y={53.5} size={9.5} anchor="end" fill={C.blue}>→ 104.21.x.x</T>
          <T x={182} y={78} size={9.5} weight={500} fill={C.faint}>another-shop.ng</T>
          <T x={390} y={78} size={9.5} weight={500} fill={C.faint} anchor="end">→ 185.x.x.x</T>
        </Card>
      </A>
      <Arrow id={id} d="M100 124 C100 70 130 56 166 56" cls={d(1)} />
      <At x={104} y={110}>
        <A cls={o(1)}>
          <g className={r("travel", 1)} style={trip(58, -56, 1.8)}>
            <Packet text="where is it?" fill={C.blue} size={9.5} />
          </g>
        </A>
      </At>

      {/* The hosting */}
      <A cls={f(2, "r")}>
        <Server x={386} y={128} w={78} label="Hosting" sub="Cloudflare" />
      </A>
      <A cls={f(3, "pop")}>
        <circle cx={448} cy={104} r={4} fill={C.blue} stroke={C.ink} strokeWidth={1.4} />
        <circle cx={420} cy={92} r={4} fill={C.blue} stroke={C.ink} strokeWidth={1.4} />
        <circle cx={398} cy={108} r={4} fill={C.blue} stroke={C.ink} strokeWidth={1.4} />
        <T x={425} y={266} size={9.5} weight={500} fill={C.muted} anchor="middle">+ copies worldwide</T>
      </A>

      {/* Request out, files back */}
      <Arrow id={id} d="M196 176 H380" cls={d(2)} />
      <Arrow id={id} d="M380 214 H196" cls={d(3)} />
      <A cls={f(2, "pop")}>
        <rect x={268} y={160} width={40} height={32} rx={8} fill={C.yellowWash} stroke={C.ink} strokeWidth={1.8} />
        <Lock x={288} y={174} s={0.8} />
        <T x={288} y={146} size={10.5} anchor="middle">HTTPS</T>
      </A>
      <At x={216} y={176}>
        <A cls={o(2)}>
          <g className={r("travel", 2)} style={trip(140, 0, 1.6)}>
            <Packet text="GET /" size={10} />
          </g>
        </A>
      </At>
      {["index.html", "style", "photo"].map((name, i) => (
        <At key={name} x={350} y={214}>
          <A cls={o(3)}>
            <g className={r("travel", 3)} style={trip(-130, 0, 1.8, i * 0.55)}>
              <Packet text={name} fill={[C.brand, C.purple, C.green][i]} size={9.5} />
            </g>
          </A>
        </At>
      ))}
      <A cls={f(4, "pop")}>
        <Ok x={182} y={134} rr={11} />
        <Pill x={290} y={260} text="1–2 seconds" anchor="middle" size={11} fill={C.greenWash} color={C.green} stroke={C.green} />
      </A>
    </Scene>
  );
}

/* ---------- 3. Automatic updates: edit, commit, Cloudflare builds, live, roll back ---------- */
export function AutoDeploy() {
  const id = "xad";
  const commits: [number, string][] = [
    [54, "first page"],
    [80, "add photos"],
    [106, "add services"],
  ];
  return (
    <Scene id={id} label="A price change is committed to the repository, Cloudflare rebuilds the site, the live page updates, and an older version can be restored.">
      {/* The editor */}
      <Card x={12} y={22} w={172} h={128} r={10}>
        <rect x={13.5} y={23.5} width={169} height={20} rx={8.5} fill={C.sunk} />
        <T x={24} y={34} size={10}>services.html</T>
        <T x={24} y={62} size={10} fill={C.muted}>&lt;p&gt;Corporate gown</T>
        <T x={24} y={84} size={11}>₦45,000</T>
        <A cls={f(0, "")}>
          <path d="M22 84 H74" stroke={C.red} strokeWidth={2} />
        </A>
        <A cls={f(0, "l")}>
          <rect x={20} y={96} width={70} height={20} rx={5} fill={C.greenWash} />
          <T x={24} y={106.5} size={11} fill={C.green}>₦50,000</T>
        </A>
        <T x={24} y={130} size={10} fill={C.muted}>&lt;/p&gt;</T>
      </Card>
      <A cls={f(0, "up")}>
        <T x={98} y={168} size={11} plain weight={600} fill={C.muted} anchor="middle">Change one price</T>
      </A>

      {/* The repository on GitHub */}
      <Card x={208} y={12} w={128} h={146} r={10}>
        <rect x={209.5} y={13.5} width={125} height={20} rx={8.5} fill={C.sunk} />
        <T x={218} y={24} size={10}>repository</T>
        <path d="M228 46 V138" stroke={C.ink} strokeWidth={2} />
        {commits.map(([y, msg]) => (
          <g key={msg}>
            <circle cx={228} cy={y} r={5.5} fill={C.card} stroke={C.ink} strokeWidth={2} />
            <T x={240} y={y + 0.5} size={9.5} weight={500} fill={C.muted}>{msg}</T>
          </g>
        ))}
        <A cls={f(1, "pop")}>
          <circle cx={228} cy={134} r={7} fill={C.brand} stroke={C.ink} strokeWidth={2} />
          <T x={240} y={134.5} size={9.5}>gown price</T>
        </A>
      </Card>
      <Arrow id={id} d="M188 96 C196 96 198 130 220 132" cls={d(1)} />
      <At x={150} y={96}>
        <A cls={o(1)}>
          <g className={r("travel", 1)} style={trip(54, 36, 1.5)}>
            <Packet text="commit" size={10} />
          </g>
        </A>
      </At>

      {/* Cloudflare builds it */}
      <Arrow id={id} d="M272 162 V192" cls={d(2)} />
      <A cls={f(2, "up")}>
        <Card x={208} y={196} w={128} h={92} r={10} fill={C.yellowWash}>
          <T x={272} y={214} size={11} anchor="middle">Cloudflare</T>
          <g transform="translate(244 250)">
            <g className={r("spin", 2)}>
              {Array.from({ length: 8 }, (_, i) => (
                <rect key={i} x={-3} y={-19} width={6} height={8} rx={1.5} fill={C.card} stroke={C.ink} strokeWidth={1.6} transform={`rotate(${i * 45})`} />
              ))}
              <circle r={13} fill={C.card} stroke={C.ink} strokeWidth={2} />
              <circle r={5} fill={C.paper} stroke={C.ink} strokeWidth={1.8} />
            </g>
          </g>
          <A cls={o(2)}>
            <T x={268} y={250} size={10} weight={500}>building…</T>
          </A>
          <A cls={f(3, "")}>
            <T x={268} y={250} size={10} fill={C.green}>live ✓</T>
          </A>
        </Card>
      </A>

      {/* The live site */}
      <Arrow id={id} d="M340 242 C360 242 364 214 372 196" cls={d(3)} />
      <Browser x={358} y={30} w={110} h={160} url={undefined}>
        <rect x={360} y={56} width={106} height={18} fill={C.brandWash} />
        <T x={366} y={65.5} size={8.5} plain weight={800}>Stitches by Bisi</T>
        <T x={366} y={96} size={9} plain weight={700}>Corporate gown</T>
        <A cls={u(3)}>
          <T x={366} y={114} size={10} plain weight={600}>₦45,000</T>
        </A>
        <A cls={f(3, "pop")}>
          <rect x={362} y={104} width={64} height={20} rx={5} fill={C.greenWash} />
          <T x={366} y={114.5} size={10} plain weight={700} fill={C.green}>₦50,000</T>
        </A>
        <rect x={366} y={136} width={70} height={8} rx={4} fill={C.wash} />
        <rect x={366} y={152} width={52} height={18} rx={6} fill={C.brand} stroke={C.ink} strokeWidth={1.5} />
      </Browser>
      <A cls={f(3, "pop")}>
        <Pill x={413} y={208} text="updated" anchor="middle" size={10.5} fill={C.greenWash} color={C.green} stroke={C.green} />
      </A>

      {/* Undo: every version is kept */}
      <A cls={f(4, "")}>
        <path d="M220 134 C196 128 196 112 218 107" fill="none" stroke={C.brand} strokeWidth={2.6} strokeLinecap="round" markerEnd={`url(#${id}-ah)`} />
      </A>
      <A cls={f(4, "pop")}>
        <Pill x={410} y={244} text="↶ rollback" anchor="middle" size={11} fill={C.brand} color={C.ink} stroke={C.ink} />
        <T x={410} y={268} size={9.5} weight={500} fill={C.muted} anchor="middle">every version kept</T>
      </A>
    </Scene>
  );
}

/* ---------- 4. One site, every screen: responsive layouts, lazy loading, page weight ---------- */
export function Responsive() {
  const id = "xrs";
  const card = (x: number, y: number, w: number, h: number, c: string) => <rect x={x} y={y} width={w} height={h} rx={8} fill={c} stroke={C.ink} strokeWidth={1.8} />;
  return (
    <Scene id={id} label="The same page in three columns on a laptop, two on a tablet and one on a phone; photos lower down load as you scroll, and the page gets lighter.">
      {/* Laptop: three columns */}
      <A cls={o(0)}>
        <Browser x={28} y={20} w={424} h={246} url="stitchesbybisi.com.ng">
          <rect x={30} y={46} width={420} height={22} fill={C.brandWash} />
          <T x={42} y={57.5} size={10} plain weight={800}>Stitches by Bisi</T>
          <T x={42} y={92} size={17} plain weight={800}>Made to fit you.</T>
          <rect x={42} y={106} width={80} height={20} rx={6} fill={C.brand} stroke={C.ink} strokeWidth={1.6} />
          {card(42, 142, 124, 104, C.blueWash)}
          {card(178, 142, 124, 104, C.greenWash)}
          {card(314, 142, 124, 104, C.yellowWash)}
        </Browser>
        <Pill x={240} y={292} text="laptop · 3 columns" anchor="middle" size={11} />
      </A>

      {/* Tablet: two columns */}
      <A cls={o(1)}>
        <Card x={126} y={14} w={228} h={262} r={16} fill={C.ink}>
          <rect x={134} y={24} width={212} height={242} rx={8} fill={C.card} />
          <rect x={134} y={24} width={212} height={20} fill={C.brandWash} />
          <T x={144} y={34.5} size={9.5} plain weight={800}>Stitches by Bisi</T>
          <T x={144} y={64} size={15} plain weight={800}>Made to fit you.</T>
          <rect x={144} y={78} width={70} height={18} rx={6} fill={C.brand} stroke={C.ink} strokeWidth={1.5} />
          {card(144, 108, 92, 72, C.blueWash)}
          {card(244, 108, 92, 72, C.greenWash)}
          {card(144, 188, 92, 70, C.yellowWash)}
        </Card>
        <Pill x={240} y={296} text="tablet · 2 columns" anchor="middle" size={11} />
      </A>

      {/* Phone: one column, then lazy loading */}
      <A cls={o(2, 3, 4)}>
        <Phone x={178} y={8} w={124} h={288}>
          <rect x={183} y={18} width={114} height={18} fill={C.brandWash} />
          <T x={190} y={27.5} size={9} plain weight={800}>Stitches by Bisi</T>
          <T x={190} y={52} size={13} plain weight={800}>Made to fit you.</T>
          <rect x={190} y={64} width={100} height={22} rx={7} fill={C.brand} stroke={C.ink} strokeWidth={1.5} />
          <T x={240} y={75.5} size={9.5} plain weight={700} anchor="middle">Book a fitting</T>
          {card(190, 96, 100, 54, C.blueWash)}
          {[0, 1].map((i) => (
            <g key={i}>
              <rect x={190} y={160 + i * 64} width={100} height={54} rx={8} fill={C.sunk} stroke={C.faint} strokeWidth={1.6} strokeDasharray="4 4" />
              <A cls={f(3, "")} style={{ transitionDelay: `${0.9 + i * 0.9}s` }}>
                {card(190, 160 + i * 64, 100, 54, i ? C.yellowWash : C.greenWash)}
              </A>
            </g>
          ))}
        </Phone>
      </A>
      <A cls={o(2)}>
        <Pill x={240} y={308} text="phone · 1 column" anchor="middle" size={11} />
      </A>

      {/* Lazy loading notes */}
      <A cls={o(3)}>
        <T x={166} y={124} size={10.5} plain weight={600} anchor="end">loads now</T>
        <path d="M168 124 h16" stroke={C.ink} strokeWidth={1.8} />
        <T x={166} y={200} size={10.5} plain weight={600} anchor="end" fill={C.muted}>loads when you</T>
        <T x={166} y={214} size={10.5} plain weight={600} anchor="end" fill={C.muted}>scroll down</T>
        <path d="M168 206 h16" stroke={C.ink} strokeWidth={1.8} />
        <g transform="translate(150 250)">
          <g className={r("bob", 3)}>
            <path d="M0 -14 v24 m-8 -8 l8 8 l8 -8" fill="none" stroke={C.brand} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      </A>

      {/* Page weight */}
      <A cls={f(4, "r")}>
        <Card x={318} y={70} w={150} h={136} r={10}>
          <T x={330} y={90} size={11.5}>Page weight</T>
          <T x={456} y={90} size={9} weight={500} fill={C.muted} anchor="end">example</T>
          <T x={330} y={114} size={9.5} weight={500} fill={C.muted}>before</T>
          <rect x={330} y={122} width={126} height={14} rx={7} fill={C.redWash} stroke={C.red} strokeWidth={1.5} />
          <T x={452} y={114} size={10} fill={C.red} anchor="end">4.8 MB</T>
          <T x={330} y={156} size={9.5} weight={500} fill={C.muted}>after</T>
          <rect x={330} y={164} width={18} height={14} rx={7} fill={C.greenWash} stroke={C.green} strokeWidth={1.5} />
          <T x={452} y={156} size={10} fill={C.green} anchor="end">0.6 MB</T>
          <T x={356} y={171.5} size={9.5} weight={500} fill={C.green}>faster on 4G</T>
        </Card>
      </A>
    </Scene>
  );
}
