type Props = { title: string; children?: React.ReactNode };

/** Used for empty lists and load errors. */
export default function Notice({ title, children }: Props) {
  return (
    <div className="border-base-300 bg-base-100 rounded-box border px-6 py-12 text-center">
      <p className="font-display text-xl font-semibold">{title}</p>
      {children && <div className="mt-3">{children}</div>}
    </div>
  );
}
