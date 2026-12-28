/**
 * Shows the first letters of an organization with the rest masked.
 * Only those letters exist in the code, so the page source can't reveal more.
 */
export function Company({ hint }: { hint: string }) {
  return (
    <span className="company">
      {hint}
      <span className="company-mask" aria-hidden="true" />
      <span className="sr-only">, rest of name hidden</span>
    </span>
  );
}
