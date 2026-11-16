import { createFileRoute } from "@tanstack/react-router";
import { EmptyAcademicPage } from "@/components/academic-site";

export const Route = createFileRoute("/writing-talks")({
  head: () => ({
    meta: [
      { title: "Writing & Talks | Wirda Wirdiyana" },
      { name: "description", content: "Writing and talks by HCI researcher Wirda Wirdiyana." },
      { property: "og:title", content: "Writing & Talks | Wirda Wirdiyana" },
      { property: "og:description", content: "Writing and talks by HCI researcher Wirda Wirdiyana." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WritingTalksPage,
});

function WritingTalksPage() {
  return <EmptyAcademicPage title="Writing & Talks" currentPage="/writing-talks" />;
}