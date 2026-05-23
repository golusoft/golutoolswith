export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="container-wide pt-12 pb-8">
      <div className="max-w-3xl">
        {eyebrow && (
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 text-lg text-muted-foreground">{description}</p>
        )}
      </div>
    </section>
  );
}

export function ProseSection({ children }: { children: React.ReactNode }) {
  return (
    <section className="container-wide pb-20">
      <div className="prose prose-slate max-w-3xl dark:prose-invert
                      [&>h2]:mt-12 [&>h2]:scroll-mt-24 [&>h2]:text-2xl [&>h2]:font-bold
                      [&>h3]:mt-8 [&>h3]:text-xl [&>h3]:font-semibold
                      [&>p]:my-4 [&>p]:leading-relaxed [&>p]:text-foreground/85
                      [&>ul]:my-4 [&>ul]:list-disc [&>ul]:pl-6 [&>ul>li]:my-2
                      [&>ol]:my-4 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol>li]:my-2
                      [&_a]:text-primary [&_a]:underline-offset-2 hover:[&_a]:underline">
        {children}
      </div>
    </section>
  );
}
