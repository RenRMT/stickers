/**
 * ?demo, ?egg=<id>, ?all and ?small open every place for reviewing, and save no progress. ?demo and ?all also show
 * the extended scenes; ?egg and ?small start without any wishes, so they show the small ones.
 */
const params = new URLSearchParams(location.search);
export const REVIEW = ['demo', 'egg', 'all', 'small'].some((p) => params.has(p));
export const START_SMALL = ['egg', 'small'].some((p) => params.has(p));
