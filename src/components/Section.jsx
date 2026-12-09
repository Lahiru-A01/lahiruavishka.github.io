export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto grid w-[min(1040px,100%-40px)] gap-5 border-t border-line py-12 md:grid-cols-[200px_1fr] md:gap-10 md:py-16">
      <h2 className="text-[15px] font-bold text-muted">{title}</h2>
      <div className="max-w-[720px]">{children}</div>
    </section>
  );
}
