import Link from "next/link";
import styles from "./ClientFeedbackPage.module.scss";

export const metadata = {
  title: "How Did We Do? | Luxury Cleaning",
  description: "Share your experience with Luxury Cleaning.",
  robots: {
    index: false,
    follow: false,
  },
};

const formatJobDate = (value) => {
  if (!value) {
    return "Recently";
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

const buildFeedbackQuery = (params) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (typeof value === "string" && value.trim()) {
      query.set(key, value);
    }
  });

  return query.toString();
};

export default async function ClientFeedbackPage({ searchParams }) {
  const params = await searchParams;
  const firstName = params?.firstName || params?.name || "there";
  const address = params?.address || "your home";
  const jobDate = formatJobDate(params?.jobDate || params?.date);
  const query = buildFeedbackQuery({
    firstName,
    address,
    jobDate: params?.jobDate || params?.date || "",
  });

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <p className={styles.eyebrow}>Luxury Cleaning Follow-Up</p>
        <h1>How was your clean?</h1>
        <p className={styles.intro}>
          Hi {firstName}, thanks for trusting us with your clean at {address} on{" "}
          {jobDate}.
        </p>
        <p className={styles.prompt}>
          We&apos;d love to know whether your experience felt great or missed the
          mark.
        </p>

        <div className={styles.actions}>
          <Link
            href={`/client-feedback/private?${query}`}
            className={styles.optionCard}
          >
            <span className={styles.emoji} aria-hidden="true">
              😞
            </span>
            <strong>Not quite right</strong>
            <span>Send private feedback directly to our team.</span>
          </Link>

          <Link
            href={`/client-feedback/review?${query}`}
            className={styles.optionCard}
          >
            <span className={styles.emoji} aria-hidden="true">
              😊
            </span>
            <strong>Great experience</strong>
            <span>Leave a public review on Google or Facebook.</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
