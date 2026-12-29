import Image from "next/image";
import Container from "@mui/material/Container";
import styles from "./TestimonialsSection.module.scss";

const GOOGLE_LOGO = "/Google-Review-Symbol.png";

function Stars({ rating }) {
  const filled = Math.round(rating);

  return (
    <span
      className={styles.stars}
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {"★".repeat(filled)}
      <span className={styles.emptyStars}>{"★".repeat(5 - filled)}</span>
    </span>
  );
}

// `reviews` comes from getGoogleReviews() in utlis/googleReviews.js
export default function TestimonialsSection({
  htmlId,
  eyebrow = "Trusted locally",
  headline = "What clients notice after the clean.",
  reviews,
  flushTop = false,
}) {
  if (!reviews?.items?.length) return null;

  // A single row looks tidier with equal heights, so only stack longer lists
  const isMasonry = reviews.items.length > 3;

  return (
    <section
      id={htmlId}
      className={`${styles.section} ${flushTop ? styles.flushTop : ""}`}
    >
      <Container maxWidth="xl">
        <div className={styles.header}>
          <div className={styles.heading}>
            <p>{eyebrow}</p>
            <h2>{headline}</h2>
          </div>

          <a
            className={styles.summary}
            href={reviews.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image src={GOOGLE_LOGO} alt="" width={34} height={36} />
            <span className={styles.summaryText}>
              <span className={styles.score}>
                <strong>{reviews.average}</strong>
                <Stars rating={Number(reviews.average)} />
              </span>
              <span className={styles.count}>
                See all {reviews.total} Google reviews
              </span>
            </span>
          </a>
        </div>

        <div className={isMasonry ? styles.masonry : styles.grid}>
          {reviews.items.map((review) => (
            <figure className={styles.card} key={review.id}>
              <div className={styles.rating}>
                <Stars rating={review.rating} />
              </div>
              <blockquote>{review.text}</blockquote>
              <figcaption>
                {review.avatar ? (
                  <Image
                    className={styles.avatar}
                    src={review.avatar}
                    alt=""
                    width={44}
                    height={44}
                  />
                ) : (
                  <span className={styles.avatar} aria-hidden="true">
                    {review.name.charAt(0)}
                  </span>
                )}
                <span className={styles.author}>
                  <span className={styles.name}>{review.name}</span>
                  <small>{review.date}</small>
                </span>
                <a
                  className={styles.source}
                  href={review.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read ${review.name}'s review on Google`}
                >
                  <Image src={GOOGLE_LOGO} alt="" width={17} height={18} />
                  Posted on Google
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
