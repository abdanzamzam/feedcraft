'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'Apa itu FeedCraft?',
    a: 'FeedCraft adalah AI Prompt Studio yang membantu lo bikin structured prompt untuk DALL-E, Midjourney, dan AI Image Generator lainnya. Cukup isi form, copy prompt, paste ke AI — langsung jadi visual profesional.',
  },
  {
    q: 'Apakah saya perlu bisa desain?',
    a: 'Tidak sama sekali. FeedCraft dirancang untuk orang tanpa skill desain. System akan membangun prompt yang optimal secara otomatis dari form yang lo isi.',
  },
  {
    q: 'AI apa yang didukung?',
    a: 'Prompt yang dihasilkan dioptimalkan untuk DALL-E 3, ChatGPT, dan Midjourney. Lo juga bisa pake di AI Image Generator lain seperti Leonardo AI, Stable Diffusion, dan Canva AI.',
  },
  {
    q: 'Bayar sekali atau bulanan?',
    a: 'Bayar SEKALI aja, akses SEUMUR HIDUP. Gak ada subscription, gak ada biaya bulanan. Termasuk update fitur ke depan.',
  },
  {
    q: 'Bisa dijual lagi?',
    a: 'Iya! Dengan lisensi Reseller, lo bisa jual ulang ke klien lo dengan brand lo sendiri. 100% profit milik lo. Lo juga dapat tool ganti password, file website, dan spreadsheet login — siap upload tanpa coding.',
  },
  {
    q: 'Cara akses setelah bayar?',
    a: 'Setelah pembayaran sukses, lo akan dikirimkan email + password via email. Login di halaman Studio, dan langsung bisa generate prompt.',
  },
  {
    q: 'Apakah ada tutorial?',
    a: 'Ada! Panduan lengkap dan video tutorial disertakan setelah pembelian. Tapi interface-nya sangat intuitif — lo pasti langsung bisa pake.',
  },
  {
    q: 'Bisa refund?',
    a: 'Karena ini produk digital, refund tidak tersedia. Tapi kalau ada masalah teknis, kami siap bantu via support.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 sm:py-28 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">FAQ</h2>
          <p className="text-text-dim">Pertanyaan yang sering diajukan.</p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl bg-bg-panel border border-border overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-sm hover:text-accent transition-colors"
              >
                <span>{faq.q}</span>
                <svg
                  className={`w-4 h-4 text-text-mut transition-transform ${open === i ? 'rotate-180' : ''}`}
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {open === i && (
                <div className="px-5 pb-4 text-sm text-text-dim leading-relaxed animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
