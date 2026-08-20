import InternalFeedbackForm from "@/components/Pages/ClientFeedback/InternalFeedbackForm";
import styles from "../ClientFeedbackPage.module.scss";

export const metadata = {
  title: "Private Feedback | Luxury Cleaning",
  description: "Share private feedback with Luxury Cleaning.",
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

export default async function ClientFeedbackPrivatePage({ searchParams }) {
  const params = await searchParams;
  const firstName = params?.firstName || params?.name || "there";
  const address = params?.address || "your home";
  const rawJobDate = params?.jobDate || params?.date || "";
  const jobDate = formatJobDate(rawJobDate);

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <p className={styles.eyebrow}>Private Feedback</p>
        <h1>Thanks for telling us.</h1>
        <p className={styles.intro}>
          Hi {firstName}, we&apos;re sorry your clean at {address} on {jobDate}
          didn't feel right.
        </p>
        <p className={styles.prompt}>
          Please share what happened below so our team can review it and follow
          up promptly.
        </p>

        <InternalFeedbackForm
          firstName={firstName}
          address={address}
          jobDate={rawJobDate || jobDate}
        />
      </section>
    </main>
  );
}
