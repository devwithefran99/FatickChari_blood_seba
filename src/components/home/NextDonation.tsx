"use client";

import { useState } from "react";
import Field from "@/components/ui/Field";
import { formatDate, todayInDhaka } from "@/lib/format";

// UK NHS rule for whole blood: at least 12 weeks for men and 16 for women.
const WAIT_WEEKS = { male: 12, female: 16 };

const addWeeks = (date: string, weeks: number) => {
  const result = new Date(`${date}T00:00:00Z`);
  result.setUTCDate(result.getUTCDate() + weeks * 7);
  return result.toISOString().slice(0, 10);
};

export default function NextDonation() {
  const [last, setLast] = useState("");
  const [sex, setSex] = useState<keyof typeof WAIT_WEEKS>("male");
  const next = last && addWeeks(last, WAIT_WEEKS[sex]);

  return (
    <section>
      <div className="wrap grid gap-12 py-20 lg:grid-cols-2 lg:py-24">
        <div>
          <h2 className="max-w-md text-4xl leading-tight font-bold sm:text-5xl">When can you donate again?</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed">
            Your body needs time to rebuild its iron. Enter your last donation to see the earliest
            date for the next one.
          </p>
        </div>
        <div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Last donation" htmlFor="last-donation">
              <input
                id="last-donation"
                type="date"
                max={todayInDhaka()}
                className="input w-full"
                value={last}
                onChange={(event) => setLast(event.target.value)}
              />
            </Field>
            <Field label="Donor" htmlFor="donor-sex">
              <select
                id="donor-sex"
                className="select w-full"
                value={sex}
                onChange={(event) => setSex(event.target.value as keyof typeof WAIT_WEEKS)}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </Field>
          </div>
          <p className="border-base-300 mt-8 border-t pt-8 text-lg" aria-live="polite">
            {!next ? (
              "Choose a date above to see the answer."
            ) : next <= todayInDhaka() ? (
              <strong className="font-display text-success block text-5xl leading-tight font-extrabold">You can donate now</strong>
            ) : (
              <>
                You can donate from{" "}
                <strong className="font-display text-primary block text-5xl leading-tight font-extrabold">{formatDate(next)}</strong>
              </>
            )}
          </p>
          <p className="mt-5 text-sm opacity-75">
            Based on the UK NHS waiting time for whole blood. The blood bank makes the final decision.
          </p>
        </div>
      </div>
    </section>
  );
}
