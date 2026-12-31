const sass = require('sass');
const path = require('node:path');
const moment = require('moment');
const pluginRss = require("@11ty/eleventy-plugin-rss");
const rssPlugin = pluginRss.default;


module.exports = function(eleventyConfig) {
  eleventyConfig.addGlobalData("rootURL", "https://ryancyoung.com");
  eleventyConfig.setInputDirectory("src");
  eleventyConfig.setOutputDirectory("_site");
  eleventyConfig.addPlugin(rssPlugin);

  eleventyConfig.addPassthroughCopy("src/js/*")
  eleventyConfig.addPassthroughCopy("src/images/**/**")
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/_redirects");
  eleventyConfig.addPassthroughCopy("src/68ebc3eb91b34503926c0ebafdb96a3b.txt");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/BingSiteAuth.xml");
  eleventyConfig.addPassthroughCopy("src/googlec6dede463ff3417e.html")
  eleventyConfig.addPassthroughCopy("src/pretty-feed-v3.xsl")
  // Chrome removed XSLT; this styles /feed.xml in its place
  eleventyConfig.addPassthroughCopy({ "node_modules/xslt-polyfill/xslt-polyfill.min.js": "js/xslt-polyfill.min.js" });

  eleventyConfig.addFilter("utcDate", function(value, arg) { 
    return moment(value).utc().format(arg);
  });

  eleventyConfig.addLiquidFilter("dateToRfc3339", pluginRss.dateToRfc3339);
  // New in RSS 1.2.0
  eleventyConfig.addLiquidFilter("dateToRfc822", (date) => new Date(date).toUTCString());
  eleventyConfig.addLiquidFilter("absoluteUrl", pluginRss.absoluteUrl);
};