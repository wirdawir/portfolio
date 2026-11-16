import { createFileRoute } from "@tanstack/react-router";
import { EmptyAcademicPage } from "@/components/academic-site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Wirda Wirdiyana" },
      { name: "description", content: "Contact Wirda Wirdiyana about HCI research, PhD opportunities and collaborations." },
      { property: "og:title", content: "Contact | Wirda Wirdiyana" },
      { property: "og:description", content: "Contact Wirda Wirdiyana about HCI research, PhD opportunities and collaborations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return <EmptyAcademicPage title="Contact" currentPage="/contact" />;
}