import shapes from "@/data/district-shapes.json";

type Props = {
  selected?: string;
  onSelect?: (district: string) => void;
  className?: string;
};

/**
 * Hidden from screen readers and the keyboard: every page that lets people
 * click the map also has a district dropdown that does the same thing.
 */
export default function DistrictMap({ selected, onSelect, className }: Props) {
  return (
    <svg viewBox="0 0 460 628" aria-hidden="true" className={className}>
      {Object.entries(shapes).map(([district, path]) => (
        <path
          key={district}
          d={path}
          onClick={onSelect && (() => onSelect(district))}
          className={`stroke-neutral transition-colors duration-200 ${
            district === selected ? "fill-[#e5284a]" : "fill-[#1a5750]"
          } ${onSelect ? "cursor-pointer" : ""} ${
            onSelect && district !== selected ? "hover:fill-[#3b8a80]" : ""
          }`}
        >
          {onSelect && <title>{district}</title>}
        </path>
      ))}
    </svg>
  );
}
