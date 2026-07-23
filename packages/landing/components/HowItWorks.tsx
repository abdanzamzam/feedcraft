const steps = [
  {
    number: '1',
    icon: '🎨',
    title: 'Pilih Mode',
    desc: 'Klik salah satu dari 12 generator mode — Banner, YouTube Thumbnail, Carousel, Typography, dan lainnya.',
  },
  {
    number: '2',
    icon: '📝',
    title: 'Isi Form / Pakai Template',
    desc: 'Randomize demo data atau klik template preset. Semua form terisi otomatis dalam 1 klik.',
  },
  {
    number: '3',
    icon: '📋',
    title: 'Generate & Copy Prompt',
    desc: 'System akan membangun structured prompt. Copy 1 klik → paste ke ChatGPT → selesai!',
  },
];

export default function HowItWorks() {
  return (
    <section id="cara" className="py-20 sm:py-28 relative bg-bg-deep/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Cara Kerjanya</h2>
          <p className="text-text-dim">3 langkah sederhana. Gak perlu skill desain sama sekali.</p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative text-center">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-accent/40 to-transparent" />
              )}

              {/* Number badge */}
              <div className="w-12 h-12 rounded-full bg-accent text-white font-bold text-lg flex items-center justify-center mx-auto mb-6 shadow-glow-sm">
                {step.number}
              </div>

              {/* Icon */}
              <div className="text-4xl mb-4">{step.icon}</div>

              {/* Content */}
              <h3 className="font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-text-dim text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Tagline */}
        <p className="text-center mt-12 text-text-mut text-sm">
          Ya, semudah itu. ✨
        </p>
      </div>
    </section>
  );
}
