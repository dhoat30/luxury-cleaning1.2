"use client";

import { useState, useSyncExternalStore } from "react";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Container from "@mui/material/Container";
import styles from "./PackagesPage.module.scss";

const subscribeToHash = (onChange) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

const findTabInUrl = (tabs, href) => {
  if (!href) return undefined;
  const url = new URL(href);
  const hash = url.hash.slice(1);
  const category = url.searchParams.get("category");
  return (
    tabs.find((tab) => tab.id === hash || tab.anchors?.includes(hash)) ||
    tabs.find((tab) => tab.id === category)
  );
};

// Keeps the address in step with the open tab, so it can be refreshed, shared or returned to.
// Other parameters (gclid, utm_*) are kept.
const putTabInUrl = (id) => {
  const url = new URL(window.location.href);
  url.searchParams.set("category", id);
  url.hash = "";
  window.history.replaceState(null, "", url);
};

// `tabs` is [{ id, title, description, icon, content }]. Every panel stays in the HTML so search
// engines can read it. /packages#<id> opens that tab directly, and so do the ids in `anchors`
// (sections inside the tab that are linked to). `initialTab` is the tab id to start on; anything
// else falls back to the first tab.
export default function PackageTabs({ label, tabs, initialTab }) {
  const [picked, setPicked] = useState(null);
  const href = useSyncExternalStore(
    subscribeToHash,
    () => window.location.href,
    () => ""
  );
  const active =
    picked ||
    findTabInUrl(tabs, href)?.id ||
    tabs.find((tab) => tab.id === initialTab)?.id ||
    tabs[0].id;

  const pickTab = (id) => {
    setPicked(id);
    putTabInUrl(id);
  };

  return (
    <>
      <Container maxWidth="xl">
        <p id="package-tabs-label" className={styles.tabsLabel}>
          {label}
        </p>
        <Tabs
          value={active}
          onChange={(_, id) => pickTab(id)}
          aria-labelledby="package-tabs-label"
          className={styles.tabs}
          TabIndicatorProps={{ hidden: true }}
        >
          {tabs.map((tab) => (
            <Tab
              key={tab.id}
              value={tab.id}
              label={
                <>
                  <span className={styles.tabIcon} aria-hidden="true">
                    {tab.icon}
                  </span>
                  <span className={styles.tabText}>
                    <strong>{tab.title}</strong>
                    <span>{tab.description}</span>
                  </span>
                </>
              }
              id={`tab-${tab.id}`}
              aria-controls={`panel-${tab.id}`}
              disableRipple
              className={`${styles.tab} ${
                active === tab.id ? styles.tabActive : ""
              }`}
            />
          ))}
        </Tabs>
      </Container>

      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={active !== tab.id}
        >
          {tab.content}
        </div>
      ))}
    </>
  );
}
