import { Compass, MessageSquareText, ShieldCheck } from 'lucide-react';

interface ProjectArtworkProps {
  variant: 'averra' | 'intervora' | 'trustforge';
  title: string;
}

export function ProjectArtwork({ variant, title }: ProjectArtworkProps) {
  if (variant === 'averra') {
    return (
      <div
        role="img"
        aria-label={title}
        className="w-full h-full min-h-[260px] bg-gradient-to-br from-[#f8ebe0] via-[#f2e2d2] to-[#e7d4c0] relative overflow-hidden flex items-center justify-center p-8"
      >
        <svg
          viewBox="0 0 420 260"
          className="w-full h-full max-w-[400px] opacity-95"
          aria-hidden="true"
        >
          {/* Topographic Parcel Contours */}
          <rect x="28" y="42" width="118" height="82" rx="14" fill="#fffaf4" stroke="#c44a22" strokeOpacity="0.22" />
          <rect x="158" y="34" width="132" height="98" rx="14" fill="#f6d8bf" stroke="#c44a22" strokeOpacity="0.3" />
          <rect x="302" y="54" width="90" height="72" rx="14" fill="#fffaf4" stroke="#6f8769" strokeOpacity="0.35" />
          <rect x="44" y="138" width="138" height="88" rx="14" fill="#dce6d5" stroke="#536b4d" strokeOpacity="0.28" />
          <rect x="196" y="146" width="182" height="74" rx="14" fill="#fffaf4" stroke="#c44a22" strokeOpacity="0.2" />

          {/* Satellite Scan Orbit Arcs */}
          <path d="M-10 210 Q 170 20 430 92" fill="none" stroke="#c44a22" strokeWidth="1.75" strokeDasharray="6 6" />
          <path d="M12 244 Q 210 55 426 146" fill="none" stroke="#1d1714" strokeOpacity="0.22" strokeWidth="1.25" />

          {/* Focal Scan Marker */}
          <circle cx="224" cy="83" r="16" fill="#c44a22" fillOpacity="0.16" />
          <circle cx="224" cy="83" r="6" fill="#c44a22" />
          <circle cx="113" cy="182" r="5" fill="#536b4d" />
          <circle cx="347" cy="90" r="4.5" fill="#c44a22" />
        </svg>

        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs font-mono text-[#524338]">
          <span className="inline-flex items-center gap-1.5 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-[#1d1714]/8">
            <Compass className="w-3.5 h-3.5 text-[#c44a22]" />
            847+ hectares mapped
          </span>
          <span className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-[#1d1714]/8 text-[#1d1714] font-medium">
            92.4% accuracy
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'intervora') {
    return (
      <div
        role="img"
        aria-label={title}
        className="w-full h-full min-h-[260px] bg-gradient-to-br from-[#231b18] via-[#2d221e] to-[#3a2a23] relative overflow-hidden flex items-center justify-center p-8 text-[#f9f0e8]"
      >
        <div className="w-full max-w-sm space-y-3.5">
          <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#c44a22] text-white flex items-center justify-center shrink-0">
              <MessageSquareText className="w-4 h-4" />
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-24 rounded-full bg-[#f6d6bf]/80" />
              <div className="h-2 w-40 rounded-full bg-white/25" />
            </div>
          </div>

          <div className="pl-6 space-y-2.5">
            <div className="rounded-2xl bg-[#fff8f0] text-[#1d1714] px-4 py-3 shadow-lg">
              <p className="font-mono text-[10px] text-[#c44a22] mb-1">
                RAG Context Retrieved
              </p>
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded-full bg-[#1d1714]/15" />
                <div className="h-2 w-4/5 rounded-full bg-[#1d1714]/10" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-[11px] font-mono">
              <div className="rounded-xl bg-white/10 border border-white/10 px-3 py-2 text-[#fde4cf]">
                ~95% retrieval
              </div>
              <div className="rounded-xl bg-white/10 border border-white/10 px-3 py-2 text-[#fde4cf]">
                70% faster
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={title}
      className="w-full h-full min-h-[260px] bg-gradient-to-br from-[#fbe8d8] via-[#f6dcc7] to-[#efd0b5] relative overflow-hidden flex items-center justify-center p-8"
    >
      <div className="relative w-full max-w-xs flex flex-col items-center">
        {/* Layered Concentric Shield Geometry */}
        <div className="relative flex items-center justify-center mb-6">
          <div className="w-36 h-36 rounded-full border border-[#c44a22]/20 flex items-center justify-center">
            <div className="w-28 h-28 rounded-full bg-white/60 border border-white flex items-center justify-center shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-[#1d1714] text-[#fbe8d8] flex items-center justify-center shadow-lg">
                <ShieldCheck className="w-8 h-8" />
              </div>
            </div>
          </div>
        </div>

        <div className="w-full rounded-2xl bg-white/85 backdrop-blur-sm border border-[#1d1714]/8 px-4 py-3.5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#1d1714] font-medium">Auth Flow Review</span>
            <span className="text-[#c44a22]">AI Analyzer</span>
          </div>
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-1.5 flex-1 rounded-full bg-[#c44a22]" />
            <span className="h-1.5 flex-1 rounded-full bg-[#e5926c]" />
            <span className="h-1.5 flex-1 rounded-full bg-[#1d1714]/15" />
          </div>
        </div>
      </div>
    </div>
  );
}
