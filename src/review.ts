/**
 * ?demo, ?egg=<id>, ?all and ?small open every place for reviewing, and save no progress. ?demo and ?all also show
 * the extended scenes; ?egg and ?small start without any wishes, so they show the small ones
 * until one comes true.
 */
const params = new URLSearchParams(location.search);
export const REVIEW = ['demo', 'egg', 'all', 'small'].some((p) => params.has(p));
/** ?date=2026-12-31 pretends that it is that day, to see an event. Progress is saved as usual. */
const pretend = new Date(`${params.get('date')}T12:00`);
export const today = () => (Number.isNaN(+pretend) ? new Date() : pretend);
export const START_SMALL = ['egg', 'small'].some((p) => params.has(p));
