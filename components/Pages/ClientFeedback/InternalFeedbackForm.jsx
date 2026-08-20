"use client";

import { useState } from "react";
import styles from "./InternalFeedbackForm.module.scss";

const initialState = {
  feedback: "",
};

export default function InternalFeedbackForm({ firstName, address, jobDate }) {
  const [formData, setFormData] = useState(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const onChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    if (!formData.feedback.trim()) {
      setError("Please share a few details so we can help.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/sendmail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formName: "Client Experience Feedback",
          message: [
            `Customer: ${firstName}`,
            `Address: ${address}`,
            `Job Date: ${jobDate || "Not provided"}`,
            "",
            "Feedback:",
            formData.feedback.trim(),
          ].join("\n"),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Unable to send feedback");
      }

      setIsSuccess(true);
      setFormData(initialState);
    } catch (submitError) {
      setError("Something went wrong sending your feedback. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className={styles.successCard}>
        <h2>Thank you.</h2>
        <p>
          Your feedback has been sent to our team, and we&apos;ll review it as
          soon as possible.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <label className={styles.field}>
        <span>What could we have done better?</span>
        <textarea
          name="feedback"
          value={formData.feedback}
          onChange={onChange}
          rows={7}
          placeholder="Please tell us what happened, so we can make it right."
        />
      </label>

      {error ? <p className={styles.error}>{error}</p> : null}

      <button className={styles.submitButton} disabled={isSubmitting} type="submit">
        {isSubmitting ? "Sending..." : "Send Private Feedback"}
      </button>
    </form>
  );
}
