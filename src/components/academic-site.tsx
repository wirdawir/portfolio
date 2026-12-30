import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import portraitAsset from "@/assets/wirda-wirdiyana-portrait.jpg.asset.json";

type AcademicPagePath =
  | "/"
  | "/research"
  | "/applied-research"
  | "/writing-talks"
  | "/about"
  | "/contact";

export function AcademicSite({
  children,
  currentPage,
}: {
  children: ReactNode;
  currentPage: AcademicPagePath;
}) {
  return (
    <div className="academic-site">
      <header className="academic-header">
        <Link className="academic-wordmark" to="/" aria-label="Wirda Wirdiyana, home">
          Wirda Wirdiyana
        </Link>
        <nav className="academic-nav" aria-label="Main navigation">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ "aria-current": "page" }}>
            Home
          </Link>
          <Link
            to="/research"
            activeOptions={{ exact: true }}
            activeProps={{ "aria-current": "page" }}
          >
            Research
          </Link>
          <Link
            to="/applied-research"
            activeOptions={{ exact: true }}
            activeProps={{ "aria-current": "page" }}
          >
            Applied Research
          </Link>
          <Link
            to="/writing-talks"
            activeOptions={{ exact: true }}
            activeProps={{ "aria-current": "page" }}
          >
            Writing &amp; Talks
          </Link>
          <Link to="/about" activeOptions={{ exact: true }} activeProps={{ "aria-current": "page" }}>
            About
          </Link>
          <Link
            to="/contact"
            activeOptions={{ exact: true }}
            activeProps={{ "aria-current": "page" }}
          >
            Contact
          </Link>
        </nav>
      </header>
      <main className="academic-main">{children}</main>
      <footer className="academic-footer">
        <span>© 2026 Wirda Wirdiyana</span>
        <nav className="academic-footer-links" aria-label="Footer links">
          <a href="https://www.linkedin.com/in/wirda-wirdiyana/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <span className="profile-link-placeholder" title="ORCID profile link not provided">
            ORCID
          </span>
          <span className="profile-link-placeholder" title="CV PDF link not provided">
            CV
          </span>
          <Link to="/contact">Contact</Link>
        </nav>
      </footer>
    </div>
  );
}

export function Breadcrumb({ pageTitle }: { pageTitle: string }) {
  return (
    <nav className="academic-breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{pageTitle}</span>
    </nav>
  );
}

export function ProfilePortrait() {
  return (
    <img
      className="portrait-photo"
      src={portraitAsset.url}
      alt="Portrait of Wirda Wirdiyana"
      width={472}
      height={709}
      fetchPriority="high"
    />
  );
}

export function EmptyAcademicPage({
  title,
  currentPage,
}: {
  title: string;
  currentPage: AcademicPagePath;
}) {
  return (
    <AcademicSite currentPage={currentPage}>
      <div className="placeholder-page">
        <Breadcrumb pageTitle={title} />
        <h1>{title}</h1>
      </div>
    </AcademicSite>
  );
}

export function ProfileLinkPlaceholder({ children }: { children: ReactNode }) {
  return (
    <span className="profile-link-placeholder" title={`${children} link not provided`}>
      {children}
    </span>
  );
}