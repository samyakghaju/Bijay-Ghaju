import { bijayServiceMetadata } from "@/components/sites/bijay/seo";
import { ServicePage } from "@/components/sites/bijay/service-page";

export const metadata = bijayServiceMetadata("tv-repair", "en");

export default function Page() {
  return <ServicePage slug="tv-repair" lang="en" />;
}
