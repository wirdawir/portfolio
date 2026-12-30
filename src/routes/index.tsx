import { createFileRoute, Link } from "@tanstack/react-router";
import { AcademicSite, ProfileLinkPlaceholder, ProfilePortrait } from "@/components/academic-site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wirda Wirdiyana (Yuda) | HCI Researcher" },
      {
        name: "description",
        content:
          "HCI researcher studying technological mediation and generative AI in everyday practice. MSc Uppsala University.",
      },
      { property: "og:title", content: "Wirda Wirdiyana (Yuda) | HCI Researcher" },
      {
        property: "og:description",
        content:
          "HCI researcher studying technological mediation and generative AI in everyday practice. MSc Uppsala University.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <AcademicSite currentPage="/">
      <section className="academic-intro" aria-labelledby="home-title">
        <ProfilePortrait />
        <div className="intro-details">
          <h1 id="home-title">Wirda Wirdiyana (Yuda)</h1>
          <h2 className="intro-role">Human-Computer Interaction Researcher</h2>
          <p className="academic-tagline">
            Human-Centred AI · Technological Mediation · Human-AI Interaction · Qualitative Research
          </p>
          <div className="profile-links" aria-label="Profile links">
            <a href="mailto:wirda.wir@gmail.com">Email</a>
            <span aria-hidden="true">·</span>
            <a href="https://www.linkedin.com/in/wirda-wirdiyana/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <ProfileLinkPlaceholder>ORCID</ProfileLinkPlaceholder>
            <span aria-hidden="true">·</span>
            <ProfileLinkPlaceholder>CV</ProfileLinkPlaceholder>
          </div>
        </div>
      </section>

      <section className="academic-bio" aria-label="Introduction">
        <p>
          I am an HCI researcher with a background in philosophy of science and over five years of
          experience in UX and product research. I investigate how technologies mediate everyday
          practices, shape human agency, and transform how people interact with the world.
        </p>
        <p>
          I hold an MSc in Human-Computer Interaction from Uppsala University, supported by the LPDP
          scholarship. My work bridges philosophical perspectives on technology with empirical
          research and practical experience in designing and evaluating digital products.
        </p>
        <p>
          I am interested in doctoral research and collaborations in HCI, Human-AI Interaction,
          Science and Technology Studies (STS), and related fields.
        </p>
      </section>

      <section className="academic-section" aria-labelledby="research-heading">
        <h2 id="research-heading">Current Research</h2>
        <p>
          My master&apos;s thesis, <em>Reading Through AI</em>, investigates how Google NotebookLM
          mediates university students&apos; academic reading practices. Drawing on Don Ihde&apos;s
          postphenomenology, I conducted qualitative interviews with ten university students and
          analysed their experiences through reflexive thematic analysis.
        </p>
        <p>
          The research explores how AI-supported reading shapes students&apos; engagement with
          academic texts, their interpretation of information, and their relationship with knowledge.
        </p>
      </section>

      <section className="academic-section" aria-labelledby="interests-heading">
        <h2 id="interests-heading">Research Interests</h2>
        <ul className="academic-list">
          <li>Human-AI Interaction</li>
          <li>AI-mediated knowledge practices</li>
          <li>Human agency</li>
        </ul>
        <p>
          I bring philosophical perspectives on technology into empirical HCI research to understand
          how technologies transform people&apos;s experiences and everyday practices.
        </p>
      </section>

      <section className="academic-section" aria-labelledby="applied-heading">
        <h2 id="applied-heading">Applied Research</h2>
        <p>
          My industry research has spanned fintech, education, retail, and AI adoption, including
          work with KoinWorks, Zenius, Erajaya, and NitroCapt.
        </p>
        <p>
          <Link to="/applied-research">Explore my industry research →</Link>
        </p>
      </section>

      <section className="academic-section" aria-labelledby="news-heading">
        <h2 id="news-heading">News &amp; Academic Updates</h2>
        <ul className="academic-list">
          <li>
            <strong>September 2026</strong> — Completed and defended my MSc thesis in Human-Computer
            Interaction at Uppsala University.
          </li>
          <li>
            <strong>January 2026</strong> — Developing a manuscript based on my master&apos;s research on
            AI-mediated academic reading practices.
          </li>
          <li>
            <strong>August 2025</strong> — Conducted organisational research on AI literacy and
            adoption at NitroCapt, Sweden.
          </li>
        </ul>
      </section>

      <section className="academic-section" aria-labelledby="writing-heading">
        <h2 id="writing-heading">Selected Writing</h2>
        <ul className="academic-list">
          <li>
            <ProfileLinkPlaceholder>
              <em>Reading Through AI: How Google NotebookLM Mediates University Students'
Academic Reading Practices</em>
            </ProfileLinkPlaceholder>{" "}
            <span className="writing-venue">· MSSc thesis, Uppsala University, 2026</span>
          </li>
          <li>
            <ProfileLinkPlaceholder>
              <em>Interpretation of Digital Money Through the Hermeneutics of Paul Ricoeur.</em>
            </ProfileLinkPlaceholder>{" "}
            <span className="writing-venue">· BA thesis, University of Indonesia, 2019</span>
          </li>
        </ul>
        <p className="academic-section">
          <Link to="/research">View Academic Research →</Link>
        </p>
      </section>

      <section className="academic-section" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <p>
          I welcome conversations about doctoral research opportunities, academic collaborations,
          and projects related to Human-Computer Interaction, Human-AI Interaction, and qualitative
          technology research.
        </p>
        <p>
          For professional enquiries and collaborations, please reach me at{" "}
          <a href="mailto:wirda.wir@gmail.com">wirda.wir@gmail.com</a>.
        </p>
      </section>
    </AcademicSite>
  );
}
