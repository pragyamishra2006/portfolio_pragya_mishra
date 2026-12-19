import { useEffect } from 'react';
import { Info, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface InfoModalProps {
  modal: { title: string; message: string } | null;
  onClose: () => void;
}

export function InfoModal({ modal, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!modal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modal, onClose]);

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-[#1d1714]/45 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="info-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#fffdf9] border border-[#1d1714]/12 p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#fbe8da] text-[#c44a22] flex items-center justify-center shrink-0">
                  <Info className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3
                  id="info-modal-title"
                  className="font-display text-lg font-bold text-[#1d1714]"
                >
                  {modal.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close notice"
                className="w-8 h-8 rounded-full text-[#6b5d53] hover:text-[#1d1714] hover:bg-[#f5ece0] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-sm text-[#5b4e45] leading-relaxed">
              {modal.message}
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1d1714] hover:bg-[#c44a22] rounded-full transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
