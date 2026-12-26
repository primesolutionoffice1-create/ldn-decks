// Public trust facts the site is allowed to show.
// Google rating is one config object so the next refresh is a single edit.
// Do not copy this rating into JSON-LD. Self-serving review
// markup on the business's own pages is not eligible for review stars.

export const TRUST = {
  programs: [
    {
      id: 'trexpro-contractor',
      label: 'TrexPro Contractor',
      confirmedOn: '2026-10-31',
    },
  ],
  google: {
    // Turn this off to hide the rating slot without removing the config.
    show: true,
    ratingValue: 5.0,
    asOf: '2026-11-27',
    asOfLabel: 'Nov 27, 2026',
    profileUrl: 'https://www.google.com/maps?cid=10508603141052545545',
    placeId: 'ChIJPemJZw5FtokRCbr9O-EO1pE',
    writeReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJPemJZw5FtokRCbr9O-EO1pE',
  },
};

const PROGRAM_CONFIRMED = 'Confirmed by the owner on October 31, 2026.';

export function programConfirmation(program) {
  const note = typeof program?.note === 'string' ? program.note.trim() : '';
  return note ? `${PROGRAM_CONFIRMED} ${note}` : PROGRAM_CONFIRMED;
}

const HTTP_URL = /^https?:\/\/\S+$/i;

export function visibleGoogleRating(google = TRUST.google) {
  if (!google || google.show !== true) return null;
  const ratingValue = Number(google.ratingValue);
  if (!Number.isFinite(ratingValue) || ratingValue <= 0) return null;
  if (!HTTP_URL.test(google.profileUrl || '')) return null;
  if (typeof google.asOfLabel !== 'string' || !google.asOfLabel.trim()) return null;
  return {
    ratingValue,
    asOf: google.asOf,
    asOfLabel: google.asOfLabel.trim(),
    profileUrl: google.profileUrl,
    writeReviewUrl: HTTP_URL.test(google.writeReviewUrl || '') ? google.writeReviewUrl : '',
  };
}
