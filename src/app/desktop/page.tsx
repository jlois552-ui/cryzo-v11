import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./desktop.module.css";

export const metadata: Metadata = {
  title: "Cryzo Desktop — Describe it. Cryzo builds it.",
  description:
    "A coding agent on your own computer. It plans with you, makes the changes you approve, tests your app, and publishes it privately in one step. Free to start, no API key.",
  alternates: { canonical: "https://www.cryzo.me/desktop" },
  icons: { icon: "/cryzo-desktop.svg" },
};

const source = "https://github.com/jlois552-ui/cryzo-desktop";
const support = "mailto:lloyd.ebnchenge@gmail.com";
const earlyAccess = `${support}?subject=Cryzo%20Desktop%20early%20access&body=Platform%20and%20version%3A%20%0AWhat%20I%20want%20to%20build%3A%20`;

const latest = `${source}/releases/latest/download`;

const releases = [
  {
    platform: "macOS",
    channel: "Apple silicon and Intel · signed and notarized",
    downloads: [{ label: "Mac", href: `${latest}/Cryzo-Desktop-macOS.dmg` }],
  },
  {
    platform: "Windows",
    channel: "Windows 10 and 11 · x64",
    downloads: [{ label: "Windows", href: `${latest}/Cryzo-Desktop-Windows-x64-setup.exe` }],
    status: "Not code-signed yet: if SmartScreen warns, choose More info, then Run anyway. Microsoft Store version coming soon.",
  },
  {
    platform: "Linux",
    channel: "x64",
    downloads: [
      { label: ".deb for Ubuntu and Debian", href: `${latest}/Cryzo-Desktop-Linux-x64.deb` },
      { label: "AppImage", href: `${latest}/Cryzo-Desktop-Linux-x64.AppImage` },
    ],
  },
];

const steps = [
  {
    title: "Plan together",
    copy: "Say what you want. Cryzo reads your project and asks about the choices that matter, in a card you click. Then it shows the plan.",
  },
  {
    title: "Build with approvals",
    copy: "Every file change and command waits for your OK. Turn on Full access for a project when you trust it; it still asks before touching your other accounts.",
  },
  {
    title: "Test and publish",
    copy: "Cryzo clicks through your app in its own browser and fixes what breaks. Then it puts the app online at its own address, private until you share it.",
  },
];

const different = [
  {
    title: "Publish in one step",
    copy: "Every app gets its own address, database and sign-in, like ChatGPT Sites. Private until you choose to share it.",
  },
  {
    title: "Free models, no key",
    copy: "Sign in with Google for 25 free messages a month on DeepSeek and Qwen.",
  },
  {
    title: "Your plans work here",
    copy: "Use the ChatGPT or Claude plan you already pay for, or your own API keys. Cryzo doesn't charge for those.",
  },
  {
    title: "It can use your computer",
    copy: "When you ask, Cryzo drives other apps, with a small “Cryzo is typing” pill and a Stop button.",
  },
  {
    title: "Keep going from your phone",
    copy: "Pair once in Settings and continue the conversation from any browser.",
  },
  {
    title: "Bring your history",
    copy: "Import your Claude Code and Codex chats and pick up where you left off.",
  },
];

const faq = [
  {
    title: "Do I need to know how to code?",
    copy: "No, but it helps to read the plan. You approve each change and command, and you can ask Cryzo to explain anything.",
  },
  {
    title: "Is my code private?",
    copy: "Your files stay on your computer. The model you pick sees what the agent reads for your request. Keys stay in your system's credential store.",
  },
  {
    title: "Do I need an API key?",
    copy: "No. Sign in with Google for the free models, or connect your ChatGPT or Claude plan.",
  },
  {
    title: "Is it open source?",
    copy: "Yes, Apache 2.0 on GitHub, built on OpenCode.",
  },
];

