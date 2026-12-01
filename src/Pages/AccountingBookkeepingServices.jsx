import { Calculator, FileSpreadsheet, ReceiptText, ChartNoAxesCombined, CheckCircle2 } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import CTA from "../components/CTA";
import "./service-pages.css";

const services = [
  { icon: Calculator, title: "Bookkeeping Support", text: "Organize and maintain financial records so your business information stays structured and easier to review." },
  { icon: FileSpreadsheet, title: "Financial Record Management", text: "Support the organization of income, expenses, invoices, and other business transactions." },
  { icon: ReceiptText, title: "Invoice & Expense Tracking", text: "Help monitor invoices, expense records, and transaction documentation for improved financial visibility." },
  { icon: ChartNoAxesCombined, title: "Reports & Reconciliation Support", text: "Prepare organized summaries and support reconciliation workflows based on the information provided." },
];

const process = [
  "Understand your business and accounting workflow",
  "Collect and organize required financial records",
  "Record transactions and review documentation",
  "Prepare summaries and identify follow-up items",
];

export default function AccountingBookkeepingServices() {
  return (
    <>
      <section className="service-hero service-hero--accounting">
        <div className="container service-hero__content">
          <span className="eyebrow">CLARITY FOR YOUR BUSINESS FINANCES</span>
          <h1>Accounting & Bookkeeping Services</h1>
          <p>Keep your financial records organized with practical bookkeeping and accounting support designed around your business workflow.</p>
          <a href="#accounting-services" className="btn btn--primary">Explore Accounting Services</a>
        </div>
        <div className="service-orb service-orb--one" />
        <div className="service-orb service-orb--two" />
      </section>

      <section className="section" id="accounting-services">
        <div className="container">
          <SectionTitle eyebrow="FINANCIAL SUPPORT" title="Organized records. Better business visibility." text="We help businesses manage financial information in a structured way, supporting clearer records and smoother operations." />
          <div className="service-card-grid">
            {services.map(({ icon: Icon, title, text }) => (
              <article className="premium-service-card" key={title}>
                <div className="service-icon"><Icon size={25} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container service-split">
          <div>
            <span className="eyebrow">STRUCTURED WORKFLOW</span>
            <h2>Financial information you can work with</h2>
            <p>Our process focuses on organization, consistency, and clear communication throughout the bookkeeping workflow.</p>
            <ul className="service-check-list">
              {process.map((item) => <li key={item}><CheckCircle2 size={19} />{item}</li>)}
            </ul>
          </div>
          <div className="service-visual service-visual--accounting"><Calculator size={54} /><span>Organized records to support informed decisions.</span></div>
        </div>
      </section>
      <CTA />
    </>
  );
}
