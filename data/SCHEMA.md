# Game Pack JSON Schema

This note describes the current JSON shape used for history game packs in `data/`.

## Top-Level Structure

Each game pack is a JSON object with these top-level fields:

- `pack_id`: stable machine-readable identifier for the pack
- `title`: human-readable pack title
- `subtitle`: short descriptive subtitle
- `comparison_type`: the type of comparison used by the game
- `higher_label`: label for the "higher" action shown to players
- `lower_label`: label for the "lower" action shown to players
- `value_label`: label for the underlying value being compared
- `source`: metadata about where the pack content came from
- `items`: array of playable comparison items

## Source Object

The `source` object documents provenance for the pack.

Current fields:

- `textbook`: source book name
- `publisher`: source publisher
- `class`: class or level of the source material
- `folder`: source directory in this repo
- `notes`: array of plain-text curation notes

This object is informational. The game does not need it for gameplay, but it is useful for maintenance and auditing.

## Item Structure

Each element in `items` represents one playable entity.

Current fields:

- `id`: stable machine-readable identifier for the item
- `title`: player-facing item title
- `date_display`: formatted text shown to users when the value is revealed
- `value`: normalized comparable value object
- `chapter`: source chapter or section title
- `source_pdf`: source PDF filename in the repo
- `image_search_term`: text hint for finding or generating a suitable image later

## Value Object

The `value` object is the canonical field used for comparison logic.

Current fields:

- `year`: integer year used for ordering
- `month`: optional integer month
- `day`: optional integer day
- `precision`: the precision level of the available date
- `end_year`: optional end year for ranges

Supported `precision` values currently used:

- `day`
- `month`
- `year`
- `range`
- `decade`

Examples:

- exact day:
```json
{
  "year": 1945,
  "month": 5,
  "day": 8,
  "precision": "day"
}
```

- year only:
```json
{
  "year": 1919,
  "precision": "year"
}
```

- date range:
```json
{
  "year": 1914,
  "end_year": 1918,
  "precision": "range"
}
```

## Comparison Rules

For chronology packs:

- earlier items have lower normalized time values
- later items have higher normalized time values
- the UI can map this to `Earlier` and `Later`

The backend or frontend should compare using:

1. `year`
2. then `month` if present
3. then `day` if present

If two items resolve to the same comparable value, gameplay should either:

- avoid sampling that pair, or
- implement tie handling explicitly

## Notes On Images

The current pack format does not yet store final image assets.

For now, each item includes:

- `image_search_term`

Later we can replace or extend this with fields such as:

- `image_url`
- `image_path`
- `image_alt`
- `image_credit`

## Example Shape

```json
{
  "pack_id": "ncert_history",
  "title": "NCERT History: Historical Events",
  "subtitle": "Major dated events curated from NCERT Class 9 and Class 10 History",
  "comparison_type": "chronology",
  "higher_label": "Later",
  "lower_label": "Earlier",
  "value_label": "Date",
  "source": {
    "textbook": "India and the Contemporary World",
    "publisher": "NCERT",
    "class": "IX-X",
    "folder": "sources/ncert_history_09 and sources/ncert_history_10",
    "notes": [
      "Curated from NCERT history PDFs."
    ]
  },
  "items": [
    {
      "id": "bastille_stormed_1789_07_14",
      "title": "The Bastille was stormed in Paris",
      "date_display": "14 July 1789",
      "value": {
        "year": 1789,
        "month": 7,
        "day": 14,
        "precision": "day"
      },
      "chapter": "The French Revolution",
      "source_pdf": "iess301.pdf",
      "image_search_term": "storming of the Bastille 14 July 1789"
    }
  ]
}
```

## Future Extensions

Likely future fields:

- `category`
- `class_level`
- `difficulty`
- `tags`
- `image_url`
- `image_path`
- `aliases`
- `description`

The current schema is intentionally simple: enough to support gameplay, provenance, and later media enrichment.
