import Image from "next/image";
import { connection } from "next/server";
import { Suspense } from "react";
import { Icon } from "./icons";
import { RsvpForm } from "./rsvp-form";
import { rsvpIsClosed, wedding } from "./wedding";

async function WeddingRsvp() {
  await connection();
  return <RsvpForm initiallyClosed={rsvpIsClosed()} />;
}

export default function Home() {
  return (
    <>
      <header className="site-header" id="top">
        <a className="monogram" href="#top" aria-label={`${wedding.groom} and ${wedding.bride}, back to top`}>
          <span>{wedding.groom[0]}</span><Icon name="heart" size={14} /><span>{wedding.bride[0]}</span>
        </a>
        <a className="nav-rsvp" href="#rsvp">RSVP</a>
      </header>
      <main>
        <section className="hero" aria-labelledby="couple">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Together with their families</p>
            <h1 id="couple">{wedding.groom} <em>&amp;</em> {wedding.bride}</h1>
            <p className="invitation">Please join us as we say “I do.”</p>
            <div className="wedding-details">
              <p className="wedding-detail">
                <span className="detail-icon"><Icon name="calendar" size={19} /></span>
                <time className="detail-copy" dateTime={wedding.ceremony.dateTime}>
                  <span>{wedding.weekday} · {wedding.ceremony.label}</span>
                  <strong>{wedding.date}</strong>
                </time>
              </p>
              <p className="wedding-detail">
                <span className="detail-icon"><Icon name="pin" size={19} /></span>
                <span className="detail-copy">
                  <span>{wedding.venue.locality}</span>
                  <strong>{wedding.venue.name}</strong>
                </span>
              </p>
            </div>
            <a className="button primary hero-button" href="#rsvp">
              <Icon name="mail" size={18} /> RSVP for the wedding
            </a>
          </div>
          <figure className="hero-visual">
            <div className="photo">
              <Image src="/wedding-flowers-sage.webp" alt="Ivory wedding flowers tied with a sage green ribbon beside gold rings" fill sizes="(max-width: 760px) 92vw, 470px" preload />
            </div>
            <span className="photo-seal" aria-hidden="true"><Icon name="heart" size={25} /></span>
          </figure>
        </section>

        <section className="event-info" aria-labelledby="event-title">
          <h2 id="event-title">Wedding <em>details</em></h2>
          <div className="event-info-grid">
            <div>
              <h3>Venue</h3>
              <p><strong>{wedding.venue.name}</strong></p>
              <p>{wedding.venue.address}</p>
              <a className="detail-link" href={wedding.directionsUrl}>View on Google Maps</a>
            </div>
            <div>
              <h3>Schedule</h3>
              <dl className="event-schedule">
                <dt>Guest arrival</dt>
                <dd><time dateTime={wedding.arrival.dateTime}>{wedding.arrival.label}</time></dd>
                <dt>Wedding ceremony</dt>
                <dd><time dateTime={wedding.ceremony.dateTime}>{wedding.ceremony.label}</time></dd>
                <dt>Reception doors open</dt>
                <dd><time dateTime={wedding.reception.dateTime}>{wedding.reception.label}</time></dd>
              </dl>
              <p>The ceremony and reception are at the same venue.</p>
            </div>
            <div>
              <h3>Guest attire</h3>
              <p>Formal attire in sage green, olive green, brown, or champagne.</p>
              <a className="detail-link" href={wedding.invitationUrl}>View the full invitation</a>
            </div>
            <div>
              <h3>Guest notes</h3>
              <p>The celebration is for adults named on the invitation. Please put away phones and cameras during the ceremony. Photos are welcome at the reception.</p>
            </div>
          </div>
        </section>

        <section className="rsvp" id="rsvp" aria-labelledby="rsvp-title">
          <div className="section-ornament" aria-hidden="true"><span /><Icon name="heart" size={22} /><span /></div>
          <h2 id="rsvp-title">A Day to <em>Remember</em></h2>
          <div className="rsvp-intro">
            <p><strong>We’ve reserved a seat for you!</strong></p>
            <p>As much as we would love to celebrate with everyone we love, we’ve chosen to spend this special day with the people who mean the most to us. We kindly ask for your understanding that only the guests named on the invitation will be accommodated.</p>
            <p>We can’t wait to celebrate this beautiful day with you!</p>
            <p>Kindly confirm your attendance on or before <strong>{wedding.deadline}</strong>.</p>
          </div>
          <Suspense fallback={<div className="rsvp-card">Loading RSVP…</div>}>
            <WeddingRsvp />
          </Suspense>
        </section>
      </main>
      <footer>
        <Icon name="heart" size={17} />
        <p>With love, <span>{wedding.couple}</span></p>
      </footer>
    </>
  );
}
