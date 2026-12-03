export interface GalleryItem {
  src: string;
  alt: string;
  title: string;
  description: string;
  featured?: boolean;
}

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/gallery-thermal-display.jpg",
    alt: "Illustrative stock photograph of a thermal camera display showing heat patterns",
    title: "Thermal camera display",
    description:
      "Stock photography used to illustrate thermal imaging equipment. Not a client project.",
    featured: true,
  },
  {
    src: "/images/gallery-inspection-2.jpg",
    alt: "Illustrative stock photograph of a person in a hard hat inspecting a wall and glazing",
    title: "On-site inspection",
    description:
      "Stock photography used to illustrate a building inspection. Not a client project.",
  },
  {
    src: "/images/gallery-commercial-facade.jpg",
    alt: "Illustrative stock photograph of modern residential and commercial building facades",
    title: "Commercial building envelope",
    description:
      "Stock photography used to illustrate a commercial property context. Not a client project.",
  },
  {
    src: "/images/gallery-thermal-facade.jpg",
    alt: "Openly licensed thermal reference image showing warm and cool areas on a structure",
    title: "Thermal reference image",
    description:
      "Openly licensed reference thermogram by Jim D'Aloisio. Not a client project.",
  },
  {
    src: "/images/gallery-exterior-inspection.jpg",
    alt: "Illustrative stock photograph of a person in a hard hat checking a doorway",
    title: "Exterior access",
    description:
      "Stock photography used to illustrate inspection access. Not a client project.",
  },
  {
    src: "/images/gallery-inspection-1.jpg",
    alt: "Illustrative stock photograph of a person in a hard hat checking a ceiling",
    title: "Interior context",
    description:
      "Stock photography used to illustrate an interior survey. Not a client project.",
  },
];
