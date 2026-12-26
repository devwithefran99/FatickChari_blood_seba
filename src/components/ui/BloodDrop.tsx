type Props = { group: string; className?: string };

export default function BloodDrop({ group, className = "h-20" }: Props) {
  return (
    <svg viewBox="0 0 32 40" className={`w-auto shrink-0 ${className}`} role="img" aria-label={group}>
      <path
        d="M16 1c7.7 9 14 15.700 14 23.500a14 14 0 0 1-28 0C2 16.7 8.300 10 16 1Z"
        className="fill-accent"
      />
      <text
        x="16"
        y="29"
        textAnchor="middle"
        className="font-display fill-white font-extrabold"
        fontSize={group.length > 2 ? 9.5 : 12.5}
      >
        {group.replace("-", "\u2212")}
      </text>
    </svg>
  );
}
