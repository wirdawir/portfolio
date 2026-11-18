import { createFileRoute } from "@tanstack/react-router";
import { AcademicSite } from "@/components/academic-site";

const pageDescription =
  "Theses and forthcoming writing by Wirda Wirdiyana, an HCI researcher at Uppsala University.";

export const Route = createFileRoute("/writing-talks")({
  head: () => ({
    meta: [
      { title: "Writing & Talks | Wirda Wirdiyana" },
      { name: "description", content: pageDescription },
      { property: "og:title", content: "Writing & Talks | Wirda Wirdiyana" },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WritingTalksPage,
});

function WritingTalksPage() {
  return (
    <AcademicSite currentPage="/writing-talks">
        <h1>Writing &amp; Talks</h1>
        <section className="academic-section" aria-labelledby="theses-heading">
          <h2 id="theses-heading">Theses</h2>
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