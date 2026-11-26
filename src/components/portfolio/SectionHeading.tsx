type SectionHeadingProps = {
  id: string;
  index: string;
  title: string;
  intro?: string;
};

export function SectionHeading({ id, index, title, intro }: SectionHeadingProps) {
  return (
    <div className="grid gap-7 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
      <div>
        <p className="font-mono text-sm tracking-[0.16em] text-sky uppercase">{index}</p>
        <h2 id={id} className="mt-5 text-[clamp(2.6rem,4.8vw,5rem)] leading-[0.92] font-semibold tracking-[-0.06em] text-white">{title}</h2>
      </div>
      {intro ? <p className="max-w-xl text-base leading-7 text-white/80 lg:justify-self-end">{intro}</p> : null}
    </div>
  );
}
