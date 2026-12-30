import { createFileRoute } from "@tanstack/react-router";
import { AcademicSite } from "@/components/academic-site";

const pageDescription =
  "Research on how technologies mediate reading, learning, work and everyday understanding, through philosophy of technology and qualitative HCI.";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Academic Research | Wirda Wirdiyana" },
      { name: "description", content: pageDescription },
      { property: "og:title", content: "Academic Research | Wirda Wirdiyana" },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  return (
    <AcademicSite currentPage="/research">
      <h1>Academic Research</h1>
      <p className="research-tagline">
        How technologies mediate the ways people read, learn, work and make sense of the world.
      </p>

      <p>
        My research sits between philosophy of technology and qualitative HCI. I use
        postphenomenology and hermeneutics to ask not only how people use technologies, but how
        technologies shape what people perceive, understand and value.
      </p>

      <section className="academic-section" aria-labelledby="reading-ai-heading">
        <h2 id="reading-ai-heading">Why reading with AI?</h2>
        <p>
          Generative AI tools such as Google NotebookLM now summarise, explain and answer questions
          about the texts students are assigned. My MSc thesis asks what this does to reading itself:
          what students attend to, what they skip, and how their relationship with a text changes
          when an AI sits between them and it. The thesis was supervised by Prof. Mats Daniels at
          Uppsala University.
        </p>
      </section>

      <section className="academic-section" aria-labelledby="core-ideas-heading">
        <h2 id="core-ideas-heading">Core ideas</h2>
        <div className="research-idea">
          <h3>Technological mediation</h3>
          <p>
            Technologies are not neutral tools; they actively shape how people experience and act in
            the world.
          </p>
        </div>
        <div className="research-idea">
          <h3>Human-technology relations</h3>
          <p>
            Following Ihde, I distinguish embodiment, hermeneutic, alterity and background relations
            to describe how a technology like NotebookLM positions itself between a reader and a
            text.
          </p>
        </div>
        <div className="research-idea">
          <h3>Interpretation</h3>
          <p>
            From my earlier work on digital money through Ricoeur&apos;s hermeneutics, I treat
            technology use as an interpretive practice, not only a behaviour.
          </p>
        </div>
        <div className="research-idea">
          <h3>Agency</h3>
          <p>
            I am interested in what people keep, delegate and lose when AI takes over parts of
            cognitive work.
          </p>
        </div>
      </section>

      <section className="academic-section" aria-labelledby="directions-heading">
        <h2 id="directions-heading">Current directions</h2>
        <p>Questions I want to pursue in doctoral research:</p>
        <ul className="academic-list">
          <li>Generative AI in reading, learning and academic practice</li>
          <li>Human agency and autonomy in AI-augmented work</li>
          <li>AI literacy and adoption inside organisations</li>
          <li>Money and financial technologies as interpretive practices</li>
        </ul>
      </section>

      <section className="academic-section" aria-labelledby="relevance-heading">
        <h2 id="relevance-heading">Broader relevance</h2>
        <p>
          As AI tools become part of how people study and work, understanding how they mediate
          thinking matters for designers, educators and policymakers. Qualitative, theory-informed
          accounts help explain what usage metrics cannot.
        </p>
      </section>

      <section className="academic-section" aria-labelledby="writing-heading">
        <h2 id="writing-heading">Selected writing</h2>
        <p className="writing-entry">
          <em>Reading Through AI</em>
          <span className="writing-details"> · Wirdiyana, W. · MSc thesis, Uppsala University · 2026</span>
        </p>
        <p className="writing-entry">
          <em>[BA thesis title]</em>
          <span className="writing-details"> · Wirdiyana, W. · BA thesis, University of Indonesia · 2019</span>
        </p>
      </section>

      <section className="academic-section" aria-labelledby="in-preparation-heading">
        <h2 id="in-preparation-heading">In preparation</h2>
        <p className="writing-entry">
          <em>[Working title]</em>
          <span className="writing-details"> · Wirdiyana, W. and [supervisor] · Manuscript based on MSc thesis</span>
        </p>
      </section>
    </AcademicSite>
  );
}