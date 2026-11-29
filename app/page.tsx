import Image from "next/image";
import { connection } from "next/server";
import { Suspense, type CSSProperties } from "react";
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
            <p className="wedding-date">
              <span className="detail-icon"><Icon name="calendar" size={19} /></span>
              <time className="detail-copy" dateTime={wedding.ceremony.dateTime}>
                <span>{wedding.weekday} · {wedding.ceremony.label}</span>
                <strong>{wedding.date}</strong>
              </time>
            </p>
            <a className="button primary hero-button" href="#rsvp">
              <Icon name="mail" size={18} /> RSVP for the wedding
            </a>
          </div>
          <figure className="hero-visual" aria-hidden="true">
            <div className="invitation-card" />
            <div className="invitation-curve">
              {Array.from("TOGETHER WITH OUR FAMILIES", (letter, index) => (
                <span key={index} style={{ "--letter-angle": `${-89 + index * 3.35}deg` } as CSSProperties}>{letter}</span>
              ))}
            </div>
            <Image className="invitation-monogram" src="/invitation-monogram.webp" alt="" width={350} height={520} />
            <div className="invitation-names">
              <span>{wedding.groom}</span>
              <small>and</small>
              <span>{wedding.bride}</span>
            </div>
            <p className="invitation-caption">Invite you to join in the<br />celebration of our marriage</p>
            <Image className="invitation-rings" src="/invitation-rings.webp" alt="" width={320} height={176} />
            <Image className="invitation-envelope" src="/invitation-envelope.webp" alt="" width={1000} height={661} sizes="(max-width: 760px) 80vw, 380px" />
            <Image className="invitation-floral invitation-floral-top" src="/invitation-floral-spray.webp" alt="" width={597} height={828} sizes="(max-width: 760px) 45vw, 200px" />
            <Image className="invitation-floral invitation-floral-bottom" src="/invitation-floral-spray.webp" alt="" width={597} height={828} sizes="(max-width: 760px) 45vw, 200px" />
          </figure>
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
