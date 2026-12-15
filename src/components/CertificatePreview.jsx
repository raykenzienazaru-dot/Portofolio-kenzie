import { useEffect, useId, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";

export default function CertificatePreview({ achievement, onClose }) {
  const ref = useRef(null);
  const titleId = useId();
  const previewUrl = achievement.certificateUrl.replace(
    /\/view(?:\?[^#]*)?$/,
    "/preview",
  );

  useEffect(() => {
    const dialog = ref.current;
    const previousFocus = window.document.activeElement;
    const previousOverflow = window.document.body.style.overflow;
    dialog.showModal();
    window.document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) dialog.close();
      window.document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="document-dialog certificate-dialog"
      aria-labelledby={titleId}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
    >
      <div className="document-dialog-inner">
        <header className="document-dialog-header">
          <div>
            <span className="eyebrow">
              Certificate evidence / {achievement.date}
            </span>
            <h2 id={titleId}>{achievement.title}</h2>
          </div>
          <button
            className="icon-button"
            aria-label="Tutup pratinjau sertifikat"
            onClick={onClose}
            autoFocus
          >
            <X size={22} />
          </button>
        </header>
        <div className="document-dialog-actions">
          <a
            href={achievement.certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buka sertifikat ${achievement.title} di Google Drive (tab baru)`}
          >
            Buka di Google Drive <ArrowUpRight size={16} />
          </a>
        </div>
        <iframe
          src={previewUrl}
          title={`Pratinjau sertifikat ${achievement.title}`}
          allow="autoplay"
        />
        <p className="document-fallback">
          Jika pratinjau tidak muncul, buka sertifikat di Google Drive.
        </p>
      </div>
    </dialog>
  );
}
