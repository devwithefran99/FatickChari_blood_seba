import Image from "next/image";

type Props = { name: string; src?: string | null; size?: number };

export default function Avatar({ name, src, size = 40 }: Props) {
  if (!src) {
    return (
      <span
        className="bg-secondary text-secondary-content grid shrink-0 place-items-center rounded-full font-semibold"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        {name.charAt(0).toUpperCase()}
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      className="shrink-0 rounded-full object-cover"
      style={{ width: size, height: size }}
    />
  );
}
