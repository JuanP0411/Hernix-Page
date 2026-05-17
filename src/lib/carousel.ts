import { getCarouselImagesFromContentful } from "./contentful";
import { getStaticCarouselImages } from "./imageUtils";

export type { CarouselImage } from "./contentful";

export async function getCarouselImages() {
  try {
    const images = await getCarouselImagesFromContentful();
    if (images.length > 0) return images;
  } catch (error) {
    console.error("Failed to fetch carousel images from Contentful:", error);
  }

  return getStaticCarouselImages();
}
