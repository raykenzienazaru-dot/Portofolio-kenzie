import { useState } from "react";
import { ArrowDown, ArrowUpRight, ArrowRight } from "lucide-react";
import { profile } from "../data/profile";
import DocumentPreview from "./DocumentPreview";
import SocialLinks from "./SocialLinks";

const fullCv = {
  kind: "CV",
  pages: 5,
  title: "Raykenzie Nazaru Fathurrahmansyah — Full CV",
  file: "/documents/cv-raykenzie-nazaru-fathurrahmansyah.pdf",
};
const shortCv = {
  kind: "CV",
  pages: 2,
  title: "Raykenzie Nazaru Fathurrahmansyah — Short CV",
  file: "/documents/cv-raykenzie-nazaru-fathurrahmansyah-short.pdf",
};

export default function Hero() {
  const [cvDocument, setCvDocument] = useState(null);
  return (
    <section id="home" className="hero container" aria-labelledby="hero-title">
      <div className="hero-topline eyebrow">
        <span>Personal portfolio / 2026</span>
        <span>
          Jakarta, Indonesia{" "}
          <span className="small-cross" aria-hidden="true">
            +
          </span>
        </span>
      </div>
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-intro eyebrow">
            <span className="status-dot" /> Student developer & researcher
          </p>
          <h1 id="hero-title">
            RAYKENZIE
            <br />
            <span>NAZARU</span>
            <span className="sr-only"> Fathurrahmansyah</span>
            <span className="hero-period" aria-hidden="true">
              .
            </span>
          </h1>
          <p className="hero-role">
            Developer <span>·</span> IoT <span>·</span> AI <span>·</span>{" "}
            Research & Development
          </p>
          <p className="hero-description">
            I'm Raykenzie, a student developer and researcher exploring
            software, connected devices and artificial intelligence through
            hands-on projects.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              View Projects <ArrowUpRight size={19} />
            </a>
            <a className="text-link" href="#about">
              About Me <ArrowRight size={18} />
            </a>
          </div>
          <a className="hero-archive-link" href="#research">
            Explore KTI, proposals & datasets <ArrowUpRight size={15} />
          </a>
          <button
            className="hero-archive-link hero-cv-link"
            type="button"
            onClick={() => setCvDocument(fullCv)}
          >
            View full CV <ArrowUpRight size={15} />
          </button>
          <button
            className="hero-archive-link hero-cv-link"
            type="button"
            onClick={() => setCvDocument(shortCv)}
          >
            View short CV <ArrowUpRight size={15} />
          </button>
        </div>
        <figure className="hero-portrait">
          <div className="portrait-frame">
            <img
              src={profile.portrait}
              width="800"
              height="1067"
              alt="Raykenzie Nazaru Fathurrahmansyah"
              fetchPriority="high"
            />
            <span className="portrait-corner" aria-hidden="true">
              KENZIE
            </span>
          </div>
          <figcaption>
            <span>Raykenzie Nazaru Fathurrahmansyah</span>
            <span>Based in Jakarta, Indonesia</span>
          </figcaption>
        </figure>
      </div>
      <div className="hero-bottom">
        <a href="#about" className="scroll-link">
          <ArrowDown size={17} />
          <span className="eyebrow">A little further down</span>
        </a>
        <SocialLinks />
        <span className="eyebrow hero-bottom-note">
          Curiosity. Research. Working prototypes.
        </span>
      </div>
      {cvDocument && (
        <DocumentPreview
          document={cvDocument}
          onClose={() => setCvDocument(null)}
        />
      )}
    </section>
  );
}
