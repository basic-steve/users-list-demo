import type { AvatarProps } from "./Avatar.types";

export function Avatar({ src, alt }: AvatarProps) {
  return (
    <img
      className="aspect-square size-24 rounded-full object-cover object-center shadow-md"
      src={src}
      alt={alt}
    />
  );
}
