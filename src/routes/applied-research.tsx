import { createFileRoute } from "@tanstack/react-router";
import { AcademicSite } from "@/components/academic-site";

const pageDescription =
  "Five years of user research across fintech, edtech, retail and market research in Indonesia, by Wirda Wirdiyana.";

export const Route = createFileRoute("/applied-research")({
  head: () => ({
    meta: [
      { title: "Industry Research | Wirda Wirdiyana" },
      { name: "description", content: pageDescription },
      { property: "og:title", content: "Industry Research | Wirda Wirdiyana" },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AppliedResearchPage,
});

function AppliedResearchPage() {
  return (
    <AcademicSite currentPage="/applied-research">
      <h1>Industry Research</h1>
      <p className="research-tagline">
        Five years of user research in fintech, edtech, retail and market research in Indonesia.
      </p>
      <p>
        Before moving into academic research, I led research that shaped product decisions upstream
        of design: what to build, for whom, and in what order.
      </p>

      <section className="academic-section" aria-labelledby="how-i-work-heading">
        <h2 id="how-i-work-heading">How I work</h2>
        <div className="research-idea">
          <h3><strong>Starting from the decision.</strong></h3>
          <p>
            I scope studies around the product decision they need to inform, aligning objectives with
            stakeholders before choosing methods.
          </p>
        </div>
        <div className="research-idea">
          <h3><strong>Matching methods to the question.</strong></h3>
          <p>
            I combine in-depth interviews, focus groups, ethnography, usability testing and surveys,
            and triangulate qualitative and quantitative data.
          </p>
        </div>
        <div className="research-idea">
          <h3><strong>Building research capacity.</strong></h3>
          <p>
            As Lead Product Researcher at KoinWorks, I led five studies and supervised six more run
            by other researchers.
          </p>
        </div>
        <div className="research-idea">
          <h3><strong>Leaving reusable outputs.</strong></h3>
          <p>
            Personas, segmentation models and behavioural maps that teams kept using after the study
            ended.
          </p>
        </div>
      </section>

      <section className="academic-section" aria-labelledby="selected-areas-heading">
        <h2 id="selected-areas-heading">Selected areas of applied research</h2>
        <div className="research-idea">
          <h3><strong>Repayment and financial behaviour (KoinWorks, 2022 to 2024).</strong></h3>
          <p>
            Foundational research on how borrowers manage and repay loans, including a model of the
            borrower&apos;s money trail, to inform automated repayment features.
          </p>
        </div>
        <div className="research-idea">
          <h3><strong>Onboarding and learning platforms (Zenius Education, 2021 to 2022).</strong></h3>
          <p>
            Evaluative and exploratory research for ZenPro, including onboarding usability testing
            and concept testing for a cohort-based learning programme.
          </p>
        </div>
        <div className="research-idea">
          <h3><strong>Membership and loyalty (Erajaya Group, 2020 to 2021).</strong></h3>
          <p>
            A mixed-methods evaluation of a premium membership tier with low uptake, identifying
            triggers, barriers and benefit priorities.
          </p>
        </div>
        <div className="research-idea">
          <h3><strong>Segmentation and personas (Erajaya Group, 2020).</strong></h3>
          <p>
            Persona research combining interviews and a survey to size four customer segments for
            the Eraspace platform.
          </p>
        </div>
        <div className="research-idea">
          <h3><strong>Market and consumer research (Kadence International, 2019 to 2020).</strong></h3>
          <p>Usage and attitude, concept evaluation and consumer journey studies for client brands.</p>
        </div>
        <div className="research-idea">
          <h3><strong>AI adoption and literacy (NitroCapt, 2025).</strong></h3>
          <p>
            Stakeholder interviews on AI literacy and adoption barriers, informing an employee
            learning and workflow integration roadmap.
          </p>
        </div>
      </section>

      <p className="research-writing-link">
        This is not a public portfolio of case studies, because most of this work is confidential.
        Detailed case studies are available <a href="/contact">on request</a>.
      </p>
    </AcademicSite>
  );
}