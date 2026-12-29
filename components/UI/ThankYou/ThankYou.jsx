"use client";

import CallRoundedIcon from "@mui/icons-material/CallRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Image from "next/image";
import Link from "next/link";
import styles from "./ThankYou.module.scss";

const steps = [
  {
    title: "We'll be in touch",
    body: "We'll reply personally and arrange a time that suits you.",
  },
  {
    title: "Your free home visit",
    body: "We see your home and give you one fixed price, in writing.",
  },
  {
    title: "You decide",
    body: "Happy with it? We'll book you in. No obligation either way.",
  },
];

// Shown after both the quote forms and the contact form
export default function ThankYou({ phoneDisplay, phoneHref }) {
  return (
    <section id="thank-you" className={styles.section}>
      <Container maxWidth="xl">
        <div className={styles.hero}>
          <div className={styles.content}>
            <span className={styles.tick}>
              <CheckRoundedIcon aria-hidden="true" />
            </span>
            <p className={styles.eyebrow}>Message received</p>
            <h1>Thank you. We&apos;ll take it from here.</h1>
            <p className={styles.lede}>
              Your details are with our team. We&apos;ll get back to you
              personally, usually within a few hours.
            </p>

            <div className={styles.actions}>
              <Button
                href={phoneHref}
                variant="contained"
                size="large"
                startIcon={<CallRoundedIcon />}
              >
                Call {phoneDisplay}
              </Button>
              <Button
                component={Link}
                href="/gallery"
                variant="outlined"
                size="large"
              >
                See our work
              </Button>
            </div>
          </div>

          <div className={styles.photo}>
            <Image
              src="/photos-2026/window-sill-cleaning.jpg"
              alt="Luxury Cleaning team member wiping down a window sill"
              fill
              priority
              sizes="(max-width: 1000px) 95vw, 50vw"
            />
          </div>
        </div>

        <div className={styles.next}>
          <h2>If you asked for a quote, here&apos;s what happens next</h2>
          <ol>
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className={styles.number} aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
