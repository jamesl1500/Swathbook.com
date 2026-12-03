import { preconnect } from "react-dom";
import { PHOTO_WIDTHS, UNSPLASH_IMAGES, photoCredit, photoUrl, photos, type PhotoKey } from "@/libs/marketing/photos";
import { cn } from "@/libs/utils";

/**
 * A responsive Unsplash photo. A plain <img> with a srcset (no client
 * JavaScript, no server-side resizing): the browser picks the width it needs
 * and Unsplash's CDN serves it cropped to `aspect` in the best format.
 *
 * `priority` is for the one photo that's the page's largest paint.
 */
export function Photo({
  name,
  aspect = 4 / 3,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  credit = true,
  className,
  imgClassName,
}: {
  name: PhotoKey;
  /** Width over height of the crop. */
  aspect?: number;
  sizes?: string;
  priority?: boolean;
  credit?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const photo = photos[name];
  preconnect(UNSPLASH_IMAGES);
  const srcSet = PHOTO_WIDTHS.map((width) => `${photoUrl(photo, { width, aspect })} ${width}w`).join(", ");
  const fallbackWidth = 1080;
  const by = photoCredit(photo);

  return (
    <figure className={cn("relative overflow-hidden bg-paper-deep", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash's CDN does the resizing; next/image would resize it again on our server. */}
      <img
        src={photoUrl(photo, { width: fallbackWidth, aspect })}
        srcSet={srcSet}
        sizes={sizes}
        width={fallbackWidth}
        height={Math.round(fallbackWidth / aspect)}
        alt={photo.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
      {credit ? (
        <figcaption className="absolute bottom-2 right-2 rounded-full bg-ink/80 px-2.5 py-1 text-[0.7rem] text-paper">
          <p>
          Photo by{" "}
          <a href={by.profile} rel="noopener" className="underline underline-offset-2 hover:text-sun">
            {by.photographer}
          </a>{" "}
          on{" "}
          <a href={by.unsplash} rel="noopener" className="underline underline-offset-2 hover:text-sun">
            Unsplash
          </a>
          </p>
        </figcaption>
      ) : null}
    </figure>
  );
}
