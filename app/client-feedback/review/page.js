import Link from "next/link";
import Image from "next/image";
import styles from "../ClientFeedbackPage.module.scss";

export const metadata = {
  title: "Leave a Review | Luxury Cleaning",
  description: "Choose where to leave your review for Luxury Cleaning.",
  robots: {
    index: false,
    follow: false,
  },
};

const formatJobDate = (value) => {
  if (!value) {
    return "your recent clean";
  }

  const parsedDate = new Date(value);

  if (Number.isNaN(parsedDate.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-NZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
};

export default async function ClientFeedbackReviewPage({ searchParams }) {
  const params = await searchParams;
  const firstName = params?.firstName || params?.name || "there";
  const address = params?.address || "your home";
  const jobDate = formatJobDate(params?.jobDate || params?.date);
  const googleReviewUrl =
    process.env.GOOGLE_REVIEW_URL || process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL;
  const facebookReviewUrl =
    process.env.FACEBOOK_REVIEW_URL || process.env.NEXT_PUBLIC_FACEBOOK_REVIEW_URL;

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <p className={styles.eyebrow}>Luxury Cleaning Reviews</p>
        <h1>Thanks, {firstName}.</h1>
        <p className={styles.intro}>
          We&apos;re so glad your clean at {address} on {jobDate} was a great
          experience.
        </p>
        <p className={styles.prompt}>
          If you have a minute, a review on either platform below would mean a
          lot to our team.
        </p>

        <div className={styles.reviewGrid}>
          {googleReviewUrl ? (
            <Link
              href={googleReviewUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.reviewCard}
            >
              <span className={styles.logoWrap}>
                <Image
                  src="/Google-Review-Symbol.png"
                  alt="Google logo"
                  width={64}
                  height={64}
                  className={styles.logoImage}
                />
              </span>
              <strong>Google</strong>
              <span className={styles.reviewButton}>Leave a Google review</span>
            </Link>
          ) : null}

          {facebookReviewUrl ? (
            <Link
              href={facebookReviewUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.reviewCard}
            >
              <span className={styles.logoWrap}>
                <Image
                  src="/facebook-logo.webp"
                  alt="Facebook logo"
                  width={64}
                  height={64}
                  className={styles.logoImage}
                />
              </span>
              <strong>Facebook</strong>
              <span className={styles.reviewButton}>Leave a Facebook review</span>
            </Link>
          ) : null}
        </div>

        {!googleReviewUrl && !facebookReviewUrl ? (
          <p className={styles.notice}>
            Add `GOOGLE_REVIEW_URL` and `FACEBOOK_REVIEW_URL` in your `.env` to
            enable the review buttons.
          </p>
        ) : null}
      </section>
    </main>
  );
}
