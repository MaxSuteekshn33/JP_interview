export default function PageHeader({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <header className="mb-8 pb-6 border-b border-slate-200">
      <p className="text-xs font-semibold tracking-[0.2em] text-amber-600 uppercase mb-2">
        Part {number.replace(/^0/, "")}
      </p>
      <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0a1f3d] leading-tight">
        {title}
      </h1>
      <p className="mt-2 text-sm sm:text-base text-slate-500 max-w-2xl">{description}</p>
    </header>
  );
}
