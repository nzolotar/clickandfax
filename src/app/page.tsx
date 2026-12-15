import { ArrowDown, ArrowRight, Check, Clock3, FileCheck2, FileUp, LockKeyhole, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import { FaxForm } from "@/components/fax-form";

const steps = [
  { icon: FileUp, title: "Upload your document", description: "Choose a PDF from your device. We’ll check it right here in your browser." },
  { icon: Smartphone, title: "Enter the fax number", description: "Add a US destination number and we’ll format it as you type." },
  { icon: FileCheck2, title: "Send and track delivery", description: "Delivery tracking is coming soon. We’ll let you know when it’s ready." },
];

const faqs = [
  { question: "How does online faxing work?", answer: "Online faxing turns a document into a fax and sends it to a traditional fax number over a secure fax network. ClickAndFax is preparing this service; delivery is not available yet." },
  { question: "What file formats are supported?", answer: "PDF is supported for document preparation. We accept PDF files up to 10 MB, and the file stays in your browser." },
  { question: "Can I fax without a fax machine?", answer: "That’s the idea. ClickAndFax is being built to let you prepare a fax from your phone or computer without owning a fax machine." },
  { question: "How will I know my fax was delivered?", answer: "Delivery status and tracking are planned for a future release. We won’t claim a fax was sent or delivered until real delivery is available." },
  { question: "Are my documents secure?", answer: "Your selected PDF is processed locally in your browser and is not uploaded or stored. Please don’t include sensitive information in this preview." },
];

function Brand({ footer = false }: { footer?: boolean }) {
  return <a className={`brand${footer ? " brand-footer" : ""}`} href="#top" aria-label="ClickAndFax home"><span className="brand-mark"><span /></span><span>click<span className="brand-and">&</span>fax</span></a>;
}

function SiteHeader() {
  return <header className="site-header"><div className="container header-inner"><Brand /><nav className="desktop-nav" aria-label="Main navigation"><a href="#how-it-works">How It Works</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></nav><a className="sign-in" href="mailto:hello@clickandfax.com?subject=ClickAndFax%20account">Sign In <ArrowRight aria-hidden="true" /></a><a className="mobile-send" href="#send-fax">Send a Fax</a></div></header>;
}

function FaqSection() {
  return <section className="faq-section section" id="faq"><div className="container faq-layout"><div className="section-intro"><p className="eyebrow">GOOD TO KNOW</p><h2>Questions, answered.</h2><p>Everything you need to know about sending a fax online.</p></div><div className="faq-list">{faqs.map((item) => <details className="faq-item" key={item.question}><summary>{item.question}<span className="faq-plus" aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></div></section>;
}

function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-main"><div><Brand footer /><p>Upload. Click. Fax. Done.</p></div><nav aria-label="Footer navigation"><a href="#privacy">Privacy Policy</a><a href="#terms">Terms of Service</a><a href="mailto:hello@clickandfax.com">Contact</a></nav></div><div className="container footer-legal"><p id="privacy"><strong>Privacy Policy coming soon.</strong> This preview checks PDFs in your browser and does not upload or store them.</p><p id="terms"><strong>Terms of Service coming soon.</strong> Fax delivery is unavailable; do not rely on this preview for time-sensitive documents.</p></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} ClickAndFax</span><span>Simple, secure faxing — coming soon.</span></div></footer>;
}

export default function HomePage() {
  return <><SiteHeader /><main id="top"><section className="hero"><div className="container hero-grid"><div className="hero-copy"><div className="availability"><span className="availability-dot" /> A simpler way to fax</div><h1>Send a Fax Online <span>in Seconds</span></h1><p className="hero-lede">No fax machine. No complicated setup. Just upload your document and send.</p><div className="hero-actions"><a className="primary-button" href="#send-fax">Send a Fax <ArrowRight aria-hidden="true" /></a><a className="secondary-link" href="#how-it-works">See How It Works <ArrowDown aria-hidden="true" /></a></div><div className="trust-row"><span><LockKeyhole aria-hidden="true" /> Private by design</span><span><Check aria-hidden="true" /> No account needed</span></div></div><div className="form-wrap"><FaxForm /></div></div><div className="hero-bottom container"><span>Upload. Click. Fax. Done.</span><span className="hero-rule" /><span>Fax delivery is coming soon</span></div></section>

    <section className="how-section section" id="how-it-works"><div className="container"><div className="section-intro centered"><p className="eyebrow">HOW IT WORKS</p><h2>Three steps. That’s it.</h2><p>Everything you need, nothing you don’t.</p></div><div className="steps-grid">{steps.map(({ icon: Icon, title, description }, index) => <article className="step-card" key={title}><div className="step-card-top"><span className="step-icon"><Icon aria-hidden="true" /></span><span className="step-index">0{index + 1}</span></div><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>

    <section className="promise-band"><div className="container promise-inner"><span className="promise-icon"><ShieldCheck aria-hidden="true" /></span><div><p className="eyebrow">BUILT WITH CARE</p><h2>Your documents stay yours.</h2><p>Files are checked on your device and never uploaded. No storage, no surprises.</p></div><div className="promise-points"><span><Check aria-hidden="true" /> Local document checks</span><span><Check aria-hidden="true" /> No payment details</span><span><Check aria-hidden="true" /> No delivery claims</span></div></div></section>

    <section className="pricing-section section" id="pricing"><div className="container pricing-inner"><div className="section-intro"><p className="eyebrow">STRAIGHTFORWARD PRICING</p><h2>Clear pricing.<br />When we’re ready.</h2><p>We’re working on a fair, simple way to pay for the faxes you send. No made-up numbers, no surprises.</p></div><div className="pricing-card"><div className="pricing-card-top"><span className="pricing-icon"><Sparkles aria-hidden="true" /></span><span className="soon-pill"><span /> Coming soon</span></div><h3>Pay as you fax</h3><p>Pricing details will be shared before fax delivery launches.</p><div className="pricing-divider"/><div className="pricing-foot"><Clock3 aria-hidden="true" /> Not available yet</div></div></div></section>

    <FaqSection />
    <section className="final-cta"><div className="container final-cta-inner"><div><p className="eyebrow">LESS HASSLE, MORE DONE</p><h2>Ready when faxing is.</h2><p>Get your document ready now. Delivery is coming soon.</p></div><a className="primary-button" href="#send-fax">Prepare a fax <ArrowRight aria-hidden="true" /></a></div></section>
  </main><SiteFooter /></>;
}
