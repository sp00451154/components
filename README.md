# Angular Material date range filter reproduction

[Open in StackBlitz](https://stackblitz.com/github/sp00451154/components/tree/repro-datepicker-end-filter?file=src%2Fmain.ts) or run locally with Node 24, `npm ci` and `npm start`.

Both forms select January 1–2, 2020. Each button replaces the filter function and leaves the dates alone.

1. **Block January 2 instead** changes the blocked day from the start to the end. The form should stay invalid, with a filter error on January 2.
2. **Allow both dates** removes the restriction on January 2 in a separate form. The form should become valid.

Reload to repeat. [See the result in Chrome with Material 22.2.5](result.png).
