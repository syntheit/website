import { Turn } from "@/components/stripes";
import { Page } from "@/components/ui/page";
import { getPhotos } from "@/lib/photos";
import { Footer } from "./footer";
import { Gallery } from "./gallery";
import { Navbar } from "./navbar";

export default async function PhotographyPage() {
  return (
    <Page>
      <div className="relative">
        <Turn corner="bl" className="top-0 h-[124px] md:h-[184px]" />
        <Navbar />
        <Gallery photos={await getPhotos()} />
      </div>
      <div className="pt-16">
        <Footer from="right" />
      </div>
    </Page>
  );
}
