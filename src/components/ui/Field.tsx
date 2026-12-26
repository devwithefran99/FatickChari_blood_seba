type Props = { label: string; htmlFor: string; error?: string; children: React.ReactNode };

export default function Field({ label, htmlFor, error, children }: Props) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-error mt-1.5 text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
