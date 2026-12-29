"use client";

import React from "react";
import ZigZagCardsSection from "./Sections/ZigZagCardsSection/ZigZagCardsSection";
import RowSection from "./Sections/RowSection/RowSection";
import ServicesSection from "./Sections/ServicesSection/ServicesSection";
import ProcessSection from "./Sections/ProcessSection/ProcessSection";
import VideoSection from "./Sections/VideoSection/VideoSection";
import HeroSection from "./Sections/HeroSection/HeroSection";
import ProblemSection from "./Sections/ProblemSection/ProblemSection";
import SolutionBentoSection from "./Sections/SolutionBentoSection/SolutionBentoSection";
import GuaranteeBand from "./Sections/GuaranteeBand/GuaranteeBand";
import TestimonialsSection from "./Sections/TestimonialsSection/TestimonialsSection";
import FrequencyOptionsSection from "./Sections/FrequencyOptionsSection/FrequencyOptionsSection";
import FaqSection from "./Sections/FaqSection/FaqSection";
import UspStripSection from "./Sections/UspStripSection/UspStripSection";

const sectionIdMap = {
  hero: "hero",
  usp_strip: "trust-strip",
  zigzag_cards: "who-we-serve",
  row: "row",
  services: "services",
  process: "process",
  video_section: "video",
  video: "video",
  problem_section: "problem",
  problem: "problem",
  solution_bento: "solution",
  guarantee_band: "guarantee",
  testimonials: "testimonials",
  frequency_options: "frequency-options",
  faq: "faq",
};

const slugify = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

export default function Layout({ sections = [] }) {
  const usedIds = {};
  const getSectionHtmlId = (section, index) => {
    const baseId =
      section.html_id ||
      section.id ||
      sectionIdMap[section.acf_fc_layout] ||
      section.acf_fc_layout ||
      `section-${index + 1}`;
    const id = slugify(baseId) || `section-${index + 1}`;

    usedIds[id] = (usedIds[id] || 0) + 1;

    return usedIds[id] === 1 ? id : `${id}-${usedIds[id]}`;
  };

  const sectionsJSX = sections.map((section, index) => {
    const htmlId = getSectionHtmlId(section, index);

    if (section.acf_fc_layout === "hero") {
      return (
        <HeroSection
          key={index}
          htmlId={htmlId}
          eyebrow={section.eyebrow}
          title={section.title}
          headlineVariants={section.headline_variants}
          headlineVariant={section.headline_variant}
          subhead={section.subhead}
          primaryCta={section.primary_cta}
          secondaryCta={section.secondary_cta}
          trustItems={section.trust_items}
          summary={section.summary}
          graphic={section.graphic}
          gallery={section.gallery}
        />
      );
    }
    if (section.acf_fc_layout === "usp_strip") {
      return <UspStripSection key={index} htmlId={htmlId} items={section.items} />;
    }
    if (section.acf_fc_layout === "zigzag_cards") {
      return (
        <ZigZagCardsSection
          key={index}
          htmlId={htmlId}
          title={section.title}
          subtitle={section.subtitle}
          cards={section.cards}
        />
      );
    }
    if (section.acf_fc_layout === "row") {
      return (
        <RowSection
          key={index}
          htmlId={htmlId}
          title={section.title}
          subtitle={section.subtitle}
          description={section.description}
          imageAlignment={section.image_alignment}
          image={section.image}
          ctaGroup={section.cta_group}
        />
      );
    }
    if (section.acf_fc_layout === "services") {
      return (
        <ServicesSection
          key={index}
          htmlId={htmlId}
          title={section.title}
          subtitle={section.subtitle}
          description={section.description}
          cards={section.card}
        />
      );
    }
    if (section.acf_fc_layout === "process") {
      return (
        <ProcessSection
          key={index}
          htmlId={htmlId}
          eyebrow={section.eyebrow}
          headline={section.headline}
          title={section.title}
          description={section.description}
          cards={section.cards}
          steps={section.steps}
          primaryCta={section.primary_cta}
        />
      );
    }
    if (
      section.acf_fc_layout === "video_section" ||
      section.acf_fc_layout === "video" 
    ) {
      return (
        <VideoSection
          key={index}
          htmlId={htmlId}
          videoID={section.video_id || section.youtube_id}
          placeholderImage={section.placeholder_image}
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />
      );
    }
    if (
      section.acf_fc_layout === "problem_section" ||
      section.acf_fc_layout === "problem"
    ) {
      return (
        <ProblemSection
          key={index}
          htmlId={htmlId}
          headline={section.headline}
          points={section.points}
          closing={section.closing}
          primaryCta={section.primary_cta}
        />
      );
    }
    if (section.acf_fc_layout === "solution_bento") {
      return (
        <SolutionBentoSection
          key={index}
          htmlId={htmlId}
          eyebrow={section.eyebrow}
          headline={section.headline}
          tiles={section.tiles}
        />
      );
    }
    if (section.acf_fc_layout === "guarantee_band") {
      return (
        <GuaranteeBand
          key={index}
          htmlId={htmlId}
          badge={section.badge}
            image={section.image}
          eyebrow={section.eyebrow}
          headline={section.headline}
          body={section.body}
          steps={section.steps}
          reassurance={section.reassurance}
          primaryCta={section.primary_cta}
        />
      );
    }
    if (section.acf_fc_layout === "testimonials") {
      return (
        <TestimonialsSection
          key={index}
          htmlId={htmlId}
          eyebrow={section.eyebrow}
          headline={section.headline}
          reviews={section.reviews}
        />
      );
    }
    if (section.acf_fc_layout === "frequency_options") {
      return (
        <FrequencyOptionsSection
          key={index}
          htmlId={htmlId}
          eyebrow={section.eyebrow}
          headline={section.headline}
          intro={section.intro}
          options={section.options}
          note={section.note}
        />
      );
    }
    if (section.acf_fc_layout === "faq") {
      return (
        <FaqSection
          key={index}
          htmlId={htmlId}
          eyebrow={section.eyebrow}
          headline={section.headline}
          faqs={section.faqs}
        />
      );
    }
  });

  return <div>{sectionsJSX} </div>;
}
