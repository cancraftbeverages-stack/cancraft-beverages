import Image from "next/image";
import Link from "next/link";
import { Rubik } from "next/font/google";
import { CallLink } from "@/components/ui/CallLink";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { company } from "@/content/company";
import { privacyPolicy } from "@/content/privacyPolicy";
import { cn } from "@/lib/utils";
import { CanStageWall } from "./CanStageWall";
import {
  SEAM_HEIGHT,
  SEAM_WIDTH,
  STAGE_HEIGHT,
  STAGE_WIDTH,
  seamTiles,
  stageTiles,
  type Tile,
} from "./mosaic";
import s from "./infinity.module.css";

// Rubik is the closest open typeface to the lettering on the can. Loaded on this page only.
const rubik = Rubik({ subsets: ["latin"], style: ["normal", "italic"], display: "swap" });

/** The existing enquiry form, with INFINITY (buy or distribute) already selected. */
const ENQUIRY_HREF = "/start-your-project?enquiry=infinity";
const MEDIA = "/media/infinity/campaign";

function Tiles({ tiles }: { tiles: Tile[] }) {
  return tiles.map(({ points, fill, delay }) => (
    <polygon
      key={points}
      points={points}
      fill={fill}
      stroke={fill}
      className={delay === undefined ? undefined : s.tile}
      style={delay === undefined ? undefined : { animationDelay: `${delay}ms`, transitionDelay: `${delay}ms` }}
    />
  ));
}

/** The name set as it is on the can: solid INFINITY BOOST, outlined CLASSIC. */
function Wordmark({ classic = false }: { classic?: boolean }) {
  return (
    <>
      INFINITY BOOST{classic ? <span className={s.outline}> CLASSIC</span> : null}
    </>
  );
}

