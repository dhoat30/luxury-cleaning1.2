import Link from "next/link";
import styles from "./ClientFeedbackPage.module.scss";
import {
  buildFeedbackQuery,
  formatAddress,
  formatJobDate,
} from "@/utlis/clientFeedback";

export const metadata = {
  title: "How Did We Do? | Luxury Cleaning",
  description: "Share your experience with Luxury Cleaning.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ClientFeedbackPage({ searchParams }) {
  const params = await searchParams;
  const firstName = params?.firstName || params?.name || "there";
  const address = formatAddress(params?.address || "");
  const jobDate = formatJobDate(params?.jobDate || params?.date);
  const query = buildFeedbackQuery({
    firstName,
    address: params?.address || "",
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
