"use client";

import { useState } from "react";
import { donorsFor } from "@/lib/compatibility";
import { BLOOD_GROUPS, type BloodGroup } from "@/lib/constants";

export default function Compatibility() {
  const [needed, setNeeded] = useState<BloodGroup>("B+");
  const donors = donorsFor(needed);

  return (
    <section className="bg-base-200">
      <div className="wrap py-20 lg:py-24">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <h2 className="max-w-md text-4xl leading-tight font-bold sm:text-5xl">
            Who can give to this patient?
          </h2>
          <fieldset>
            <legend className="mb-3 text-lg font-medium">The patient&apos;s blood group</legend>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
              {BLOOD_GROUPS.map((group) => (
                <label
                  key={group}
                  className="border-base-300 bg-base-100 hover:border-primary has-checked:bg-primary has-checked:border-primary has-focus-visible:outline-primary grid h-12 cursor-pointer place-items-center rounded-lg border text-lg font-semibold outline-offset-2 transition-colors has-checked:text-white has-focus-visible:outline-2"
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
        </div>

        <ul
          aria-live="polite"
          aria-label={`Groups that can give red cells to ${needed}`}
          className="font-display border-base-content/15 mt-12 grid grid-cols-4 gap-y-6 border-y py-8 text-5xl font-extrabold tracking-tight sm:text-6xl lg:grid-cols-8"
        >
          {BLOOD_GROUPS.map((group) => {
            const matches = donors.includes(group);
            return (
              <li
                key={group}
                aria-hidden={!matches}
                className={`transition-colors duration-300 ${
                  matches ? "text-accent" : "text-base-content/12"
                }`}
              >
                {group.replace("-", "\u2212")}
              </li>
            );
          })}
        </ul>
        <p className="mt-6">
          The groups in red can give red cells to {needed}. The hospital always confirms the match
          with a cross-match test.
        </p>
      </div>
    </section>
  );
}
