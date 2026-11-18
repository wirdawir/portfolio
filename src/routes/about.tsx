import { createFileRoute } from "@tanstack/react-router";
import { AcademicSite, ProfilePortrait, ProfileLinkPlaceholder } from "@/components/academic-site";

const pageDescription =
  "Wirda Wirdiyana's education, research experience and background in Indonesia and Sweden.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Wirda Wirdiyana" },
      { name: "description", content: pageDescription },
      { property: "og:title", content: "About | Wirda Wirdiyana" },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <AcademicSite currentPage="/about">
      <ProfilePortrait />
      <div className="about-copy">
        <h1>About</h1>
        <p>
          I grew up in Indonesia and studied philosophy of science at the University of Indonesia,
          where my BA thesis read digital money through Ricoeur&apos;s hermeneutics.
        </p>
        <p>
          I then spent five years in industry research, from market research at Kadence International
          to leading product research at KoinWorks, before moving to Sweden for an MSc in
          Human-Computer Interaction at Uppsala University on an LPDP scholarship.
        </p>
        <p>I am based in Uppsala. Languages: Indonesian (native), English (fluent), Swedish (A2).</p>
      </div>

      <section className="academic-section" aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <dl className="cv-list">
          <div className="cv-row">
            <dt className="cv-date">2024 to 2026</dt>
            <dd>MSc Human-Computer Interaction, Uppsala University</dd>
          </div>
          <div className="cv-row">
            <dt className="cv-date">2014 to 2019</dt>
            <dd>BA Philosophy of Science, University of Indonesia</dd>
          </div>
        </dl>
      </section>

      <section className="academic-section" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Experience</h2>
        <dl className="cv-list">
          <div className="cv-row">
            <dt className="cv-date">2026</dt>
            <dd>Master&apos;s thesis researcher, Uppsala University</dd>
          </div>
          <div className="cv-row">
            <dt className="cv-date">2025</dt>
            <dd>Research consultant (AI adoption), NitroCapt, Uppsala</dd>
          </div>
          <div className="cv-row">
            <dt className="cv-date">2022 to 2024</dt>
            <dd>Lead Product Researcher, KoinWorks, Jakarta</dd>
          </div>
          <div className="cv-row">
            <dt className="cv-date">2021 to 2022</dt>
            <dd>Senior Product Researcher, Zenius Education, Jakarta</dd>
          </div>
          <div className="cv-row">
            <dt className="cv-date">2020 to 2021</dt>
            <dd>UX Researcher, Erajaya Group, Jakarta</dd>
          </div>
          <div className="cv-row">
            <dt className="cv-date">2019 to 2020</dt>
            <dd>Qualitative Research Executive, Kadence International, Jakarta</dd>
          </div>
        </dl>
      </section>

      <p className="research-writing-link">
        <ProfileLinkPlaceholder>Download full CV (PDF)</ProfileLinkPlaceholder>
      </p>
    </AcademicSite>
  );
}