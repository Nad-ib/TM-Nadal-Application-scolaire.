import type { Metadata } from "next";
import { Geist, Geist_Mono, Nunito } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import XpTracker from "@/components/XpTracker";
import { Analytics } from "@vercel/analytics/next";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const nunito = Nunito({
	subsets: ["latin"],
	weight: ["400", "600", "700"],
	variable: "--font-nunito",
});

const siteUrl = "https://tm-nadal-application-scolaire.vercel.app";

const jsonLd = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: "Vektor6",
	alternateName: ["Vektor 6", "vektor6", "vektor 6"],
	url: siteUrl,
};

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	alternates: {
		canonical: "/",
	},
	title: {
		default: "Vektor6 (Vektor 6) — Suivi de notes, moyennes et objectifs",
		template: "%s | Vektor6",
	},
	description:
		"Vektor6 (Vektor 6) : calcule tes moyennes exactes, suis tes objectifs de promotion et garde une vue claire sur tes résultats scolaires.",
	keywords: [
		"Vektor6",
		"Vektor 6",
		"calcul moyenne",
		"suivi notes",
		"bilan promotion",
		"moyenne scolaire",
		"app scolaire",
	],
	openGraph: {
		title: "Vektor6 (Vektor 6) — Suivi de notes et moyennes",
		description:
			"Vektor6 (Vektor 6) : calcule tes moyennes exactes et suis tes objectifs de promotion.",
		url: siteUrl,
		siteName: "Vektor6",
		locale: "fr_CH",
		type: "website",
	},
	robots: {
		index: true,
		follow: true,
	},
	verification: {
		google: "vsUlD5W7CsXjYYJv0sONng8TadPQn5k1xHeJbdkGwh0",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="fr"
			className={`${nunito.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
			<body className="min-h-full flex flex-col bg-slate-50/30 text-slate-900">
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
				{process.env.NODE_ENV === "development" && (
					<Script
						src="https://unpkg.com/react-scan/dist/auto.global.js"
						crossOrigin="anonymous"
						strategy="afterInteractive"
					/>
				)}
				<AuthProvider>
					<XpTracker />
					{children}
				</AuthProvider>
				<Analytics />
			</body>
		</html>
	);
}
