"use client";

import { useState } from "react";
import { donorsFor } from "@/lib/compatibility";
import { BLOOD_GROUPS, type BloodGroup } from "@/lib/constants";

export default function CompatibilityPicker() {
  const [needed, setNeeded] = useState<BloodGroup>("B+");
  const donors = donorsFor(needed);

  return (
    <div className="bg-base-100 text-base-content rounded-box p-6 sm:p-8">
      <fieldset>
        <legend className="mb-3 text-lg font-semibold">The patient&apos;s blood group is</legend>
        <div className="grid grid-cols-4 gap-2">
          {BLOOD_GROUPS.map((group) => (
            <label
              key={group}
              className="border-base-300 hover:border-primary has-checked:bg-accent has-checked:border-accent has-focus-visible:outline-primary grid h-12 cursor-pointer place-items-center rounded-lg border text-lg font-semibold outline-offset-2 has-checked:text-white has-focus-visible:outline-2"
            >
              <input
                type="radio"
                name="needed"
                className="sr-only"
                checked={needed === group}
                onChange={() => setNeeded(group)}
              />
              {group}
            </label>
          ))}
        </div>
      </fieldset>

      <p className="mt-7 mb-3 text-lg font-semibold">They can receive red cells from</p>
      <ul className="grid grid-cols-4 gap-2" aria-live="polite">
        {BLOOD_GROUPS.map((group) => {
          const matches = donors.includes(group);
          return (
            <li
              key={group}
              className={`grid h-12 place-items-center rounded-lg text-lg font-semibold transition-colors ${
                matches ? "bg-primary text-white" : "bg-base-200 text-base-content/35 line-through"
              }`}
            >
              {group}
            </li>
          );
        })}
      </ul>
      <p className="mt-5 text-sm opacity-75">
        The hospital always confirms the match with a cross-match test.
      </p>
    </div>
  );
}
