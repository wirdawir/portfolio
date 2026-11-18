import { createFileRoute } from "@tanstack/react-router";
import { AcademicSite, ProfileLinkPlaceholder } from "@/components/academic-site";

const pageDescription =
  "Contact Wirda Wirdiyana about PhD positions in HCI and STS or research collaborations.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Wirda Wirdiyana" },
      { name: "description", content: pageDescription },
      { property: "og:title", content: "Contact | Wirda Wirdiyana" },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <AcademicSite currentPage="/contact">
      <h1>Contact</h1>
      <p>
        Email is the best way to reach me: <a href="mailto:wirda.wir@gmail.com">wirda.wir@gmail.com</a>.
        I am currently seeking PhD positions in HCI, STS and related fields, and I am open to
        research collaborations.
      </p>
      <p className="profile-links">
        <a href="https://www.linkedin.com/in/wirda-wirdiyana/" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <span aria-hidden="true">·</span>
        <ProfileLinkPlaceholder>ORCID</ProfileLinkPlaceholder>
      </p>
    </AcademicSite>
  );
}