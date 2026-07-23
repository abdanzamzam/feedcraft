import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'FeedCraft — Studio Visual Instan',
  description: 'Buat banner, thumbnail YouTube, dan typography ads profesional dalam hitungan detik. Tanpa Canva, tanpa Photoshop, tanpa desainer.',
  openGraph: {
    title: 'FeedCraft — Studio Visual Instan',
    description: 'Visual iklan profesional dalam hitungan detik. Tanpa designer, tanpa Canva.',
    images: [{ url: '/brand/og-image.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FeedCraft — Studio Visual Instan',
    description: 'Konten desain profesional dalam hitungan detik. Tanpa designer.',
    images: ['/brand/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const config = getConfig();

  return (
    <html lang="id" className="theme-dark">
      <head>
        {/* Meta Pixel */}
        <script dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${process.env.NEXT_PUBLIC_META_PIXEL_ID || '3705538626213957'}');
            fbq('track', 'PageView');
          `
        }} />
        <noscript>
          <img height="1" width="1" style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${process.env.NEXT_PUBLIC_META_PIXEL_ID || '3705538626213957'}&ev=PageView&noscript=1`} />
        </noscript>
      </head>
      <body className="min-h-screen bg-bg text-text">
        <Header config={config} />
        <main>{children}</main>
        <Footer config={config} />
      </body>
    </html>
  );
}
