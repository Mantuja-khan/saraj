export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export interface GalleryCategory {
  id: string;
  name: string;
  images: GalleryImage[];
}

function mapGlobToImages(
  globResult: Record<string, string>,
  categoryName: string,
): GalleryImage[] {
  return Object.entries(globResult)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, src], idx) => ({
      id: `${categoryName}-${idx + 1}`,
      src,
      alt: `${categoryName} - Photo ${idx + 1}`,
      category: categoryName,
    }));
}

const cowGlob = import.meta.glob("./4 COW/*.{jpeg,jpg,png,webp,JPEG,JPG,PNG,WEBP}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const anniversaryGlob = import.meta.glob(
  "./5  4TH ANNIVERSARY/*.{jpeg,jpg,png,webp,JPEG,JPG,PNG,WEBP}",
  {
    eager: true,
    import: "default",
  },
) as Record<string, string>;

const aug15Glob = import.meta.glob(
  "./15 AUGUST celebration/*.{jpeg,jpg,png,webp,JPEG,JPG,PNG,WEBP}",
  {
    eager: true,
    import: "default",
  },
) as Record<string, string>;

const foodGlob = import.meta.glob(
  "./Moment of food destribution/*.{jpeg,jpg,png,webp,JPEG,JPG,PNG,WEBP}",
  {
    eager: true,
    import: "default",
  },
) as Record<string, string>;

const pigeonGlob = import.meta.glob(
  "./pigeon care activities/*.{jpeg,jpg,png,webp,JPEG,JPG,PNG,WEBP}",
  {
    eager: true,
    import: "default",
  },
) as Record<string, string>;

const specialChildGlob = import.meta.glob(
  "./SPECIAL CHILD/*.{jpeg,jpg,png,webp,JPEG,JPG,PNG,WEBP}",
  {
    eager: true,
    import: "default",
  },
) as Record<string, string>;

export const galleryCategories: GalleryCategory[] = [
  {
    id: "a-gesture-of-kindness",
    name: "A Gesture of Kindness",
    images: mapGlobToImages(cowGlob, "A Gesture of Kindness"),
  },
  {
    id: "4th-anniversary",
    name: "4TH ANNIVERSARY",
    images: mapGlobToImages(anniversaryGlob, "4TH ANNIVERSARY"),
  },
  {
    id: "15-august-celebration",
    name: "15 AUGUST celebration",
    images: mapGlobToImages(aug15Glob, "15 AUGUST celebration"),
  },
  {
    id: "moment-of-food-destribution",
    name: "Moment of food destribution",
    images: mapGlobToImages(foodGlob, "Moment of food destribution"),
  },
  {
    id: "pigeon-care-activities",
    name: "pigeon care activities",
    images: mapGlobToImages(pigeonGlob, "pigeon care activities"),
  },
  {
    id: "special-child",
    name: "SPECIAL CHILD",
    images: mapGlobToImages(specialChildGlob, "SPECIAL CHILD"),
  },
];

/** Curated 6 images for homepage gallery showcase (1 from each category folder) */
export const homeGalleryImages: GalleryImage[] = galleryCategories
  .map((cat) => cat.images[0])
  .filter((img): img is GalleryImage => Boolean(img));
