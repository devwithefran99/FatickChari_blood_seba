import Field from "@/components/ui/Field";
import { BLOOD_GROUPS } from "@/lib/constants";
import { districts, upazilasOf } from "@/lib/locations";
import type { DonorQuery } from "@/lib/types";

type Props = {
  value: DonorQuery;
  onChange: (value: DonorQuery) => void;
  required?: boolean;
};

export default function DonorFields({ value, onChange, required }: Props) {
  return (
    <>
      <Field label="Blood group" htmlFor="bloodGroup">
        <select
          id="bloodGroup"
          required={required}
          className="select w-full"
          value={value.bloodGroup}
          onChange={(event) => onChange({ ...value, bloodGroup: event.target.value })}
        >
          <option value="">Choose one</option>
          {BLOOD_GROUPS.map((group) => (
            <option key={group}>{group}</option>
          ))}
        </select>
      </Field>
      <Field label="District" htmlFor="district">
        <select
          id="district"
          required={required}
          className="select w-full"
          value={value.district}
          onChange={(event) => onChange({ ...value, district: event.target.value, upazila: "" })}
        >
          <option value="">Choose one</option>
          {districts.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </Field>
      <Field label="Upazila" htmlFor="upazila">
        <select
          id="upazila"
          required={required}
          disabled={!value.district}
          className="select w-full"
          value={value.upazila}
          onChange={(event) => onChange({ ...value, upazila: event.target.value })}
        >
          <option value="">{value.district ? "Choose one" : "Choose a district first"}</option>
          {upazilasOf(value.district).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </Field>
    </>
  );
}
