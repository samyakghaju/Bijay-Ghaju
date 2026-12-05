import { BijayPage } from "@/components/sites/bijay/page";
import { bijayMetadata } from "@/components/sites/bijay/seo";

export const metadata = bijayMetadata("en");

export default function Home() {
  return <BijayPage lang="en" />;
}
