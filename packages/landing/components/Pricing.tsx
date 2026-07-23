import { SiteConfig } from '@/lib/config';

interface PricingProps { config: SiteConfig; }

const basicFeatures = [
  '✅ Semua 8 generator mode',
  '✅ Smart Prompt Engine',
  '✅ Copy + Export Histori',
  '✅ Update fitur gratis',
  '✅ Akses 48+ template preset',
  '✅ Dark & Light mode',
];

const resellerFeatures = [
  '✅ Semua Basic features',
  '✅ 12 mode (4 affiliate tools)',
  '✅ Hak jual 100% profit',
  '✅ Whitelabel bebas (nama, logo, warna, harga)',
  '✅ Spreadsheet login — tanpa server/API',
  '✅ Tool ganti password (no coding)',
  '✅ File lengkap siap upload',
];

export default function Pricing({ config }: PricingProps) {
  return (
    <section id="harga" className="py-20 sm:py-28 relative bg-bg-deep/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Harga{' '}
            <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              Terjangkau
            </span>
          </h2>
          <p className="text-text-dim">Bayar sekali, akses selamanya. No subscription.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Basic */}
          <div className="p-6 sm:p-8 rounded-2xl bg-bg-panel border border-border hover:border-accent/30 transition-all">
            <h3 className="font-bold text-xl mb-1">Basic</h3>
            <p className="text-text-mut text-sm mb-6">Untuk personal / content creator</p>

            <div className="mb-6">
              <span className="text-4xl font-extrabold">Rp{config.priceBasic}</span>
              <span className="text-text-mut line-through ml-2">Rp{config.priceBasicStrike}</span>
            </div>

            <ul className="space-y-2.5 mb-8">
              {basicFeatures.map((f, i) => (
                <li key={i} className="text-sm text-text-dim">{f}</li>
              ))}
            </ul>

            <a
              href={config.paymentUrlBasic}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-3 text-center rounded-xl bg-accent text-white font-semibold hover:bg-accent/90 transition-all shadow-glow-sm"
            >
              BELI AKSES
            </a>
          </div>

          {/* Reseller */}
          {config.showResellerTier && (
            <div className="p-6 sm:p-8 rounded-2xl bg-bg-panel border-2 border-accent/50 relative hover:border-accent transition-all">
              {/* Badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent text-white text-xs font-bold">
                PALING POPULER
              </div>

              <h3 className="font-bold text-xl mb-1">Reseller</h3>
              <p className="text-text-mut text-sm mb-6">Jual & rebrand ke klien sendiri</p>

              <div className="mb-6">
                <span className="text-4xl font-extrabold">Rp{config.priceReseller}</span>
                <span className="text-text-mut line-through ml-2">Rp{config.priceResellerStrike}</span>
              </div>

              <ul className="space-y-2.5 mb-8">
                {resellerFeatures.map((f, i) => (
                  <li key={i} className="text-sm text-text-dim">{f}</li>
                ))}
              </ul>

              <a
                href={config.paymentUrlReseller}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 text-center rounded-xl bg-accent text-white font-semibold hover:bg-accent/90 transition-all shadow-glow"
              >
                AMBIL LISENSI
              </a>

              <p className="text-xs text-text-mut text-center mt-3">
                👥 Dapatkan Rp{config.affiliatePerSignup.toLocaleString('id-ID')}/signup dari affiliate
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
