export default function BloodBadge({ group }: { group: string }) {
  return (
    <span className="bg-accent grid size-12 shrink-0 place-items-center rounded-full text-base font-bold text-white">
      {group}
    </span>
  );
}
