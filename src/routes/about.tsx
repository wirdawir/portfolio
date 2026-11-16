import { createFileRoute } from "@tanstack/react-router";
import { EmptyAcademicPage } from "@/components/academic-site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Wirda Wirdiyana" },
      { name: "description", content: "About Wirda Wirdiyana, HCI researcher and Uppsala University graduate." },
      { property: "og:title", content: "About | Wirda Wirdiyana" },
      { property: "og:description", content: "About Wirda Wirdiyana, HCI researcher and Uppsala University graduate." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return <EmptyAcademicPage title="About" currentPage="/about" />;
}