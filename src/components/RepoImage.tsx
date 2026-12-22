import type { ImgHTMLAttributes } from "react";

/** An image kept on GitHub, with the copy deployed with the site as a backup. */
const RepoImage = ({ src, fallback, ...props }: ImgHTMLAttributes<HTMLImageElement> & { src: string; fallback: string }) => (
  <img
    {...props}
    src={src}
    onError={(event) => {
      const image = event.currentTarget;
      if (image.src === src) image.src = fallback;
    }}
  />
);

export default RepoImage;
