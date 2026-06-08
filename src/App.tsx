import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/HomePage';
import { ScheduleVisitPage } from '@/pages/ScheduleVisitPage';
import { DesignPage } from '@/pages/DesignPage';
import { OurStoryPage } from '@/pages/OurStoryPage';
import { OurProcessPage } from '@/pages/OurProcessPage';
import { OurTeamPage } from '@/pages/OurTeamPage';
import { TestimonialsPage } from '@/pages/TestimonialsPage';
import { ContactPage } from '@/pages/ContactPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { BrandPage } from '@/pages/BrandPage';
import { ContentPage, pageContent } from '@/pages/ContentPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="schedule-a-visit" element={<ScheduleVisitPage />} />
            <Route path="design" element={<DesignPage />} />
            <Route path="our-story" element={<OurStoryPage />} />
            <Route path="our-process" element={<OurProcessPage />} />
            <Route path="our-team" element={<OurTeamPage />} />
            <Route path="testimonials" element={<TestimonialsPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="foxlane-homes" element={<BrandPage brand="foxlane" />} />
            <Route path="flh" element={<BrandPage brand="flh" />} />
            <Route path="watermark" element={<BrandPage brand="watermark" />} />
            <Route
              path="neighborhoods/*"
              element={<ContentPage {...pageContent.neighborhoods} />}
            />
            <Route path="floorplans" element={<ContentPage {...pageContent.floorplans} />} />
            <Route path="where-we-build" element={<ContentPage {...pageContent.whereWeBuild} />} />
            <Route path="quick-delivery" element={<ContentPage {...pageContent.quickDelivery} />} />
            <Route path="virtual-tours" element={<ContentPage {...pageContent.virtualTours} />} />
            <Route path="watermark-floorplans" element={<ContentPage {...pageContent.floorplans} />} />
            <Route path="careers" element={<ContentPage {...pageContent.careers} />} />
            <Route path="news" element={<ContentPage {...pageContent.news} />} />
            <Route path="privacy" element={<ContentPage {...pageContent.privacy} />} />
            <Route path="terms" element={<ContentPage {...pageContent.terms} />} />
            <Route
              path="*"
              element={
                <ContentPage
                  title="Page Not Found"
                  description="The page you're looking for doesn't exist."
                  path="/404"
                  body={[
                    'We couldn\'t find the page you requested. Explore our neighborhoods, design process, or schedule a visit to get started.',
                  ]}
                  cta={{ label: 'Return Home', href: '/' }}
                />
              }
            />
          </Route>
      </Routes>
    </BrowserRouter>
  );
}
