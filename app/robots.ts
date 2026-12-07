import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	const baseUrl = "https://tm-nadal-application-scolaire.vercel.app";

	return {
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: ["/settings", "/api/"],
		},
		sitemap: `${baseUrl}/sitemap.xml`,
	};
}