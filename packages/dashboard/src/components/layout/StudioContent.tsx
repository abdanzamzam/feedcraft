import { Routes, Route, Navigate } from 'react-router-dom';
import BannerForm from '../modes/banner/BannerForm';

export default function StudioLayout() {
  return (
    <div style={{ minHeight: 'calc(100vh - 56px)' }}>
      <Routes>
        <Route index element={<Navigate to="banner" replace />} />
        <Route path="banner" element={<BannerForm />} />
        <Route path="carousel" element={<Placeholder name="Carousel Feeds" />} />
        <Route path="gridfeed" element={<Placeholder name="9 Feed Konsisten" />} />
        <Route path="thumbnail" element={<Placeholder name="YouTube Thumbnail" />} />
        <Route path="typography" element={<Placeholder name="Typography Ads" />} />
        <Route path="copywriting" element={<Placeholder name="Copy Writing" />} />
        <Route path="facecard" element={<Placeholder name="Face Card" />} />
        <Route path="menufb" element={<Placeholder name="Menu F&B" />} />
        <Route path="logoaffiliate" element={<Placeholder name="Logo Affiliate" />} />
        <Route path="tryonaffiliate" element={<Placeholder name="Try-On Affiliate" />} />
        <Route path="reviewaffiliate" element={<Placeholder name="Review Affiliate" />} />
        <Route path="storyboardaffiliate" element={<Placeholder name="Storyboard Affiliate" />} />
        <Route path="*" element={<Navigate to="banner" replace />} />
      </Routes>
    </div>
  );
}

function Placeholder({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-center h-[70vh]">
      <div className="text-center">
        <div className="text-5xl mb-4">🚧</div>
        <h2 className="text-xl font-bold mb-2">{name}</h2>
        <p className="text-text-dim text-sm">Mode ini sedang dalam pengembangan.</p>
      </div>
    </div>
  );
}
