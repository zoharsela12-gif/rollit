import Image from "next/image";

type Variant = "color" | "white";

const MARK: Record<Variant, { src: string; width: number; height: number }> = {
  color: { src: "/brand/rollit-mark.png", width: 205, height: 245 },
  white: { src: "/brand/rollit-mark-white.png", width: 193, height: 238 },
};

const LOCKUP: Record<Variant, { src: string; width: number; height: number }> = {
  color: { src: "/brand/rollit-logo.png", width: 604, height: 245 },
  white: { src: "/brand/rollit-logo-white.png", width: 592, height: 238 },
};

export function LogoMark({
  className = "h-9 w-auto",
  variant = "color",
}: {
  className?: string;
  variant?: Variant;
}) {
  const { src, width, height } = MARK[variant];
  return (
    <Image
      src={src}
      alt=""
      width={width}
      height={height}
      className={className}
      unoptimized
      priority
    />
  );
}

export function Logo({
  className = "h-8 w-auto",
  variant = "color",
}: {
  className?: string;
  variant?: Variant;
}) {
  const { src, width, height } = LOCKUP[variant];
  return (
    <Image
      src={src}
      alt="Rollit"
      width={width}
      height={height}
      className={className}
      unoptimized
      priority
    />
  );
}
