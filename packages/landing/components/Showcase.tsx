'use client';

import { useState } from 'react';

const showcases = [
  {
    id: 'banner',
    label: 'Banner Ads',
    emoji: '🎨',
    desc: 'Banner produk profesional untuk marketplace, Instagram feeds, dan website.',
  },
  {
    id: 'thumbnail',
    label: 'YouTube Thumbnail',
    emoji: '▶️',
    desc: 'Thumbnail dengan CTR tinggi — teks besar, kontras, face 60%+ frame.',
  },
  {
    id: 'typography',
    label: 'Typography Ads',
    emoji: '💬',
    desc: 'Typography-based ads untuk brand awareness dan quotes viral.',
  },
  {
    id: 'carousel',
    label: 'Carousel',
    emoji: '📊',
    desc: 'Multi-slide carousel Instagram untuk storytelling produk.',
  },
];

export default function Showcase() {
  const [active, setActive] = useState('banner');

  return (
    <section id="showcase" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Lihat Hasilnya</h2>
          <p className="text-text-dim">Berbagai jenis konten yang bisa lo buat dalam hitungan detik.</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {showcases.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active === s.id
                  ? 'bg-accent text-white shadow-glow-sm'
                  : 'bg-bg-panel border border-border text-text-dim hover:border-accent hover:text-accent'
              }`}
            >
              {s.emoji} {s.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto">
          {showcases.filter(s => s.id === active).map((s) => (
            <div key={s.id} className="text-center animate-fade-in">
              <div className="w-full aspect-video rounded-2xl border border-border bg-gradient-to-br from-bg-panel via-bg to-bg-deep flex items-center justify-center mb-6 shadow-panel">
                <div className="text-center">
                  <div className="text-6xl mb-4">{s.emoji}</div>
                  <p className="text-text-dim text-sm">Preview {s.label}</p>
                </div>
              </div>
              <p className="text-text-dim max-w-lg mx-auto">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
