/* Data zapisana jako "RRRR-MM-DD" → czytelny zapis w języku aplikacji.
   Składana z części (nie new Date(tekst)), bo ten zapis przeglądarka czyta
   jako UTC i na zachód od Greenwich pokazałaby dzień wcześniej. */
export function formatDay(iso, lang) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  if (!m) return iso || "";
  return new Date(+m[1], +m[2] - 1, +m[3])
    .toLocaleDateString(lang === "pl" ? "pl-PL" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
}
