import Image, { type ImageProps } from "next/image";

export function SiteImage(props: ImageProps) {
  const { alt, ...imageProps } = props;

  return (
    <Image
      {...imageProps}
      alt={alt}
      unoptimized={props.unoptimized ?? process.env.NODE_ENV === "development"}
    />
  );
}
