import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow?: string;
  title: string;
  body: string;
  aside?: ReactNode;
};

export function PageIntro({ eyebrow, title, body, aside }: PageIntroProps) {
  return (
    <section className="page-intro">
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        <p className="page-copy">{body}</p>
      </div>
      {aside ? <div className="page-intro-aside">{aside}</div> : null}
    </section>
  );
}
