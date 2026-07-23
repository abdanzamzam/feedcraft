const features = [
  {
    icon: '🎨',
    title: '8+ Generator Mode',
    desc: 'Banner, thumbnail YouTube, carousel, typography, copywriting, face card, menu F&B, dan affiliate tools.',
  },
  {
    icon: '📋',
    title: 'Smart Prompt Engine',
    desc: 'System otomatis membangun structured prompt yang optimal untuk DALL-E, Midjourney, dan AI lainnya.',
  },
  {
    icon: '🚀',
    title: 'Copy-Paste Workflow',
    desc: 'Cukup isi form, copy prompt, paste ke AI. Selesai. Tanpa ribet desain manual.',
  },
  {
    icon: '🖌️',
    title: '48+ Template Preset',
    desc: 'Template siap pakai untuk berbagai industri. Klik, auto-fill form, generate prompt.',
  },
  {
    icon: '🌙',
    title: 'Dark Mode UI',
    desc: 'Interface modern, clean, dan nyaman di mata. Bisa switch ke light mode kapan aja.',
  },
  {
    icon: '🎯',
    title: 'Optimized Prompt Rules',
    desc: 'Negative prompt builder + critical rules anti generic AI look. Hasil prompt berkualitas.',
  },
];

export default function Features() {
  return (
    <section id="fitur" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Kenapa{' '}
            <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              FeedCraft
            </span>
            ?
          </h2>
          <p className="text-text-dim max-w-xl mx-auto">
            Tools yang lo butuhin buat bikin konten visual kapan aja, tanpa ribet.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="group p-6 rounded-xl bg-bg-panel border border-border hover:border-accent/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-text-dim text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
