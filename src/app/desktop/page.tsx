import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./desktop.module.css";

export const metadata: Metadata = {
  title: "Cryzo Desktop — Early access",
  description: "Work in your own codebase with an AI coding agent, a built-in browser, and approval controls.",
  alternates: { canonical: "https://www.cryzo.me/desktop" },
  icons: { icon: "/cryzo-desktop.svg" },
};

const source = "https://github.com/jlois552-ui/cryzo-desktop/tree/cryzo-native";
const support = "mailto:lloyd.ebnchenge@gmail.com";
const earlyAccess = `${support}?subject=Cryzo%20Desktop%20early%20access&body=Platform%20and%20version%3A%20%0AWhat%20I%20want%20to%20build%3A%20`;

const releases = [
  { platform: "Windows", channel: "Microsoft Store · x64", status: "Certification pending" },
  { platform: "macOS", channel: "Signed disk image · Apple silicon", status: "Notarization and testing pending" },
  { platform: "Linux", channel: "AppImage and .deb · x64", status: "Ubuntu testing pending" },
];

const steps = [
  {
    title: "Install and sign in",
    copy: "Request access with your OS and version. When your platform is ready, use the installer shared with your invitation. Open Cryzo and connect Cryzo Free with Google from Settings → Providers.",
  },
  {
    title: "Open a folder and start with Plan",
    copy: "Choose a local project folder. Ask Cryzo to inspect it in Plan, then switch to Build when you're ready for changes. Review commands and file edits when Cryzo requests approval.",
  },
  {
    title: "Preview and keep working in the same chat",
    copy: "Start your project and open its local URL in the Browser tab. You can switch models in the same chat for the next turn. Long chats can exceed a model’s context window, so restate any older detail essential to the task.",
  },
  {
    title: "Choose how to pay for model use",
    copy: "Cryzo Free includes limited managed usage with Qwen and DeepSeek. If you prefer your own provider account, connect a supported API key in Settings → Providers. Your provider bills those requests directly.",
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
          <a href="#platforms">Platforms</a>
          <a href="#models">Models</a>
          <a href="#quickstart">Quickstart</a>
          <a href={source}>GitHub <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>Desktop early access</p>
          <h1>Build in your own codebase.</h1>
          <p className={styles.intro}>
            Give Cryzo a project folder and a task. Review the edits, run the project, and try it in the built-in browser.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href={earlyAccess}>Request early access <span aria-hidden="true">↗</span></a>
            <a className={styles.secondary} href="#quickstart">Read the quickstart</a>
          </div>
        </div>
        <aside className={styles.example} aria-label="Example coding task">
          <p className={styles.exampleLabel}>Example task</p>
          <p className={styles.prompt}>“Fix the mobile nav, run the app, and show me the result.”</p>
          <ol>
            <li><span>01</span><div><strong>Open the project</strong><br />Cryzo reads the files in your workspace.</div></li>
            <li><span>02</span><div><strong>Review the changes</strong><br />Check the diff and approve the commands.</div></li>
            <li><span>03</span><div><strong>Try the result</strong><br />Open the local preview beside the conversation.</div></li>
          </ol>
        </aside>
      </section>

      <section id="platforms" className={styles.section}>
        <h2>Platform availability</h2>
        <p>Public downloads will appear here as each build clears its release checks.</p>
        <dl className={styles.platforms}>
          {releases.map(({ platform, channel, status }) => (
            <div key={platform}>
              <dt>{platform}</dt>
              <dd>{channel}</dd>
              <dd className={styles.status}>{status}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="models" className={styles.section}>
        <h2>Choose how you connect</h2>
        <dl className={styles.modelOptions}>
          <div>
            <dt>Cryzo-managed models</dt>
            <dd>Sign in to Cryzo for limited free usage with Qwen and DeepSeek.</dd>
          </div>
          <div>
            <dt>Your own API key</dt>
            <dd>Connect OpenAI, Anthropic, or Google in Settings → Providers. Usage goes on your provider’s account.</dd>
          </div>
        </dl>
      </section>

      <section id="quickstart" className={styles.section}>
        <h2>Quickstart</h2>
        <ol className={styles.steps}>
          {steps.map(({ title, copy }) => (
            <li key={title}><h3>{title}</h3><p>{copy}</p></li>
          ))}
        </ol>
        <div className={styles.actions}>
          <a className={styles.secondary} href="https://github.com/jlois552-ui/cryzo-desktop/blob/cryzo-native/native/README.md#run">Build from source <span aria-hidden="true">↗</span></a>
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
