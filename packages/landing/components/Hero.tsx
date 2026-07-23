import { SiteConfig } from '@/lib/config';

interface HeroProps { config: SiteConfig; }

export default function Hero({ config }: HeroProps) {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-16">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-accent-deep/15 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-sm border border-accent/30 text-accent-light text-sm font-medium mb-8">
          ✨ AI Design Studio · v1.0
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
          Desain Visual AI
          <br />
          dalam{' '}
          <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
            Hitungan Detik
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-text-dim max-w-2xl mx-auto mb-10 leading-relaxed">
          Banner, thumbnail YouTube, story TikTok, dan typography ads — 
          tanpa Canva, tanpa Photoshop, tanpa desainer. Cukup isi form, 
          copy prompt, paste ke AI.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`${config.dashboardUrl}/studio`}
            className="px-8 py-3.5 rounded-xl bg-accent text-white font-bold text-base hover:bg-accent/90 transition-all shadow-glow animate-glow-pulse"
          >
            Mulai Sekarang →
          </a>
          <a
            href="#showcase"
            className="px-8 py-3.5 rounded-xl border border-border text-text-dim font-semibold text-base hover:border-accent hover:text-accent transition-all"
          >
            🎬 Lihat Demo
          </a>
        </div>

        {/* Demo Preview */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="rounded-2xl border border-border overflow-hidden bg-bg-panel shadow-panel">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-bg-deep">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-3 text-xs text-text-mut">FeedCraft Studio</span>
            </div>
            <div className="p-6 sm:p-10 flex items-center justify-center min-h-[200px] bg-gradient-to-br from-bg via-bg-panel to-bg-deep">
              <div className="text-center">
                <div className="text-5xl mb-4">🎨</div>
                <p className="text-text-dim text-sm">Preview Studio — Pilih mode, isi form, copy prompt</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
