import { bijayServiceMetadata } from "@/components/sites/bijay/seo";
import { ServicePage } from "@/components/sites/bijay/service-page";

export const metadata = bijayServiceMetadata("tv-repair", "ne");

export default function Page() {
  return <ServicePage slug="tv-repair" lang="ne" />;
}
