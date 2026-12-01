import { useMemo, useState } from "react";
import {
  ChevronDown,
  Search,
  MessageCircleQuestion,
  BriefcaseBusiness,
  GraduationCap,
  CreditCard,
  Code2,
  Headphones,
} from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import CTA from "../components/CTA";
import "./faq-team.css";

const categories = [
  { id: "general", label: "General", icon: MessageCircleQuestion },
  { id: "services", label: "Services", icon: BriefcaseBusiness },
  { id: "courses", label: "Courses", icon: GraduationCap },
  { id: "pricing", label: "Pricing & Payments", icon: CreditCard },
  { id: "web", label: "Web Development", icon: Code2 },
  { id: "support", label: "Support", icon: Headphones },
];

const questions = [
  {
    category: "general",
    question: "What does NovaMind SMC offer?",
    answer:
      "NovaMind SMC provides website development, digital marketing, SEO, social media marketing, advertising support, and professional learning opportunities.",
  },
  {
    category: "general",
    question: "How can I contact NovaMind?",
    answer:
      "You can contact NovaMind through the website contact form, email, phone, or the communication channel listed on your official website.",
  },
  {
    category: "services",
    question: "Can you create a website for my business?",
    answer:
      "Yes. Share your business goals, required pages, features, and design preferences so our team can suggest a suitable website solution.",
  },
  {
    category: "services",
    question: "Do you provide digital marketing services?",
    answer:
      "Yes. Services may include SEO, social media strategy, Meta Ads, Google Ads, content planning, and campaign optimization.",
  },
  {
    category: "courses",
    question: "Who can join the digital marketing course?",
    answer:
      "Beginners, students, freelancers, business owners, and professionals can explore the course according to their learning goals.",
  },
  {
    category: "courses",
    question: "Do I need previous experience?",
    answer:
      "Previous experience is not necessarily required for beginner-level learning. Confirm the current prerequisites with the NovaMind team.",
  },
  {
    category: "pricing",
    question: "How do I receive a project quotation?",
    answer:
      "Send your requirements through the contact page. Our team can review the scope, timeline, features, and prepare a quotation.",
  },
  {
    category: "pricing",
    question: "Are payment plans available?",
    answer:
      "Payment terms depend on the selected project or course. Contact the team for current payment options.",
  },
  {
    category: "web",
    question: "Do you provide WordPress website development?",
    answer:
      "Yes. WordPress projects can include responsive pages, business sections, contact forms, basic SEO setup, and other requested features.",
  },
  {
    category: "web",
    question: "Will my website be mobile-friendly?",
    answer:
      "Responsive design is part of the development process, with layouts reviewed for desktop, tablet, and mobile screens.",
  },
  {
    category: "support",
    question: "Do you offer website maintenance?",
    answer:
      "Maintenance can be discussed according to your needs, including updates, content changes, troubleshooting, and improvements.",
  },
  {
    category: "support",
    question: "How quickly will I receive a response?",
    answer:
      "Response time depends on the communication channel and request type. Provide clear project details for a faster review.",
  },
];

export default function FAQ() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(null);

  const filteredQuestions = useMemo(() => {
    return questions.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const text = `${item.question} ${item.answer}`.toLowerCase();
      return matchesCategory && text.includes(search.toLowerCase());
    });
  }, [category, search]);

  return (
    <>
      <section className="newpage-hero faq-hero">
        <div className="container">
          <span className="eyebrow">HELP CENTER</span>
          <h1>Frequently Asked Questions</h1>
          <p>
            Find helpful answers about NovaMind services, courses, pricing,
            website development, and support.
          </p>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container">
          <SectionTitle
            eyebrow="FIND YOUR ANSWER"
            title="How can we help you?"
            text="Select a category or search your question."
          />

          <div className="faq-search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search your question..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search FAQs"
            />
          </div>

          <div className="faq-layout">
            <aside className="faq-categories" aria-label="FAQ categories">
              <button
                className={`faq-category ${category === "all" ? "is-active" : ""}`}
                onClick={() => {
                  setCategory("all");
                  setOpen(null);
                }}
              >
                <MessageCircleQuestion size={19} />
                All Questions
              </button>

              {categories.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`faq-category ${category === item.id ? "is-active" : ""}`}
                    onClick={() => {
                      setCategory(item.id);
                      setOpen(null);
                    }}
                  >
                    <Icon size={19} />
                    {item.label}
                  </button>
                );
              })}
            </aside>

            <div className="faq-list">
              {filteredQuestions.length ? (
                filteredQuestions.map((item, index) => {
                  const id = `${item.category}-${index}`;
                  const isOpen = open === id;

                  return (
                    <article className={`faq-item ${isOpen ? "is-open" : ""}`} key={id}>
                      <button
                        className="faq-question"
                        onClick={() => setOpen(isOpen ? null : id)}
                        aria-expanded={isOpen}
                      >
                        <span>{item.question}</span>
                        <ChevronDown size={20} />
                      </button>

                      <div className="faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    </article>
                  );
                })
              ) : (
                <div className="faq-empty">
                  <h3>No matching questions found</h3>
                  <p>Try another keyword or category.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
