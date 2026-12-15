import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import styles from "./desktop.module.css";

export const metadata: Metadata = {
  title: "Cryzo Desktop - The coding agent that puts your app online",
  description:
    "A coding agent on your own computer. It plans with you, makes the changes you approve, tests your app, and publishes it privately in one step. Free models, no API key.",
  alternates: { canonical: "https://www.cryzo.me/desktop" },
  icons: { icon: "/cryzo-desktop.svg" },
};

const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--mono" });

const source = "https://github.com/jlois552-ui/cryzo-desktop";
const release = `${source}/releases/latest`;
const latest = `${release}/download`;
const support = "mailto:lloyd.ebnchenge@gmail.com";

const downloads = [
  { label: "macOS (Apple silicon and Intel)", href: `${latest}/Cryzo-Desktop-macOS.dmg` },
  { label: "Linux (.deb, x64)", href: `${latest}/Cryzo-Desktop-Linux-x64.deb` },
  { label: "Linux (AppImage, x64)", href: `${latest}/Cryzo-Desktop-Linux-x64.AppImage` },
];

const features = [
  { title: "Publish in one step", copy: "Every app gets its own address, database and sign-in. Private until you share it." },
  { title: "Plans with you", copy: "Cryzo asks about the choices that matter in a card you click, then shows the plan." },
  { title: "Approvals", copy: "Every file change and command waits for your OK, or turn on Full access for a project." },
  { title: "Tests like a person", copy: "It clicks through your app in its own browser and fixes what breaks." },
  { title: "Computer use", copy: "When you ask, Cryzo drives your other apps, with a Stop button always on screen." },
  { title: "Any model", copy: "Free DeepSeek and Qwen, Claude, GPT, Gemini and Kimi on a plan, or your own keys." },
  { title: "Your subscriptions", copy: "Sign in with the ChatGPT or Claude plan you already pay for." },
  { title: "From your phone", copy: "Pair once, then start, steer and approve work from any browser." },
  { title: "Bring your history", copy: "Import Claude Code and Codex chats and pick up where you left off." },
];

const pricing = [
  { name: "Free", price: "$0", copy: "DeepSeek and Qwen, 25 messages a month. No API key." },
  { name: "Starter", price: "$20/mo", copy: "Every model, including Claude, GPT, Gemini and Kimi. 100 credits: about 300 DeepSeek or 15 Claude Opus messages." },
  { name: "Builder, Pro, Elite", price: "$50–200/mo", copy: "250, 500 or 1,200 credits a month for bigger projects." },
  { name: "Your own plan or keys", price: "$0 to Cryzo", copy: "Connect your ChatGPT or Claude plan, or an API key. Your provider bills you directly." },
];

const faq = [
  { title: "Do I need to know how to code?", copy: "No, but it helps to read the plan. You approve each change and command, and you can ask Cryzo to explain anything." },
  { title: "Is my code private?", copy: "Your files stay on your computer. The model you pick sees what the agent reads for your request. Keys stay in your system's credential store." },
  { title: "Do I need an API key?", copy: "No. Sign in with Google for the free models, or connect your ChatGPT or Claude plan." },
  { title: "Is it open source?", copy: "Yes. Cryzo Desktop is on GitHub, built on OpenCode." },
];

function DownloadMenu({ dark }: { dark?: boolean }) {
  return (
    <details className={dark ? `${styles.menu} ${styles.menuDark}` : styles.menu}>
      <summary>Download <span aria-hidden="true">▾</span></summary>
      <ul>
        {downloads.map(({ label, href }) => (
          <li key={href}><a href={href}>{label}</a></li>
        ))}
        <li className={styles.soon}>Windows: coming to the Microsoft Store</li>
      </ul>
    </details>
  );
}

