/**
 * All image paths used across the site.
 * Swap a path here and it updates everywhere — no hunting through components.
 */
const images = {
  hero: {
    team: "https://unsplash.com/photos/group-of-people-using-laptop-computer-QckxruozjRg",
  },
  segments: {
    program: "/images/segment-program.jpg",
    industry: "/images/segment-industry.jpg",
    topic: "/images/segment-topic.jpg",
    level: "/images/segment-level.jpg",
  },
  skillEnhancement: "https://unsplash.com/photos/group-of-people-using-laptop-computer-QckxruozjRg",
  logos: {
    adp: "/images/logo-adp.svg",
    bayer: "/images/logo-bayer.svg",
  },
  og: "/og-image.png",
} as const;

export default images;
