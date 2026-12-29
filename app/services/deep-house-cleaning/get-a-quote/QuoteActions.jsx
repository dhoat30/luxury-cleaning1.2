import Button from "@mui/material/Button";
import styles from "./SpringCleaningQuotePage.module.scss";

// Only visible once the form stacks below the content (see .mobileActions).
export default function QuoteActions({ phoneDisplay, phoneHref }) {
  return (
    <div className={styles.mobileActions}>
      <Button href="#quote-form" variant="contained" size="large">
        Get a Quote
      </Button>
      {phoneHref && (
        <Button href={phoneHref} variant="outlined" size="large">
          Call {phoneDisplay}
        </Button>
      )}
    </div>
  );
}
