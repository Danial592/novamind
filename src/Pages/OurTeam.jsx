import { Mail } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import CTA from "../components/CTA";
import "./faq-team.css";

const teamMembers = [
  {
    name: "Replace With Name",
    role: "Founder & Managing Director",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85",
    bio: "Leading strategy, client relationships, and the long-term vision of NovaMind SMC.",
  },
  {
    name: "Replace With Name",
    role: "Digital Marketing Specialist",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85",
    bio: "Focused on digital campaigns, content planning, SEO, and measurable online growth.",
  },
  {
    name: "Replace With Name",
    role: "Web Development Specialist",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
    bio: "Creating responsive, user-friendly websites and digital experiences for businesses.",
  },
  {
    name: "Replace With Name",
    role: "Training & Client Support",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=85",
    bio: "Supporting learners and clients with communication, guidance, and practical solutions.",
  },
];

export default function OurTeam() {
  return (
    <>
      <section className="newpage-hero team-hero">
        <div className="container">
          <span className="eyebrow">MEET THE PEOPLE</span>

          <h1>Our Team</h1>

          <p>
            Meet the creative, technical, and strategic people working
            together to build better digital experiences.
          </p>
        </div>
      </section>

      <section className="section team-intro">
        <div className="container">
          <SectionTitle
            eyebrow="ONE TEAM. ONE VISION."
            title="People behind the work"
            text="Our team combines creativity, technology, marketing knowledge, and client-focused support."
          />

          <div className="team-grid">
            {teamMembers.map((member) => (
              <article
                className="team-card"
                key={`${member.name}-${member.role}`}
              >
                <div className="team-image-wrap">
                  <img
                    src={member.image}
                    alt={member.role}
                    className="team-image"
                    loading="lazy"
                  />

                  <div className="team-socials">
                    <a href="#" aria-label={`${member.name} LinkedIn profile`}>
  <span style={{ fontWeight: 800, fontSize: "14px" }}>in</span>
</a>

                    <a
                      href="mailto:info@novamindsmc.com"
                      aria-label={`Email ${member.name}`}
                    >
                      <Mail size={17} />
                    </a>
                  </div>
                </div>

                <div className="team-card-body">
                  <span className="team-role">{member.role}</span>

                  <h3>{member.name}</h3>

                  <p>{member.bio}</p>

                  <a
                    className="team-link"
                    href="mailto:info@novamindsmc.com"
                  >
                    Connect with us
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="team-values">
            <div>
              <span className="team-value-number">01</span>

              <h3>Collaboration</h3>

              <p>
                We combine different skills and perspectives in every project.
              </p>
            </div>

            <div>
              <span className="team-value-number">02</span>

              <h3>Continuous Learning</h3>

              <p>
                We keep improving our knowledge to support modern digital
                needs.
              </p>
            </div>

            <div>
              <span className="team-value-number">03</span>

              <h3>Client Focus</h3>

              <p>
                We build solutions around your goals and requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}