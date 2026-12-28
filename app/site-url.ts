const productionUrl = "https://abuljaish.vercel.app/";

export const siteOrigin = new URL(process.env.SITE_URL?.trim() || productionUrl).origin;
export const homeUrl = `${siteOrigin}/`;
