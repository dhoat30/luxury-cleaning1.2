import InternalFeedbackForm from "@/components/Pages/ClientFeedback/InternalFeedbackForm";
import styles from "../ClientFeedbackPage.module.scss";
import { formatAddress, formatJobDate } from "@/utlis/clientFeedback";

export const metadata = {
  title: "Private Feedback | Luxury Cleaning",
  description: "Share private feedback with Luxury Cleaning.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ClientFeedbackPrivatePage({ searchParams }) {
  const params = await searchParams;
  const firstName = params?.firstName || params?.name || "there";
  const address = formatAddress(params?.address || "");
  const rawJobDate = params?.jobDate || params?.date || "";
  const jobDate = formatJobDate(rawJobDate);

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <p className={styles.eyebrow}>Private Feedback</p>
        <h1>Thanks for telling us.</h1>
        <p className={styles.intro}>
          Hi {firstName}, we&apos;re sorry your clean at {address} on {jobDate}
          didn&apos;t feel right.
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
