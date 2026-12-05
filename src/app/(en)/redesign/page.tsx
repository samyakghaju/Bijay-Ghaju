import { permanentRedirect } from "next/navigation";

/** The page was built at /redesign; it now lives at the site root. Old links land there. */
export default function Redesign() {
  permanentRedirect("/");
}
