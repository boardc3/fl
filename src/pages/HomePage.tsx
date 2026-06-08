import { Seo } from '@/components/Seo';
import { HeroSection } from '@/components/home/HeroSection';
import { DesignedSection } from '@/components/home/DesignedSection';
import { LocationsSection } from '@/components/home/LocationsSection';
import { FeaturePhoto } from '@/components/home/FeaturePhoto';
import { NewStandardSection } from '@/components/home/NewStandardSection';
import { CustomDetailsSection } from '@/components/home/CustomDetailsSection';
import { ExploreCardsSection } from '@/components/home/ExploreCardsSection';
import { TeamSection } from '@/components/home/TeamSection';
import { InstagramSection } from '@/components/home/InstagramSection';
import { asset } from '@/data/site';

export function HomePage() {
  return (
    <>
      <Seo image={asset.hero} />
      <HeroSection />
      <DesignedSection />
      <LocationsSection />
      <FeaturePhoto src={asset.living} alt="Light-filled Foxlane living room with fireplace" />
      <NewStandardSection />
      <FeaturePhoto src={asset.greenKitchen} alt="Custom Foxlane kitchen with green cabinetry" />
      <CustomDetailsSection />
      <ExploreCardsSection />
      <TeamSection />
      <FeaturePhoto src={asset.woodKitchen} alt="Walnut Foxlane kitchen with marble backsplash" />
      <InstagramSection />
    </>
  );
}
