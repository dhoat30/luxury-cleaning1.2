export const formatJobDate = (value) => {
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

export const formatAddress = (value) => {
  if (!value) {
    return "your home";
  }

  return value
    .replace(/\+/g, " ")
    .replace(
      /\b(Street|St|Road|Rd|Avenue|Ave|Drive|Dr|Lane|Ln|Court|Ct|Place|Pl|Way|Terrace|Parade|Crescent|Close|Boulevard|Highway)(?=[A-Z])/g,
      "$1, "
    )
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s*,\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
};

export const buildFeedbackQuery = (params) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (typeof value === "string" && value.trim()) {
      query.set(key, value);
    }
  });

  return query.toString();
};
