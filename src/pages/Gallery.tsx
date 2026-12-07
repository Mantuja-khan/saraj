import { useState, useEffect, useMemo } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Camera } from "lucide-react";
import { galleryCategories } from "@/assets/gallery";
import { ImageLightbox } from "@/components/site/ImageLightbox";

const categoryFilterTabs = [
  { id: "all", label: "All" },
  ...galleryCategories.map((cat) => ({ id: cat.id, label: cat.name })),
];

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Photo Gallery — Saraj Foundation";
  }, []);

  const displayedCategories =
    activeTab === "all"
      ? galleryCategories
      : galleryCategories.filter((cat) => cat.id === activeTab);

  // Flattened list of currently displayed images so Prev/Next in popup works seamlessly
  const allDisplayedImages = useMemo(
    () => displayedCategories.flatMap((cat) => cat.images),
    [displayedCategories],
  );

  const imageIndexById = useMemo(() => {
    const map = new Map<string, number>();
    allDisplayedImages.forEach((img, index) => {
      map.set(img.id, index);
    });
    return map;
  }, [allDisplayedImages]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* Gallery Hero Banner */}
        <section className="relative overflow-hidden bg-brand-dark py-20 text-white lg:py-28">
          <div className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 size-96 rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary">
              <Camera className="size-3.5" />
              Moments of Hope &amp; Service
            </div>

            <h1 className="mt-6 font-cursive text-5xl font-bold tracking-wide sm:text-6xl lg:text-7xl">
              Our Photo Gallery
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-white/80 max-w-2xl mx-auto font-sans">
              Explore authentic glimpses of our on-ground activities and celebrations across every
              Saraj Foundation initiative.
            </p>
          </div>
        </section>

        {/* Gallery Section with Category Tabs and Distinct Category Sections */}
        <section className="bg-[#fbfbf9] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-14">
              {categoryFilterTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSelectedIndex(null);
                  }}
                  className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 ${
                    activeTab === tab.id
                      ? "bg-amber-500 text-white shadow-md shadow-amber-500/25 scale-105"
                      : "bg-white text-stone-700 border border-stone-200 hover:border-amber-400 hover:bg-stone-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Category Sections: Folder Name Heading ABOVE, Natural-Size Images BELOW */}
            <div className="space-y-16 sm:space-y-20">
              {displayedCategories.map((category) => (
                <div key={category.id} id={category.id} className="scroll-mt-24">
                  {/* Category Heading ABOVE */}
                  <div className="border-b border-stone-200 pb-4 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <h2 className="font-cursive text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-[#1c1815]">
                      {category.name}
                    </h2>

                    <div className="shrink-0">
                      <span className="rounded-full bg-stone-200/80 px-3.5 py-1 text-xs font-bold text-stone-700">
                        {category.images.length} Photos
                      </span>
                    </div>
                  </div>

                  {/* Category Images BELOW (Masonry layout preserves every image's exact aspect ratio with zero cropping) */}
                  <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6 space-y-5 sm:space-y-6">
                    {category.images.map((item) => {
                      const flatIndex = imageIndexById.get(item.id) ?? 0;
                      return (
                        <div
                          key={item.id}
                          onClick={() => setSelectedIndex(flatIndex)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelectedIndex(flatIndex);
                            }
                          }}
                          aria-label={`Open ${item.alt}`}
                          className="group relative break-inside-avoid overflow-hidden rounded-lg bg-stone-100 border border-stone-200/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer"
                        >
                          <img
                            src={item.src}
                            alt={item.alt}
                            loading="lazy"
                            className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <ImageLightbox
        images={allDisplayedImages}
        currentIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onChangeIndex={setSelectedIndex}
      />
    </div>
  );
}
