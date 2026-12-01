
import { Helmet } from 'react-helmet-async';

const SEO = ({
  title,
  description,
  keywords,
  path = "",
  appendSiteName = true
}) => {
  const siteName = "Nano Portugal (ANM 2027)";

  const fullTitle = appendSiteName
    ? `${title} | ${siteName}`
    : title;

  const baseUrl = "https://nanoportugal.com";
  const normalizedPath = path
    ? `/${path.replace(/^\/+|\/+$/g, "")}`
    : "";

  const url = `${baseUrl}${normalizedPath}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>

      <meta name="description" content={description} />

      {keywords && (
        <meta name="keywords" content={keywords} />
      )}

      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};

export default SEO;
