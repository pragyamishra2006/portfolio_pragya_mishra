import { useEffect, useState } from 'react';
import {
  BadgeCheck,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CERTIFICATIONS, type CertificationEntry } from '../data/portfolio';
import { ImageWithFallback } from './ImageWithFallback';
import { SectionHeading } from './SectionHeading';

interface CertificationsProps {
  onUnconfiguredLink: (label: string, hint: string) => void;
}

export function Certifications({ onUnconfiguredLink }: CertificationsProps) {
  const [previewCert, setPreviewCert] = useState<CertificationEntry | null>(
    null
  );

  useEffect(() => {
    if (!previewCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewCert]);

  const handlePreviewOpen = (cert: CertificationEntry) => {
    if (cert.imageUrl || cert.pdfUrl) {
      setPreviewCert(cert);
      return;
    }
    onUnconfiguredLink(
      `${cert.issuer} · ${cert.title}`,
      'Add your verified certificate URL or file in src/data/portfolio.ts to open it from this button.'
    );
  };

  return (
    <section id="certifications" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          index="06 · Certifications"
          title="Foundations strengthened through structured learning."
          description="Verified coursework, cloud credentials, and problem-solving certifications from GeeksforGeeks, HCLTech, AWS Academy, IBM SkillsBuild, Oracle, and TCS iON."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => {
            const isOracle = cert.id === 'oracle-agentic';
            const isDarkHeader = cert.id === 'oracle-agentic';
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="editorial-card rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1"
              >
                {/* Certificate Image Thumbnail or Crafted PDF Card Header */}
                {cert.imageUrl ? (
                  <button
                    type="button"
                    onClick={() => handlePreviewOpen(cert)}
                    aria-label={`Preview ${cert.title} certificate`}
                    className="relative h-48 w-full overflow-hidden bg-[#f5efe8] group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c44a22]"
                  >
                    <ImageWithFallback
                      src={cert.imageUrl}
                      alt={cert.imageAlt || cert.title}
                      fallbackLabel={cert.title}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1d1714]/82 text-white text-[11px] font-medium backdrop-blur-sm">
                      <Maximize2 className="w-3 h-3" aria-hidden="true" />
                      Preview
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePreviewOpen(cert)}
                    aria-label={`View ${cert.title} PDF certificate`}
                    className={`relative h-48 w-full p-6 flex flex-col justify-between text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c44a22] ${
                      isDarkHeader
                        ? 'bg-gradient-to-br from-[#201916] via-[#2c211c] to-[#3c2b22] text-white'
                        : 'bg-gradient-to-br from-[#e8f0f9] via-[#f2f6fb] to-[#e4ecf5] text-[#142a4a]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-display text-lg font-bold tracking-tight ${
                          isOracle ? 'text-[#f6d6bf]' : 'text-[#164a8a]'
                        }`}
                      >
                        {cert.accentMark}
                      </span>
                      <BadgeCheck
                        className={`w-5 h-5 ${
                          isOracle ? 'text-[#e4784d]' : 'text-[#164a8a]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="space-y-1">
                      <p
                        className={`font-mono text-[11px] ${
                          isOracle ? 'text-[#e2cfc1]' : 'text-[#39557a]'
                        }`}
                      >
                        {cert.date ? `Issued ${cert.date}` : 'Verified PDF'}
                      </p>
                      {cert.credentialId && (
                        <p
                          className={`font-mono text-[10px] ${
                            isOracle ? 'text-[#bca495]' : 'text-[#4e6b92]'
                          }`}
                        >
                          ID: {cert.credentialId}
                        </p>
                      )}
                      <span className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 text-[#1d1714] text-[11px] font-medium shadow-sm group-hover:bg-[#c44a22] group-hover:text-white transition-colors">
                        <FileText className="w-3 h-3" aria-hidden="true" />
                        Open Certificate PDF
                      </span>
                    </div>
                  </button>
                )}

                {/* Details Body */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="font-mono text-xs text-[#b5421c] mb-1.5">
                    {cert.issuer}
                    {cert.date && cert.imageUrl ? ` · ${cert.date}` : ''}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#1d1714] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#5b4e45] leading-relaxed flex-1">
                    {cert.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#1d1714]/8 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handlePreviewOpen(cert)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c44a22] hover:text-[#a63a17] transition-colors cursor-pointer"
                    >
                      <span>{cert.imageUrl ? 'View Certificate' : 'View PDF'}</span>
                      {cert.imageUrl ? (
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1d1714] hover:text-[#c44a22] transition-colors"
                      >
                        <span>Verify on Credly</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Certificate Image / PDF Preview Lightbox */}
      <AnimatePresence>
        {previewCert && (previewCert.imageUrl || previewCert.pdfUrl) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-[80] bg-[#1d1714]/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl bg-[#fffdf9] border border-[#1d1714]/15 overflow-hidden shadow-2xl"
            >
              <div className="px-6 py-4 border-b border-[#1d1714]/8 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-[#b5421c]">
                    {previewCert.issuer}
                    {previewCert.date ? ` · ${previewCert.date}` : ''}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-lg font-bold text-[#1d1714] truncate"
                  >
                    {previewCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {(previewCert.pdfUrl || previewCert.imageUrl) && (
                    <a
                      href={previewCert.pdfUrl || previewCert.imageUrl}
                      download
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1d1714] hover:bg-[#c44a22] text-white text-xs font-semibold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Download</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close certificate preview"
                    className="w-9 h-9 rounded-full text-[#5b4e45] hover:text-[#1d1714] hover:bg-[#f5ece0] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="bg-[#f5efe8] p-4 sm:p-6 max-h-[78vh] overflow-auto flex items-center justify-center">
                {previewCert.imageUrl ? (
                  <ImageWithFallback
                    src={previewCert.imageUrl}
                    alt={previewCert.imageAlt || previewCert.title}
                    loading="eager"
                    className="max-w-full max-h-[70vh] rounded-xl shadow-lg object-contain"
                  />
                ) : previewCert.pdfUrl ? (
                  <iframe
                    src={previewCert.pdfUrl}
                    title={`${previewCert.title} PDF`}
                    className="w-full h-[70vh] rounded-xl bg-white border border-[#1d1714]/10 shadow-lg"
                  />
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
