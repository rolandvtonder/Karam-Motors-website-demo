import { useEffect, useRef, useState } from 'react'
import { SITE, mapsUrl, whatsappUrl } from '../data/site'
import { ArrowLong, Pin, Phone, Mail, Clock, WhatsApp, Star } from './icons.jsx'
import './Contact.css'

/* The map is a plain Google Maps embed (no API key). It is only attached once
   the section is near the viewport, so the third-party frame never competes
   with the hero for bandwidth. */
const EMBED =
  'https://www.google.com/maps?q=' +
  encodeURIComponent(SITE.address.mapQuery) +
  '&z=15&output=embed'

export default function Contact() {
  const mapRef = useRef(null)
  const [showMap, setShowMap] = useState(false)

  useEffect(() => {
    const el = mapRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShowMap(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const wa = whatsappUrl('Hi Karam Motors, ')

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="shell contact__grid">
        <div className="contact__info">
          <p className="eyebrow" data-reveal>
            Visit the showroom
          </p>
          <h1 className="section-title contact__title" id="contact-title" data-reveal>
            Come and see us
          </h1>
          <p className="contact__moved" data-reveal style={{ '--i': 1 }}>
            We&rsquo;ve moved. After more than four decades on Oxford Street in
            Randburg, you&rsquo;ll now find us on the corner of Frederick and
            Cedar Road in Fourways.
          </p>

          <dl className="contact__list" data-reveal style={{ '--i': 2 }}>
            <div>
              <dt>
                <Pin className="contact__icon" />
                <span>Address</span>
              </dt>
              <dd>
                {SITE.address.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </dd>
            </div>
            <div>
              <dt>
                <Phone className="contact__icon" />
                <span>Phone</span>
              </dt>
              <dd>
                <span>
                  <a href={SITE.phone.href}>{SITE.phone.display}</a> (office)
                </span>
                <span>
                  <a href={SITE.cell.href}>{SITE.cell.display}</a> (Greg, cell)
                </span>
              </dd>
            </div>
            <div>
              <dt>
                <Mail className="contact__icon" />
                <span>Email</span>
              </dt>
              <dd>
                <a href={'mailto:' + SITE.email}>{SITE.email}</a>
              </dd>
            </div>
            <div>
              <dt>
                <Clock className="contact__icon" />
                <span>Hours</span>
              </dt>
              <dd>
                <table className="contact__hours">
                  <tbody>
                    {SITE.hours.map((h) => (
                      <tr key={h.days}>
                        <th scope="row">{h.days}</th>
                        <td>{h.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </dd>
            </div>
          </dl>

          <div className="contact__actions" data-reveal style={{ '--i': 3 }}>
            <a className="solid-btn" href={mapsUrl()} target="_blank" rel="noreferrer">
              <span>Get directions</span>
              <ArrowLong className="solid-btn__arrow" />
            </a>
            {wa ? (
              <a className="contact__alt" href={wa} target="_blank" rel="noreferrer">
                <WhatsApp className="contact__icon" />
                <span>WhatsApp us</span>
              </a>
            ) : (
              <a className="contact__alt" href={SITE.phone.href}>
                <Phone className="contact__icon" />
                <span>Call {SITE.phone.display}</span>
              </a>
            )}
            <a className="contact__alt" href={SITE.googleReview} target="_blank" rel="noreferrer">
              <Star className="contact__icon" />
              <span>Review us on Google</span>
            </a>
          </div>
        </div>

        <div className="contact__map" ref={mapRef} data-reveal style={{ '--i': 1 }}>
          {showMap ? (
            <iframe
              title="Map showing Karam Motors on the corner of Frederick and Cedar Road, Fourways"
              src={EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : null}
          <a className="contact__map-link" href={mapsUrl()} target="_blank" rel="noreferrer">
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  )
}
