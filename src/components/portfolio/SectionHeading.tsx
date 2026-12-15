export function SectionHeading({ id, title }: { id: string; title: string }) {
  return <h2 className="section-title" id={id}>{title}<span aria-hidden="true">.</span></h2>;
}
