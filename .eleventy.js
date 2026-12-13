// Eleventy config for mattleete.github.io
//
// Two kinds of page live side by side during the CMS migration:
//   - legacy .html pages: copied through VERBATIM (htmlTemplateEngine: false)
//   - Markdown content (src/case-studies/*.md): rendered through Nunjucks
//     layouts in src/_includes/layouts/
// Output must stay byte-identical for anything not yet migrated.

const markdownIt = require("markdown-it");
const yaml = require("js-yaml");

module.exports = function (eleventyConfig) {
  // Static files served exactly as they are.
  for (const p of ["assets", "images", "favicon.svg", "apple-touch-icon.png", "matt-leete-cv.pdf", "admin/config.yml"]) {
    eleventyConfig.addPassthroughCopy(`src/${p}`);
  }

  // Footer year — computed at build time, so it never goes stale.
  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());
  // Cache-buster for CSS/JS links (base.njk): new on every build.
  eleventyConfig.addGlobalData("buildId", () => Date.now().toString(36));

  // Global data may be written in YAML (src/_data/*.yml) — friendlier for the CMS than JSON.
  eleventyConfig.addDataExtension("yml,yaml", (contents) => yaml.load(contents));

  // Raw HTML is allowed in Markdown so migrated case-study bodies (which keep
  // their bespoke block markup) render unchanged.
  eleventyConfig.setLibrary("md", markdownIt({ html: true, typographer: false }));

  // ── Case-study sections ──────────────────────────────────────────────
  // Editors write plain Markdown with "## Heading" per section. This turns
  // each heading + what follows into the numbered aside/body structure the
  // case-study CSS expects. Bodies migrated from the old HTML already carry
  // .cs-section markup and are passed through untouched.
  eleventyConfig.addFilter("csSections", function (content) {
    if (!content || /class="cs-section"/.test(content)) return content;
    const parts = content.split(/(?=<h2[^>]*>)/);
    let n = 0, out = "";
    for (const part of parts) {
      const m = part.match(/^<h2[^>]*>([\s\S]*?)<\/h2>([\s\S]*)$/);
      if (!m) { out += part; continue; }            // anything before the first heading
      n++;
      // "## Context | Heading" puts a word label above the heading instead of a number
      const lab = m[1].match(/^\s*([A-Za-z ]{2,20}?)\s*\|\s*([\s\S]+)$/);
      const label = lab ? lab[1] : String(n).padStart(2, "0");
      const heading = lab ? lab[2] : m[1];
      const body = m[2]
        // a paragraph that is ONLY bold text becomes a pull-quote
        .replace(/<p><strong>([\s\S]*?)<\/strong><\/p>/g,
          '<div class="cs-quote"><div class="cs-quote-text">$1</div></div>')
        // a bare image becomes a full-width figure; its title becomes the caption
        .replace(/<p><img src="([^"]+)" alt="([^"]*)"(?: title="([^"]*)")?><\/p>/g,
          (_, src, alt, cap) => `<div class="cs-image-full"><img class="cs-shot" src="${src}" alt="${alt}"></div>` +
            (cap ? `<div class="cs-image-caption">${cap}</div>` : ""))
        .replace(/<p>/g, '<p class="cs-body-text">');
      out += `<div class="cs-section">\n<div class="cs-section-aside">\n<div class="cs-section-label">${label}</div>\n<h2 class="cs-section-heading">${heading}</h2>\n</div>\n<div class="cs-section-body">\n${body.trim()}\n</div>\n</div>\n`;
    }
    return out;
  });

  // Longest value of `key` across a list of objects — sizes the hero word masks.
  eleventyConfig.addFilter("longest", (arr, key) =>
    (arr || []).reduce((best, o) => (String(o[key] || "").length > best.length ? String(o[key]) : best), ""));
  // Hero word pairs as the [[first, second], …] JSON that home.js expects.
  // Which top-nav item the current page belongs to: the nav href it should
  // underline. Case studies map to the home section (Work / Play) listing them.
  eleventyConfig.addFilter("navCurrent", (url, nav, home) => {
    const file = String(url || "").replace(/^\//, "");
    if ((nav || []).some((n) => n.href === file)) return file;
    for (const sec of (home && home.sections) || []) {
      if ((sec.cards || sec.items || []).some((i) => i.href === file)) return "index.html#" + sec.id;
    }
    return "";
  });
  eleventyConfig.addFilter("pairsJson", (arr) => JSON.stringify((arr || []).map((p) => [p.first, p.second])));

  // Render a Markdown string from data (e.g. home.yml → about.body).
  const mdInline = markdownIt({ html: true, typographer: false });
  eleventyConfig.addFilter("markdown", (str) => (str ? mdInline.render(String(str)) : ""));

  // Look a case study up by slug (used for the "Next project" block).
  eleventyConfig.addFilter("bySlug", (collection, slug) =>
    (collection || []).find((p) => p.fileSlug === slug));

  // ── Image loading (page speed) ───────────────────────────────────────
  // On every built page: images below the first screen load only as the
  // visitor scrolls to them (loading="lazy"), and every local image gets its
  // real width/height so the page doesn't jump as they arrive. The first
  // image on a page (when it has no hero) and any hero image (.cs-hero-media)
  // load straight away, because they are on screen at load. Works for images added in /admin/ too.
  // Keep new images small: WebP, at most 1800px wide (see HOUSEKEEPING.md).
  const { imageSize } = require("image-size");
  const fs = require("fs");
  const path = require("path");
  const dims = new Map();
  function sizeOf(src) {
    if (!/^\/?images\//.test(src)) return null;
    if (!dims.has(src)) {
      try { dims.set(src, imageSize(fs.readFileSync(path.join("src", src.replace(/^\//, ""))))); }
      catch (e) { dims.set(src, null); }
    }
    return dims.get(src);
  }
  eleventyConfig.addTransform("imageLoading", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    // A page with a hero (image or video) has its first screen covered, so only
    // the hero is eager there; otherwise the first image is.
    let first = !/class="[^"]*cs-hero-media/.test(content);
    return content.replace(/<img\b[^>]*>/g, (tag) => {
      const src = (tag.match(/\ssrc="([^"]+)"/) || [])[1];
      if (!src) return tag; // the lightbox's empty <img>
      let out = tag;
      const isHero = /class="[^"]*cs-hero-media/.test(tag);
      if (!/\sloading=/.test(out)) {
        out = out.replace(/^<img\b/, first || isHero ? '<img fetchpriority="high"' : '<img loading="lazy" decoding="async"');
      }
      if (!/\swidth=/.test(out)) {
        const d = sizeOf(src);
        if (d) out = out.replace(/^<img\b/, `<img width="${d.width}" height="${d.height}"`);
      }
      first = false;
      return out;
    });
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    htmlTemplateEngine: false,
    markdownTemplateEngine: "njk",
  };
};
