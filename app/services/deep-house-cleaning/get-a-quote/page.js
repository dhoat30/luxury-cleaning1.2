import Footer from "@/components/UI/Footer/Footer";
import Header from "@/components/UI/Header/Header";
import TestimonialsSection from "@/components/UI/Layout/Sections/TestimonialsSection/TestimonialsSection";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import Container from "@mui/material/Container";
import { getGalleryImages } from "@/utlis/galleryImages";
import { getGoogleReviews } from "@/utlis/googleReviews";
import { deepPackages } from "@/utlis/packagesData";
import QuoteActions from "./QuoteActions";
import QuotePhotoGrid from "./QuotePhotoGrid";
import SpringCleaningQuoteForm from "./SpringCleaningQuoteForm";
import styles from "./SpringCleaningQuotePage.module.scss";

export const metadata = {
  title: "Deep House Cleaning Quote Tauranga | Fixed Price",
  description:
    "Request a fixed-price deep house cleaning quote for your Tauranga or Bay of Plenty home. Free home visit, completed checklist, and money-back guarantee.",
  metadataBase: new URL("https://luxurycleaning.nz"),
  alternates: {
    canonical: "https://luxurycleaning.nz/services/deep-house-cleaning/get-a-quote",
  },
  openGraph: {
    title: "Deep House Cleaning Quote Tauranga | Fixed Price",
    description:
      "Get a fixed-price deep house cleaning quote from Luxury Cleaning's insured Tauranga team.",
    url: "https://luxurycleaning.nz/services/deep-house-cleaning/get-a-quote",
    siteName: "Luxury Cleaning",
    images: [
      {
        url: "/spring-cleaning/hero.png",
        width: 1200,
        height: 1200,
      },
    ],
    type: "website",
  },
};

const quotePageSections = [
  {
    acf_fc_layout: "quote_content",
    eyebrow: "DEEP HOUSE CLEANING QUOTE · TAURANGA",
    headline: "Get your <strong>fixed-price</strong> deep house cleaning quote in Tauranga",
    subhead:
      "A one-off, top-to-bottom clean of your whole home, also known as a spring clean. Tell us a little about your home and we'll arrange your free home visit. You'll receive one clear price — no surprises, no obligation.",
  
    trust_items: [
      "Fixed-price quote before we start",
            "Money-back guarantee",

      "Completed checklist after every clean",
      "$5 million liability insurance",
            "Free home visit across Tauranga & surrounding areas",

    ],
      what_next: {
      title: "What happens next",
      steps: [
        "We'll call to arrange your <strong>free home visit</strong>, at a time that suits.",
        "We see your home and give you <strong>one fixed price</strong> — in writing.",
        "Happy with it? We book you in. <strong>No obligation either way.</strong>",
      ],
    },

  },
  {
    acf_fc_layout: "quote_form",
    title: "Request your quote",
    subtitle: "We'll get back to you personally — usually within a few hours.",
    fields: [
      {
        name: "package",
        label: "Package",
        type: "select",
        required: false,
        placeholder: "Not sure yet",
        options: deepPackages.map((item) => item.title),
      },
      { name: "first_name", label: "First name", type: "text", required: true },
      { name: "last_name", label: "Last name", type: "text", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
      { name: "suburb", label: "Property address", type: "text", required: false },
      {
        name: "message",
        label: "Anything we should know? (optional)",
        type: "textarea",
        required: false,
      },
    ],
    submit_label: "Get My Fixed-Price Quote",
    fine_print: "🔒 Your details are safe & never shared",
  },
];

const quoteContent = quotePageSections.find(
  (section) => section.acf_fc_layout === "quote_content"
);
const quoteForm = quotePageSections.find(
  (section) => section.acf_fc_layout === "quote_form"
);
const quotePhotos = getGalleryImages({ limit: 12, startsWith: "IMG_" });

export default function DeepHouseCleaningQuotePage() {
  const phoneDisplay =
    process.env.PHONE || quoteContent?.call_prompt?.phone_display;
  const phoneHref = phoneDisplay
    ? `tel:${phoneDisplay.replace(/[^\d+]/g, "")}`
    : quoteContent?.call_prompt?.phone_href;

  return (
    <>
      <Header showBackgroundColor={1} />
      <main className={styles.page}>
        <section id="quote" className={styles.hero}>
          <Container maxWidth="xl" className={styles.container}>
            {quoteContent && (
              <div className={styles.content}>
                <p className={styles.eyebrow}>{quoteContent.eyebrow}</p>
                <h1 dangerouslySetInnerHTML={{ __html: quoteContent.headline }} />
                <p className={styles.lede}>{quoteContent.subhead}</p>
                <QuoteActions phoneDisplay={phoneDisplay} phoneHref={phoneHref} />


                {!!quoteContent.trust_items?.length && (
                  <ul className={styles.trustList}>
                    {quoteContent.trust_items.map((item) => (
                      <li key={item}>
                        <CheckCircleOutlineIcon aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {quoteContent.what_next && (
                  <div className={styles.nextSteps}>
                    <h2>{quoteContent.what_next.title}</h2>
                    <ol>
                      {quoteContent.what_next.steps.map((step) => (
                        <li key={step}>
                          <span dangerouslySetInnerHTML={{ __html: step }} />
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
                {quoteContent.call_prompt && (
                  <div className={styles.phoneBox}>
                    <span>{quoteContent.call_prompt.label}</span>
                    <a href={phoneHref}>
                      Call {phoneDisplay}
                    </a>
                  </div>
                )}
              </div>
            )}

            {quoteForm && (
              <div id="quote-form" className={styles.formCard}>
                <SpringCleaningQuoteForm
                  title={quoteForm.title}
                  subtitle={quoteForm.subtitle}
                  fields={quoteForm.fields}
                  submitLabel={quoteForm.submit_label}
                  finePrint={quoteForm.fine_print}
                  phoneDisplay={phoneDisplay}
                  phoneHref={phoneHref}
                  googleApiKey={
                    process.env.NEXT_PUBLIC_GOOGLE_API_KEY ||
                    process.env.GOOGLE_API_KEY
                  }
                />
              </div>
            )}
          </Container>
        </section>


        <TestimonialsSection
          htmlId="testimonials"
          reviews={getGoogleReviews(3)}
          flushTop
        />

        <section id="gallery-preview" className={styles.photoProofSection}>
          <Container maxWidth="xl">
            <div className={styles.photoHeader}>
              <p>Real Tauranga homes</p>
              <h2>A closer look at the detail.</h2>
            </div>
            <QuotePhotoGrid images={quotePhotos} />
          </Container>
        </section>
      </main>
      <Footer showCTA={false} />
    </>
  );
}
