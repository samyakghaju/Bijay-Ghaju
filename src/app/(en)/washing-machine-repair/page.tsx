import { bijayServiceMetadata } from "@/components/sites/bijay/seo";
import { ServicePage } from "@/components/sites/bijay/service-page";

export const metadata = bijayServiceMetadata("washing-machine-repair", "en");

export default function Page() {
  return <ServicePage slug="washing-machine-repair" lang="en" />;
}
