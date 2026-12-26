import seoConfig from "../../../data/seoConfig";

function SEO({
  title = seoConfig.defaultTitle,
  description = seoConfig.defaultDescription,
  type = "website",
}) {
  return (
    <>
      <title>{title}</title>

      <meta name="description" content={description} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={seoConfig.siteName} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </>
  );
}

export default SEO;