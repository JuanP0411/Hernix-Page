// Fallback carousel images when Contentful is unavailable
export const getStaticCarouselImages = () => {
    return [
        "carousel-1.png",
        "carousel-2.png",
        "carousel-3.png",
        "carousel-4.png",
        "carousel-5.png",
        "carousel-6.jpg",
        "carousel-7.jpeg",
        "carousel-8.png",
        "carousel-9.jpg",
        "carousel-10.png",
        "carousel-11.png",
        "carousel-12.png",
        "carousel-13.jpeg",
    ].map((filename) => ({
        url: `/carosuel/${filename}`,
        alt: filename,
    }));
};
