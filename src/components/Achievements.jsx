import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";
import AchievementItem from "./AchievementItem";
import CertificatePreview from "./CertificatePreview";
import FilterBar from "./ui/FilterBar";
import { achievements } from "../data/achievements";

const filters = [
  "ALL",
  "Awards",
  "Finalist & Semifinalist",
  "Participation & Training",
];

export default function Achievements() {
  const [filter, setFilter] = useState("ALL");
  const [certificate, setCertificate] = useState(null);
  const filtered = achievements.filter(
    (achievement) => filter === "ALL" || achievement.category === filter,
  );
  const options = filters.map((value) => ({
    value,
    label: value === "ALL" ? "All" : value,
    count: achievements.filter(
      (achievement) => value === "ALL" || achievement.category === value,
    ).length,
  }));

  return (
    <section
      id="achievements"
      className="section dark-section achievements-section"
    >
      <div className="container">
        <div className="section-title-row">
          <SectionHeading number="02" label="Milestones along the way">
            SELECTED
            <br />
            ACHIEVEMENTS<span className="heading-dot">.</span>
          </SectionHeading>
          <p>
            Ideas tested beyond the classroom.
            <br />Awards, finalists, participation and training.
          </p>
        </div>
        <div className="achievement-toolbar">
          <FilterBar
            options={options}
            value={filter}
            onChange={setFilter}
            label="Filter achievements"
          />
          <span
            className="eyebrow achievement-count"
            role="status"
            aria-live="polite"
          >
            {String(filtered.length).padStart(2, "0")} entries
          </span>
        </div>
        <ol className="achievements-list">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((achievement, index) => (
              <AchievementItem
                key={achievement.title}
                achievement={achievement}
                index={index}
                onViewCertificate={setCertificate}
              />
            ))}
          </AnimatePresence>
        </ol>
        {certificate && (
          <CertificatePreview
            achievement={certificate}
            onClose={() => setCertificate(null)}
          />
        )}
      </div>
    </section>
  );
}