export default function DesktopPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/">
          <Image src="/cryzo-desktop.svg" alt="" width={38} height={38} />
          <span>Cryzo <span className={styles.brandDetail}>Desktop</span></span>
        </Link>
        <nav aria-label="Desktop">
          <a href="#quickstart">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#platforms">Platforms</a>
          <a href={source}>GitHub <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>Desktop early access · free to start</p>
          <h1>Describe it. Cryzo builds it, runs it, and puts it online.</h1>
          <p className={styles.intro}>
            A coding agent on your own computer. It plans with you, makes the changes you approve, tests your app like a
            person would, and publishes it privately in one step.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href={earlyAccess}>Request early access <span aria-hidden="true">→</span></a>
            <a className={styles.secondary} href="#quickstart">See how it works</a>
          </div>
        </div>
        <aside className={styles.example} aria-label="Example request">
          <p className={styles.exampleLabel}>Example</p>
          <p className={styles.prompt}>“Build a habit tracker with sign-in and put it online.”</p>
          <ol>
            <li><span>01</span><div><strong>It asks first</strong><br />Which habits, reminders or not, who can see it.</div></li>
            <li><span>02</span><div><strong>You approve the work</strong><br />Each change and command waits for your OK.</div></li>
            <li><span>03</span><div><strong>It tests and publishes</strong><br />A private link you can open on your phone.</div></li>
          </ol>
        </aside>
      </section>

      <section id="quickstart" className={styles.section}>
        <h2>How it works</h2>
        <ol className={styles.steps}>
          {steps.map(({ title, copy }) => (
            <li key={title}><h3>{title}</h3><p>{copy}</p></li>
          ))}
        </ol>
      </section>

      <section className={styles.section}>
        <h2>What only Cryzo does</h2>
        <ol className={styles.steps}>
          {different.map(({ title, copy }) => (
            <li key={title}><h3>{title}</h3><p>{copy}</p></li>
          ))}
        </ol>
      </section>

      <section id="pricing" className={styles.section}>
        <h2>Pricing</h2>
        <p>Credits are spent by what each message actually costs, so cheaper models go much further.</p>
        <dl className={styles.modelOptions}>
          <div>
            <dt>Free · $0</dt>
            <dd>DeepSeek and Qwen, 25 messages a month. No API key.</dd>
          </div>
          <div>
            <dt>Starter · $20/month</dt>
            <dd>Every model, including Claude, GPT, Gemini and Kimi. 100 credits: about 300 DeepSeek or 15 Claude Opus messages.</dd>
          </div>
          <div>
            <dt>Builder, Pro, Elite · $50 to $200/month</dt>
            <dd>250, 500 or 1,200 credits a month for bigger projects.</dd>
          </div>
          <div>
            <dt>Your own plan or keys</dt>
            <dd>Connect your ChatGPT or Claude plan, or an API key. Your provider bills you directly.</dd>
          </div>
        </dl>
        <p>Invite a friend: they get 5 credits, and when they subscribe they get 50 more and you get 100.</p>
      </section>

      <section id="platforms" className={styles.section}>
        <h2>Platforms</h2>
        <p>Free to download. Sign in with Google to start, or use your own API key.</p>
        <dl className={styles.platforms}>
          {releases.map(({ platform, channel, status, downloads }) => (
            <div key={platform}>
              <dt>{platform}</dt>
              <dd>{channel}</dd>
              {downloads.map(({ label, href }) => (
                <dd key={href}><a href={href}>Download for {label}</a></dd>
              ))}
              {status && <dd className={styles.status}>{status}</dd>}
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section}>
        <h2>Questions</h2>
        <ol className={styles.steps}>
          {faq.map(({ title, copy }) => (
            <li key={title}><h3>{title}</h3><p>{copy}</p></li>
          ))}
        </ol>
        <div className={styles.actions}>
          <a className={styles.secondary} href={source}>Source on GitHub <span aria-hidden="true">↗</span></a>
          <a className={styles.secondary} href={support}>Get support <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>Cryzo · Tenacious Finance LLC</span>
        <nav aria-label="Company">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href={support}>Contact</a>
        </nav>
      </footer>
    </main>
  );
}
