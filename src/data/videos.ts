export interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  watchUrl: string;
}

export const videosData: VideoItem[] = [
  {
    id: "liYy4SOHa6o",
    title: "Thermal camera in use",
    description:
      "A thermal camera is positioned against an interior surface during an inspection.",
    thumbnail: "/videos/camera-in-use.jpg",
    thumbnailAlt:
      "Hand holding a thermal camera in front of an interior wall",
    watchUrl: "https://www.youtube.com/watch?v=liYy4SOHa6o",
  },
  {
    id: "D_WQguYkoBc",
    title: "Scanning a surface",
    description:
      "The camera is moved across a surface to record temperature patterns.",
    thumbnail: "/videos/wall-scan.jpg",
    thumbnailAlt:
      "Thermal camera being used to scan a wall beside an opening",
    watchUrl: "https://www.youtube.com/watch?v=D_WQguYkoBc",
  },
  {
    id: "xwUXQglEDtE",
    title: "Reading the display",
    description:
      "A close view of the thermal display. Colour differences show temperature patterns, not a confirmed defect.",
    thumbnail: "/videos/thermal-display.jpg",
    thumbnailAlt: "Close-up of a thermal camera display showing a temperature map",
    watchUrl: "https://www.youtube.com/watch?v=xwUXQglEDtE",
  },
];
