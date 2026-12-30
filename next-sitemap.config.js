/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://luxurycleaning.nz",
  generateRobotsTxt: true,
  sitemapSize: 1000,
  // /packages reads ?category= on the server, so next-sitemap doesn't find it by itself.
  additionalPaths: async (config) => [await config.transform(config, "/packages")],
};
