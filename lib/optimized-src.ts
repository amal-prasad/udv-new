import imageLoader from "./image-loader";

/** Resizer URL for places that cannot use next/image (WebGL textures, masked <img>). */
export const optimizedSrc = (src: string, width: number) =>
  process.env.DISABLE_IMAGE_OPT === "true"
    ? imageLoader({ src, width })
    : `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
