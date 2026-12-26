type Props = { group: string; className?: string };

export default function BloodGroupMark({ group, className = "text-4xl" }: Props) {
  return (
    <span
      className={`font-display text-accent shrink-0 leading-none font-extrabold tracking-tight ${className}`}
    >
      {group.replace("-", "\u2212")}
    </span>
  );
}