// In-page links use next/link too: a plain "#" link adds a history entry the router does not know, and
// Back from the enquiry form would then leave the form on screen.
export function InfinityLanding() {
  return (
    <div className={cn(s.page, rubik.className)}>
      <header className={s.header}>
        <Link href={company.ownBrand.href} className={s.wordmark}>
          <Wordmark />
        </Link>
        <nav aria-label="INFINITY" className={s.nav}>
          <Link href="#the-can" className={s.navLink}>
            The can
          </Link>
          <Link href="#lifestyle" className={s.navLink}>
            Lifestyle
          </Link>
          <Link href="#distribution" className={s.navCta}>
            Distribution
          </Link>
        </nav>
      </header>

      <section className={s.hero} aria-labelledby="infinity-hero">
        <div className={s.heroPhoto}>
          <Image
            src={`${MEDIA}/urban-steps.webp`}
            alt="Young man in a blue jacket and headphones sitting on city steps, holding up a blue and silver INFINITY BOOST can"
            fill
            priority
            sizes="(min-width: 900px) 62vw, 100vw"
            className={s.heroImage}
          />
          <svg
            viewBox={`0 0 ${SEAM_WIDTH} ${SEAM_HEIGHT}`}
            className={s.seam}
            aria-hidden="true"
            focusable="false"
          >
            <Tiles tiles={seamTiles()} />
          </svg>
        </div>
        <div className={s.heroCopy}>
          <h1 id="infinity-hero" className={s.heroTitle}>
            <span>Own your moment.</span> <span>Enter the INFINITY.</span>
          </h1>
          <p className={s.heroText}>
            Meet INFINITY BOOST CLASSIC — an energy drink designed for people who keep moving,
            creating and pushing forward.
          </p>
          <div className={s.actions}>
            <Link href="#the-can" className={cn(s.button, s.buttonPrimary)}>
              Explore INFINITY
            </Link>
            <Link href={ENQUIRY_HREF} className={cn(s.button, s.buttonOutline)}>
              Become a distributor
            </Link>
          </div>
        </div>
      </section>

      <section id="the-can" className={s.showcase} aria-labelledby="infinity-can">
        <Image
          src={`${MEDIA}/can-studio-wide.webp`}
          alt=""
          fill
          sizes="(min-width: 900px) 135vw, 1px"
          className={s.showcaseWide}
        />
        <h2 id="infinity-can" className={s.showcaseTitle}>
          Meet INFINITY BOOST CLASSIC
        </h2>
        <div className={s.showcaseCan}>
          <Image
            src={`${MEDIA}/can-studio.webp`}
            alt="INFINITY BOOST CLASSIC 250 ml aluminium can with blue and silver triangles, covered in water droplets"
            width={1356}
            height={1780}
            sizes="(min-width: 900px) 1px, 100vw"
          />
        </div>
        <dl className={s.facts}>
          <div>
            <dt>Size</dt>
            <dd>250 ml</dd>
          </div>
          <div>
            <dt>Can</dt>
            <dd>Aluminium, with a silver lid and ring pull</dd>
          </div>
          <div>
            <dt>Design</dt>
            <dd>Blue and silver geometric triangles</dd>
          </div>
          <div>
            <dt>Vitamins</dt>
            <dd>B3, B5 and B6, as shown on the can</dd>
          </div>
        </dl>
      </section>

      <section id="lifestyle" className={s.lifestyle} aria-labelledby="infinity-lifestyle">
        <h2 id="infinity-lifestyle" className={s.lifestyleTitle}>
          Made for the moments that move you
        </h2>
        <div className={cn(s.shot, s.shotCourt)}>
          <Image
            src={`${MEDIA}/basketball-court.webp`}
            alt="Basketball player resting one foot on the ball beside an outdoor court, can in hand"
            fill
            sizes="(min-width: 900px) 34vw, 84vw"
          />
        </div>
        <div className={cn(s.shot, s.shotCyclist)}>
          <Image
            src={`${MEDIA}/waterfront-cyclist.webp`}
            alt="Cyclist pausing beside a road bike on a waterfront path at sunset with an INFINITY BOOST can"
            fill
            sizes="(min-width: 900px) 62vw, 100vw"
          />
        </div>
        <div className={cn(s.shot, s.shotJacket)}>
          <Image
            src={`${MEDIA}/silver-jacket.webp`}
            alt="Woman in blue sunglasses and a silver jacket holding out an INFINITY BOOST can against a blue wall"
            fill
            sizes="(min-width: 900px) 42vw, 84vw"
          />
        </div>
        <div className={cn(s.shot, s.shotRooftop)}>
          <Image
            src={`${MEDIA}/city-rooftop.webp`}
            alt="Man in a royal blue jacket leaning on a rooftop wall above the city at golden hour"
            fill
            sizes="(min-width: 900px) 54vw, 100vw"
          />
        </div>
      </section>

      <section className={s.mindset} aria-labelledby="infinity-mindset">
        <div className={cn(s.face, s.faceLeft)}>
          <Image
            src={`${MEDIA}/studio-profile.webp`}
            alt="Profile of a woman with short dark hair holding a chilled INFINITY BOOST CLASSIC can close to her face"
            fill
            sizes="(min-width: 900px) 40vw, 50vw"
          />
        </div>
        <div className={s.mindsetCopy}>
          <h2 id="infinity-mindset">
            <span>Not just</span> <span>a moment.</span> <span>A mindset.</span>
          </h2>
          <p>
            For the ones who keep moving. For the ones who make things happen. For everyone who
            brings their own energy to every moment.
          </p>
        </div>
        <div className={cn(s.face, s.faceRight)}>
          <Image
            src={`${MEDIA}/studio-sunglasses.webp`}
            alt="Woman in dark sunglasses and silver chains raising an INFINITY BOOST CLASSIC can to her lips"
            fill
            sizes="(min-width: 900px) 40vw, 50vw"
          />
        </div>
      </section>

      <section className={s.stage} aria-labelledby="infinity-stage">
        <CanStageWall className={s.wall}>
          <svg
            viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
            preserveAspectRatio="xMidYMid slice"
            focusable="false"
          >
            <Tiles tiles={stageTiles()} />
          </svg>
        </CanStageWall>
        <h2 id="infinity-stage" className={s.stageTitle}>
          <Wordmark classic />
        </h2>
        <Image
          src={`${MEDIA}/can-cutout.webp`}
          alt="Front of the INFINITY BOOST CLASSIC 250 ml can"
          width={554}
          height={1434}
          sizes="(min-width: 900px) 300px, 210px"
          className={s.stageCan}
        />
        <p className={s.stageText}>
          Blue on one side, silver on the other, split on the diagonal. You&apos;ll know it when you
          see it.
        </p>
      </section>

      <section id="distribution" className={s.distribution} aria-labelledby="infinity-distribution">
        <div className={s.distributionPhoto}>
          <Image
            src={`${MEDIA}/can-in-hand.webp`}
            alt="Hand holding out a chilled INFINITY BOOST CLASSIC can in front of a blue wall"
            fill
            sizes="(min-width: 900px) 44vw, 100vw"
          />
        </div>
        <div className={s.distributionCopy}>
          <h2 id="infinity-distribution">Bring INFINITY to your market</h2>
          <p>
            Interested in distributing INFINITY? Partner with {company.legalName} and explore
            distribution opportunities.
          </p>
          <Link href={ENQUIRY_HREF} className={cn(s.button, s.buttonLight)}>
            Enquire about distribution
          </Link>
          <p className={s.direct}>
            Prefer to talk? <CallLink>Call {company.contact.phoneDisplay}</CallLink> or{" "}
            <WhatsAppLink message="Hello, I would like to know more about distributing INFINITY.">
              message us on WhatsApp
            </WhatsAppLink>
            .
          </p>
        </div>
      </section>

      <footer className={s.footer}>
        <p className={s.footerMark}>
          <Wordmark classic />
        </p>
        <div className={s.footerDetails}>
          <p>
            A brand of {company.legalName}
            <br />
            {company.factory.display}
          </p>
          <ul>
            <li>
              <Link href="/">cancraftbeverages.com</Link>
            </li>
            <li>
              <a href={`mailto:${company.contact.email}`}>{company.contact.email}</a>
            </li>
            <li>
              <CallLink>{company.contact.phoneDisplay}</CallLink>
            </li>
          </ul>
          <ul>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href={privacyPolicy.path}>Privacy policy</Link>
            </li>
          </ul>
        </div>
        <p className={s.copyright}>
          © {new Date().getFullYear()} {company.legalName}. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
