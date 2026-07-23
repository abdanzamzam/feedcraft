import { Routes, Route, Navigate } from 'react-router-dom';
import BannerForm from '../../modes/banner/BannerForm';
import CarouselForm from '../../modes/carousel/CarouselForm';
import GridfeedForm from '../../modes/gridfeed/GridfeedForm';
import ThumbnailForm from '../../modes/thumbnail/ThumbnailForm';
import TypographyForm from '../../modes/typography/TypographyForm';
import CopywritingForm from '../../modes/copywriting/CopywritingForm';
import FacecardForm from '../../modes/facecard/FacecardForm';
import MenufbForm from '../../modes/menufb/MenufbForm';
import LogoaffiliateForm from '../../modes/logoaffiliate/LogoaffiliateForm';
import TryonaffiliateForm from '../../modes/tryonaffiliate/TryonaffiliateForm';
import ReviewaffiliateForm from '../../modes/reviewaffiliate/ReviewaffiliateForm';
import StoryboardaffiliateForm from '../../modes/storyboardaffiliate/StoryboardaffiliateForm';

export default function StudioContent() {
  return (
    <div style={{ minHeight: 'calc(100vh - 56px)' }}>
      <Routes>
        <Route index element={<Navigate to="banner" replace />} />
        <Route path="banner" element={<BannerForm />} />
        <Route path="carousel" element={<CarouselForm />} />
        <Route path="gridfeed" element={<GridfeedForm />} />
        <Route path="thumbnail" element={<ThumbnailForm />} />
        <Route path="typography" element={<TypographyForm />} />
        <Route path="copywriting" element={<CopywritingForm />} />
        <Route path="facecard" element={<FacecardForm />} />
        <Route path="menufb" element={<MenufbForm />} />
        <Route path="logoaffiliate" element={<LogoaffiliateForm />} />
        <Route path="tryonaffiliate" element={<TryonaffiliateForm />} />
        <Route path="reviewaffiliate" element={<ReviewaffiliateForm />} />
        <Route path="storyboardaffiliate" element={<StoryboardaffiliateForm />} />
        <Route path="*" element={<Navigate to="banner" replace />} />
      </Routes>
    </div>
  );
}
