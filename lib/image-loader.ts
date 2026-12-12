// next/image loader used when DISABLE_IMAGE_OPT=true: points at the static
// copies built by scripts/gen-responsive.js instead of /_next/image.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (!/^\/(images\/.+\.jpg|logo-mark(-light)?\.png)$/.test(src)) return src;
  const size = [640, 828, 1080].find((w) => width <= w) ?? 1600;
  return `/_img${src.replace(/\.\w+$/, "")}-${size}.webp`;
}
