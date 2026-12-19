/* Business details in one place - every section reads from here, so a new
   phone number or a change of hours is a one-line edit. */

export const FOUNDED = 1980

export const SITE = {
  name: 'Karam Motors',
  tagline: 'Quality pre-owned cars since 1980',
  address: {
    lines: ['Cnr Frederick and Cedar Road', 'Fourways'],
    mapQuery: 'Cnr Frederick Road and Cedar Road, Fourways, Johannesburg',
  },
  phone: { display: '011 792 9339', href: 'tel:+27117929339' },
  cell: { display: '083 601 8044', href: 'tel:+27836018044' },
  email: 'gtkaram1@mweb.co.za',
  /* Greg's cell. Every WhatsApp button hides itself if this is blank. Digits
     only, with the country code. */
  whatsapp: '27836018044',
  instagram: 'https://www.instagram.com/karammotorscc/',
  /* opens the "write a review" box on Karam Motors' Google listing */
  googleReview:
    'https://search.google.com/local/writereview?placeid=ChIJoznxAt10lR4R2pPV7sthxJM',
  hours: [
    { days: 'Monday – Friday', time: '08:00 – 17:00' },
    { days: 'Saturday', time: '09:00 – 12:00' },
    { days: 'Sunday & public holidays', time: 'Closed' },
  ],
}

export const FINANCE_PARTNERS = [
  'ABSA',
  'Marquis Finance',
  'MFC',
  'Standard Bank',
  'WesBank',
]

export const yearsInBusiness = () => new Date().getFullYear() - FOUNDED

export const mapsUrl = () =>
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(SITE.address.mapQuery)

export const mailto = (to, subject, body = '') =>
  'mailto:' +
  to +
  '?subject=' +
  encodeURIComponent(subject) +
  (body ? '&body=' + encodeURIComponent(body) : '')

export const whatsappUrl = (text) =>
  SITE.whatsapp
    ? 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(text)
    : null
