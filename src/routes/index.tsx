import { createFileRoute, Link } from "@tanstack/react-router";
import { AcademicSite, ProfileLinkPlaceholder } from "@/components/academic-site";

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
        <div className="portrait-placeholder" role="img" aria-label="Portrait photo not provided">
          Photo
        </div>
        <div className="intro-details">
          <h1 id="home-title">Wirda Wirdiyana (Yuda)</h1>
          <p className="academic-tagline">
            HCI · Technological mediation · Generative AI · Qualitative methods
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

      <p className="academic-bio">
        I am an HCI researcher with a background in philosophy of science and five years of industry
        user research. I study <strong>how technologies mediate everyday practices</strong>, from
        managing money to reading with generative AI. I hold an{" "}
        <strong>MSc in Human-Computer Interaction from Uppsala University</strong>, where I was an
        LPDP scholar, and I am <strong>seeking a PhD position</strong> in HCI, STS or related fields.
      </p>

      <section className="academic-section" aria-labelledby="research-heading">
        <h2 id="research-heading">Current research</h2>
        <p>
          My MSc thesis, <em>Reading Through AI</em>, examines how Google NotebookLM mediates
          university students' academic reading. Drawing on Ihde's postphenomenology and a reflexive
          thematic analysis of interviews with ten students, I <strong>[main finding to add]</strong>.
        </p>
        <p>
          I am now interested in how AI tools reshape human agency and autonomy in study and work,
          and in bringing philosophical frameworks into conversation with empirical qualitative
          research. Before academia, I led user research in fintech, edtech and retail in Indonesia,
          and that work still shapes how I study technology in everyday life.
        </p>
      </section>

      <section className="academic-section" aria-labelledby="news-heading">
        <h2 id="news-heading">News</h2>
        <ul className="academic-list">
          <li>
            <strong>Aug 2026 · Uppsala University</strong>: Defended my MSc thesis, <em>Reading
            Through AI</em>.
          </li>
          <li>
            <strong>2026</strong>: Preparing a manuscript based on the thesis with{" "}
            <strong>[supervisor name]</strong>.
          </li>
          <li>
            <strong>Aug 2025 · NitroCapt</strong>: Research consultancy on AI literacy and adoption.
          </li>
        </ul>
      </section>

      <section className="academic-section" aria-labelledby="writing-heading">
        <h2 id="writing-heading">Selected writing</h2>
        <ul className="academic-list">
          <li>
            <ProfileLinkPlaceholder>
              <em>Reading Through AI</em>
            </ProfileLinkPlaceholder>{" "}
            <span className="writing-venue">· MSc thesis, Uppsala University, 2026</span>
          </li>
          <li>
            <ProfileLinkPlaceholder>
              <em>[BA thesis title]</em>
            </ProfileLinkPlaceholder>{" "}
            <span className="writing-venue">· BA thesis, University of Indonesia, 2019</span>
          </li>
        </ul>
        <p className="academic-section">
          <Link to="/writing-talks">View all writing and talks →</Link>
        </p>
      </section>

      <section className="academic-section" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <p>
          The best way to reach me is by email at <a href="mailto:wirda.wir@gmail.com">wirda.wir@gmail.com</a>.
          I am happy to talk about PhD opportunities, research collaborations and qualitative HCI.
        </p>
      </section>
    </AcademicSite>
  );
}
