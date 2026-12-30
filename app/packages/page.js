import LinkButton from "@/components/UI/Buttons/LinkButton";
import Footer from "@/components/UI/Footer/Footer";
import Header from "@/components/UI/Header/Header";
import FaqSection from "@/components/UI/Layout/Sections/FaqSection/FaqSection";
import TestimonialsSection from "@/components/UI/Layout/Sections/TestimonialsSection/TestimonialsSection";
import AutorenewRoundedIcon from "@mui/icons-material/AutorenewRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CleaningServicesOutlinedIcon from "@mui/icons-material/CleaningServicesOutlined";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import Container from "@mui/material/Container";
import { getGoogleReviews } from "@/utlis/googleReviews";
import {
  addOns,
  deepChecklist,
  deepHighlights,
  deepHomeSpec,
  deepPackages,
  priceExGst,
  regularChecklist,
  regularHighlights,
  regularHomeSpec,
  regularPackages,
} from "@/utlis/packagesData";
import PackageTabs from "./PackageTabs";
import styles from "./PackagesPage.module.scss";

const title = "House Cleaning Packages & Prices Tauranga | Luxury Cleaning";
const description =
  "Tauranga house cleaning prices: regular cleaning from $110 + GST per visit and deep house cleaning from $340 + GST. See what's included and optional extras.";

