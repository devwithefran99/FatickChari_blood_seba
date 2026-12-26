type Props = { title: string; description: string; children?: React.ReactNode };

export default function PageHeader({ title, description, children }: Props) {
  return (
    <header className="mb-10 flex flex-wrap items-end justify-between gap-6">
      <div>
        <h1 className="text-5xl leading-none font-extrabold sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-xl text-lg">{description}</p>
      </div>
      {children}
    </header>
  );
}
