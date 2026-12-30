"use client";

import Button from "@mui/material/Button";
import Link from "next/link";

// MUI button that navigates with next/link. Safe to use in server components,
// which can't pass `component={Link}` to a MUI button themselves.
export default function LinkButton(props) {
  return <Button component={Link} {...props} />;
}
