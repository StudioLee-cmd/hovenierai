// Northstar own-site template (clusters/seo/own-sites/template): the days an article was written and renewed.
// A renewed article shows both, each with its own label. An article never renewed shows one date.
const day = new Intl.DateTimeFormat('nl-NL', { timeZone: 'Europe/Amsterdam', day: 'numeric', month: 'long', year: 'numeric' });

export default function ArticleDates({ written, updated }: { written: string; updated?: string }) {
    const first = new Date(written);
    const last = updated ? new Date(updated) : null;
    if (!last || Number.isNaN(last.getTime()) || day.format(last) === day.format(first) || last < first) {
        return <time dateTime={written}>{day.format(first)}</time>;
    }
    return (
        <span className="flex flex-wrap gap-x-4 gap-y-1">
            <span>Geschreven: <time dateTime={written}>{day.format(first)}</time></span>
            <span>Bijgewerkt: <time dateTime={updated}>{day.format(last)}</time></span>
        </span>
    );
}
