import type { PackItem, ComparisonType } from "lib/pack-schema";
import { formatPackValue } from "lib/pack-schema";

type ComparisonCardProps = {
  item: PackItem;
  comparisonType: ComparisonType;
  valueLabel: string;
  revealValue: boolean;
  align?: "left" | "right";
};

export function ComparisonCard({
  item,
  comparisonType,
  valueLabel,
  revealValue,
  align = "left"
}: ComparisonCardProps) {
  const fallbackImage = `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80`;

  return (
    <article className={`comparison-card align-${align}`}>
      <div className="comparison-image-wrap">
        <img
          className="comparison-image"
          src={item.image_url ?? fallbackImage}
          alt={item.title}
        />
      </div>
      <div className="comparison-copy">
        <p className="eyebrow">{item.chapter ?? "Curated pack item"}</p>
        <h2>{item.title}</h2>
        <p className="comparison-meta">
          {item.source_pdf ?? item.image_search_term ?? "Pack content"}
        </p>
      </div>
      <div className={revealValue ? "value-chip is-revealed" : "value-chip"}>
        <span>{valueLabel}</span>
        <strong>
          {revealValue ? formatPackValue(item, comparisonType) : "Hidden"}
        </strong>
      </div>
    </article>
  );
}
