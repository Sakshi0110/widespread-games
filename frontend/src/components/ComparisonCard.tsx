import type { PackItem, ComparisonType } from "lib/pack-schema";
import { formatPackValue, getItemVisualSeed } from "lib/pack-schema";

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
  const visualSeed = getItemVisualSeed(item);
  const hue = visualSeed % 360;
  const accentHue = (hue + 48) % 360;
  const visualStyle = {
    background: `linear-gradient(135deg, hsla(${hue}, 78%, 90%, 0.92), hsla(${accentHue}, 84%, 82%, 0.96))`
  };

  return (
    <article className={`comparison-card align-${align}`}>
      <div className="comparison-image-wrap comparison-poster" style={visualStyle}>
        <span className="comparison-poster-label">
          {item.chapter ?? "History pack"}
        </span>
        <strong className="comparison-poster-title">{item.title}</strong>
        <span className="comparison-poster-meta">
          {item.image_search_term ?? item.source_pdf ?? "Curated pack item"}
        </span>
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
