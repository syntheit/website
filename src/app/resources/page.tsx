import { resourcesMeta } from "@/content/resources";
import { pageMetadata } from "@/lib/page-metadata";
import { versioned } from "@/versions";
import { ResourcesPage } from "./resources-page";

export const metadata = pageMetadata(resourcesMeta);

export default versioned("resources", ResourcesPage);