export const metadata = {
  title,
  description,
  metadataBase: new URL("https://luxurycleaning.nz"),
  alternates: { canonical: "https://luxurycleaning.nz/packages" },
  openGraph: {
    title,
    description,
    url: "https://luxurycleaning.nz/packages",
    siteName: "Luxury Cleaning",
    images: [{ url: "/home/regular-cleaning.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

const faqs = [
  {
    q: "What if my home is a different size?",
    a: `Our starting prices are for a home with ${regularHomeSpec}. A smaller home may cost less and a bigger one may cost more. We'll visit for free and give you one fixed price before we start.`,
  },
  {
    q: "Do the prices include GST?",
    a: "No. All prices are shown plus GST, which is 15%.",
  },
  {
    q: "Is inside the oven included?",
    a: "Yes. Every clean includes a light wipe-down inside the oven. It doesn't remove baked-on grease, so if your oven needs more, you can add deep oven cleaning from $150 + GST. We'll confirm the price after seeing your oven at the free home visit.",
  },
  {
    q: "Am I locked into a contract for regular cleaning?",
    a: "Never. You can pause, change your frequency or cancel any time.",
  },
  {
    q: "How do I add extras?",
    a: "Tell us which ones you'd like when you request your quote, or ask us at your free home visit.",
  },
];

const trustItems = [
  "Free home visit",
  "Fixed price before we start",
  "No lock-in contracts",
  "Money-back guarantee",
];

function PackageGrid({ packages, highlights, service, perVisit = false }) {
  return (
    <div className={styles.packages}>
      {packages.map((item) => (
        <article
          key={item.title}
          className={[
            styles.package,
            item.badge && styles.featured,
            item.tone === "dark" && styles.dark,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {item.badge && <span className={styles.badge}>{item.badge}</span>}
          <h3>{item.title}</h3>
          <p className={styles.body}>{item.body}</p>
          <p className={styles.price}>
            <span>From</span>
            <strong>{priceExGst(item.price)}</strong>
            <span>{perVisit ? "+ GST / visit" : "+ GST"}</span>
          </p>
          <LinkButton
            href={item.url}
            variant={item.badge ? "contained" : "outlined"}
            size="large"
            fullWidth
            className={styles.packageButton}
            aria-label={`Get my fixed price: ${item.title} ${service}`}
          >
            Get my fixed price
          </LinkButton>

          {item.adds ? (
            <>
              <h4>Everything in {item.buildsOn}, and</h4>
              <TickList items={item.adds} strong />
            </>
          ) : (
            <>
              <h4>Included</h4>
              <TickList items={highlights} />
            </>
          )}

          {item.addOns && (
            <div className={styles.packageAddOns}>
              <h4>Optional add-ons</h4>
              <ul>
                {item.addOns.map((addOn) => (
                  <li key={addOn.title}>
                    <span>{addOn.title}</span>
                    <span>
                      From <strong>{priceExGst(addOn.price)}</strong> + GST
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

function CustomPlanNote() {
  return (
    <p className={styles.planNote}>
      <strong>Need something different?</strong>{" "}
      We can customise your cleaning plan after a free home visit. If there are areas you don&apos;t need
      cleaned, your price may be lower.
    </p>
  );
}

function Checklist({ title, groups }) {
  return (
    <details className={styles.checklist}>
      <summary>
        <span>{title}</span>
        <ExpandMoreRoundedIcon aria-hidden="true" />
      </summary>
      <div className={styles.checklistGroups}>
        {groups.map((group) => (
          <div key={group.area}>
            <h4>{group.area}</h4>
            <TickList items={group.items} />
          </div>
        ))}
      </div>
    </details>
  );
}

function TickList({ items, strong = false }) {
  return (
    <ul className={`${styles.tickList} ${strong ? styles.tickListStrong : ""}`}>
      {items.map((item) => (
        <li key={item}>
          <CheckCircleRoundedIcon aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function RegularCleaning() {
  return (
    <section className={styles.panel}>
      <Container maxWidth="xl">
        <h2 className={styles.srOnly}>Regular Cleaning packages</h2>
        <p className={styles.spec}>
          Starting prices for a home with <strong>{regularHomeSpec}</strong>.
        </p>
        <PackageGrid
          packages={regularPackages}
          highlights={regularHighlights}
          service="cleaning"
          perVisit
        />
        <CustomPlanNote />
        <Checklist
          title="See the full regular cleaning checklist"
          groups={regularChecklist}
        />
      </Container>
    </section>
  );
}

function PriceFactors() {
  const phoneDisplay = process.env.PHONE || "07 572 2255";
  const phoneHref = `tel:${phoneDisplay.replace(/[^\d+]/g, "")}`;

  return (
    <section id="final-price" className={styles.section}>
      <Container maxWidth="xl">
        <div className={styles.finalPrice}>
          <div className={styles.heading}>
            <h2>What changes the price?</h2>
            <p>
              All our package prices are starting prices. Your final price
              depends on the size and condition of your home.
            </p>
          </div>
          <div className={styles.priceFactors}>
            <div>
              <h3>It may cost less if:</h3>
              <ul>
                <li>Your home is smaller</li>
                <li>It&apos;s already fairly clean</li>
                <li>There are areas you don&apos;t need cleaned</li>
              </ul>
            </div>
            <div>
              <h3>It may cost more if:</h3>
              <ul>
                <li>Your home is larger</li>
                <li>There&apos;s a lot of dust build-up</li>
                <li>The walls have a lot of marks and need a full wash</li>
              </ul>
            </div>
            <div>
              <h3>Not included in any package</h3>
              <ul>
                <li>Shower glass treatment</li>
                <li>Deep oven cleaning</li>
                <li>Carpet shampoo</li>
              </ul>
              <p>You can add these to your clean. We&apos;ll confirm the price after visiting your home.</p>
            </div>
          </div>
          <div className={styles.visit}>
            <p>
              <strong>Want peace of mind?</strong>{" "}
              Book a free home visit and you&apos;ll know the exact price before we start.
            </p>
            <div className={styles.visitActions}>
              <LinkButton href={phoneHref} variant="contained" size="large">
                Call {phoneDisplay}
              </LinkButton>
              <LinkButton
                href="/get-a-quote#quote-form"
                variant="outlined"
                size="large"
              >
                Book online
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function DeepHouseCleaning() {
  return (
    <>
      <section className={styles.panel}>
        <Container maxWidth="xl">
          <h2 className={styles.srOnly}>Deep House Cleaning packages</h2>
          <p className={styles.spec}>
            Starting prices for a home with <strong>{deepHomeSpec}</strong>.{" "}
            <a href="#final-price">What changes the price?</a>
          </p>
          <PackageGrid
            packages={deepPackages}
            highlights={deepHighlights}
            service="deep house cleaning"
          />
          <CustomPlanNote />
          <Checklist
            title="See the full checklist for every deep clean"
            groups={deepChecklist}
          />
        </Container>
      </section>
      <PriceFactors />
    </>
  );
}

// /packages?category=deep-house-cleaning (or regular-cleaning) opens that tab, e.g. from Google Ads.
// Read on the server so the right packages show from the first paint.
export default async function PackagesPage({ searchParams }) {
  const { category } = await searchParams;

  return (
    <>
      <Header showBackgroundColor={1} />
      <main className={styles.page}>
        <section className={styles.intro}>
          <Container maxWidth="xl">
            <p className={styles.eyebrow}>Packages &amp; prices · Tauranga</p>
            <h1>House cleaning packages</h1>
            <p className={styles.lede}>
              Choose the clean you need and see what it costs. We&apos;ll confirm
              your fixed price at a free home visit, with no obligation.
            </p>
            <ul className={styles.trust}>
              {trustItems.map((item) => (
                <li key={item}>
                  <CheckCircleRoundedIcon aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <PackageTabs
          label="What kind of clean do you need?"
          initialTab={category}
          tabs={[
            {
              id: "regular-cleaning",
              title: "Regular Cleaning",
              description: "Ongoing upkeep, as often as you like",
              icon: <AutorenewRoundedIcon />,
              content: <RegularCleaning />,
            },
            {
              id: "deep-house-cleaning",
              anchors: ["final-price"],
              title: "Deep House Cleaning",
              description: "A one-off, top-to-bottom clean",
              icon: <CleaningServicesOutlinedIcon />,
              content: <DeepHouseCleaning />,
            },
          ]}
        />

        <section id="extras" className={styles.section}>
          <Container maxWidth="xl">
            <div className={styles.heading}>
              <h2>Optional extras</h2>
              <p>
                Add any of these to a regular or deep clean, if your package
                doesn&apos;t already include them.
              </p>
            </div>
            <ul className={styles.addOns}>
              {addOns.map((item) => (
                <li key={item.title}>
                  <span>{item.title}</span>
                  <span className={styles.addOnPrice}>
                    <strong>
                      {item.from && "From "}
                      {priceExGst(item.price)} + GST
                    </strong>
                    {item.unit && <small>{item.unit}</small>}
                  </span>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <TestimonialsSection
          htmlId="testimonials"
          reviews={getGoogleReviews(3)}
          flushTop
        />
        <FaqSection
          htmlId="faq"
          eyebrow="Good to know"
          headline="Questions about pricing"
          faqs={faqs}
        />
      </main>
      <Footer showCTA={false} />
    </>
  );
}
