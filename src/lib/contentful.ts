import { createClient, type Asset } from "contentful";

export type CarouselImage = {
  url: string;
  alt: string;
};

type ImageCarouselEntry = {
  fields: {
    title?: string;
    image?: Asset;
  };
};

function getClient() {
  const space = process.env.CONTENTFUL_SPACE_ID;
  const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;

  if (!space || !accessToken) {
    throw new Error(
      "Missing CONTENTFUL_SPACE_ID or CONTENTFUL_ACCESS_TOKEN in environment variables"
    );
  }

  return createClient({ space, accessToken });
}

function assetUrl(asset?: Asset): string | null {
  const url = asset?.fields?.file?.url;
  if (!url || typeof url !== "string") return null;
  return url.startsWith("//") ? `https:${url}` : url;
}

function sortByTitle(a: ImageCarouselEntry, b: ImageCarouselEntry) {
  const na = Number(a.fields.title);
  const nb = Number(b.fields.title);
  if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
  return String(a.fields.title ?? "").localeCompare(
    String(b.fields.title ?? ""),
    undefined,
    { numeric: true }
  );
}

export async function getCarouselImagesFromContentful(): Promise<CarouselImage[]> {
  const client = getClient();
  const response = await client.getEntries({
    content_type: "imageCarousel",
    include: 2,
    limit: 100,
  });

  const items = response.items as ImageCarouselEntry[];

  return items
    .slice()
    .sort(sortByTitle)
    .map((item) => {
      const url = assetUrl(item.fields.image);
      if (!url) return null;

      const title = item.fields.title;
      return {
        url,
        alt: title ? `Carousel image ${title}` : "Carousel image",
      };
    })
    .filter((image): image is CarouselImage => image !== null);
}
