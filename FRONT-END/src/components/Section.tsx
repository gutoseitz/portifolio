import type { ReactNode } from "react";

type Props = { id: string; title: string; children: ReactNode };

const Section = ({ id, title, children }: Props) => {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <h2
        data-reveal
        className="mb-10 text-4xl leading-tight font-bold tracking-tight text-balance md:text-5xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
};

export default Section;
