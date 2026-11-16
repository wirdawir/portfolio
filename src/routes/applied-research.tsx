import { createFileRoute } from "@tanstack/react-router";
import { EmptyAcademicPage } from "@/components/academic-site";

export const Route = createFileRoute("/applied-research")({
  head: () => ({
    meta: [
      { title: "Applied Research | Wirda Wirdiyana" },
      { name: "description", content: "Applied research by HCI researcher Wirda Wirdiyana." },
      { property: "og:title", content: "Applied Research | Wirda Wirdiyana" },
      { property: "og:description", content: "Applied research by HCI researcher Wirda Wirdiyana." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AppliedResearchPage,
});

function AppliedResearchPage() {
  return <EmptyAcademicPage title="Applied Research" currentPage="/applied-research" />;
}