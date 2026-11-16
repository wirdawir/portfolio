import { createFileRoute } from "@tanstack/react-router";
import { EmptyAcademicPage } from "@/components/academic-site";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research | Wirda Wirdiyana" },
      { name: "description", content: "Research interests and projects by HCI researcher Wirda Wirdiyana." },
      { property: "og:title", content: "Research | Wirda Wirdiyana" },
      { property: "og:description", content: "Research interests and projects by HCI researcher Wirda Wirdiyana." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  return <EmptyAcademicPage title="Research" currentPage="/research" />;
}