export default function DesktopPage() {
  return (
    <main className={`${styles.page} ${mono.variable}`}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Cryzo home">
          <Image src="/cryzo-desktop.svg" alt="" width={34} height={34} />
          <span>cryzo</span>
        </Link>
        <nav aria-label="Desktop">
          <a href="#features">Product</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">Questions</a>
          <a href={source}>GitHub</a>
        </nav>
      </header>

      <section className={styles.hero}>
        <a className={styles.news} href={release}>
          <span>New</span> Cryzo Desktop 0.3.0 for Mac and Linux <span aria-hidden="true">›</span>
        </a>
        <h1>The coding agent that puts your app online</h1>
        <p className={styles.intro}>
          Describe what you want. Cryzo plans it with you, makes the changes you approve, tests it like a person would,
          and publishes it privately in one step. Start free, no API key.
        </p>
        <div className={styles.actions}>
          <DownloadMenu />
          <a className={styles.ghost} href={source}>View on GitHub</a>
        </div>
      </section>

      <section className={styles.cards} aria-label="Products">
        <article className={styles.card}>
          <p className={styles.prompt}>&gt; Build a habit tracker with sign-in and put it online.</p>
          <ol className={styles.trace}>
            <li><span>asks</span> Which habits? Reminders? Who can see it?</li>
            <li><span>builds</span> Each file change approved by you</li>
            <li><span>tests</span> Signs up, adds a habit, fixes a button</li>
            <li><span>ships</span> A private link you can open anywhere</li>
          </ol>
          <h2>Desktop</h2>
          <p>Plan, build, test and publish on macOS and Linux. Windows is coming to the Microsoft Store.</p>
          <DownloadMenu dark />
        </article>
        <article className={styles.card}>
          <div className={styles.phone}>
            <p>Cryzo wants to run</p>
            <code>npm run build</code>
            <div><span>Deny</span><strong>Allow</strong></div>
          </div>
          <h2>Phone</h2>
          <p>Pair once in Settings, then start, steer and approve work from any browser while you&apos;re away.</p>
        </article>
        <article className={styles.card}>
          <div className={styles.site}>
            <p>your-app.cryzo.dev</p>
            <ul><li>Site</li><li>API</li><li>Database</li><li>Sign-in</li></ul>
          </div>
          <h2>Publish</h2>
          <p>Every app gets its own address, database and sign-in, private until you choose to share it.</p>
        </article>
      </section>

      <section id="features" className={styles.section}>
        <h2>What is Cryzo?</h2>
        <p className={styles.lead}>
          Cryzo is a coding agent that runs on your computer and finishes the job: it builds the app, checks it works and
          puts it online. It&apos;s built on <a href="https://opencode.ai">OpenCode</a> and <a href={source}>open source</a>.
        </p>
        <ul className={styles.features}>
          {features.map(({ title, copy }) => (
            <li key={title}><h3>{title}</h3><p>{copy}</p></li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Get started</h2>
        <ol className={styles.start}>
          <li>
            <span>01</span>
            <div><h3>Download</h3><p>For macOS or Linux. Open it and you&apos;re ready.</p><DownloadMenu /></div>
          </li>
          <li>
            <span>02</span>
            <div><h3>Sign in with Google</h3><p>Free DeepSeek and Qwen models, 25 messages a month. No API key, no card.</p></div>
          </li>
          <li>
            <span>03</span>
            <div><h3>Add more models</h3><p>Connect your ChatGPT or Claude plan, add your own keys, or pick a Cryzo plan for every model.</p></div>
          </li>
        </ol>
      </section>

      <section id="pricing" className={styles.section}>
        <h2>Pricing</h2>
        <p className={styles.lead}>Credits are spent by what each message actually costs, so cheaper models go much further.</p>
        <ul className={styles.pricing}>
          {pricing.map(({ name, price, copy }) => (
            <li key={name}><h3>{name}</h3><p className={styles.price}>{price}</p><p>{copy}</p></li>
          ))}
        </ul>
        <p className={styles.note}>Invite a friend: they get 5 credits, and when they subscribe they get 50 more and you get 100.</p>
      </section>

      <section id="faq" className={styles.section}>
        <h2>Questions</h2>
        <ul className={styles.features}>
          {faq.map(({ title, copy }) => (
            <li key={title}><h3>{title}</h3><p>{copy}</p></li>
          ))}
        </ul>
      </section>

      <footer className={styles.footer}>
        <span>© Cryzo · Tenacious Finance LLC</span>
        <nav aria-label="Company">
          <a href={source}>GitHub</a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href={support}>Contact</a>
        </nav>
      </footer>
    </main>
  );
}
