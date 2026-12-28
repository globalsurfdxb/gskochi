type Props = { lines: [string, string]; hero?: boolean };

/** A page title that always sits on exactly two lines. Check any new wording from 320px to 1920px. */
export function PageTitle({ lines, hero }: Props) {
  return (
    <h1 tabIndex={-1} className={hero ? "page-title-hero" : "page-title"}>
      <span>{lines[0]}</span> <span>{lines[1]}</span>
    </h1>
  );
}
