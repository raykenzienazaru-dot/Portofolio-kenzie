import { ArrowUpRight, FileText } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";

export default function AchievementItem({
  achievement,
  index,
  onViewCertificate,
}) {
  const reducedMotion = useReducedMotion();
  return (
    <m.li
      className={`achievement-item ${achievement.featured ? "achievement-featured" : ""}`}
      layout
      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: reducedMotion ? 0 : 0.22, ease: "easeOut" }}
    >
      <span className="achievement-number eyebrow">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="achievement-placement">{achievement.placement}</div>
      <div className="achievement-detail">
        <h3>{achievement.title}</h3>
        <p className="achievement-organizer">{achievement.organizer}</p>
        {achievement.description && (
          <p className="achievement-description">{achievement.description}</p>
        )}
        {achievement.certificateUrl && (
          <button
            className="achievement-certificate"
            type="button"
            onClick={() => onViewCertificate(achievement)}
          >
            <FileText size={15} aria-hidden="true" />
            Lihat Sertifikat
          </button>
        )}
      </div>
      <div className="achievement-year">
        {achievement.date && <span>{achievement.date}</span>}
        {achievement.featured && (
          <ArrowUpRight size={32} strokeWidth={1.3} aria-hidden="true" />
        )}
      </div>
    </m.li>
  );
}
