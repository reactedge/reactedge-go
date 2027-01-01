import type { Metadata } from "next";
import CardContent from "@/components/CardContent";
import HeroCard from "@/components/HeroCard";
import CategoryFaq from "./reactedge/widgets/CategoryFaq";
import JsonLdBlock from "./reactedge/widgets/JsonLdBlock";
import { siteUrl } from "./site";
import "@/styles/faq.css";

const title = "ReactEdge Go | Next.js Starter for AI Coding Agents";
const description =
  "Build a Next.js site with reusable ReactEdge widgets and six skills for AI coding agents. Explore the working FAQ example and customise its content with JSON.";
const url = new URL("/", siteUrl);

export const metadata: Metadata = {
  applicationName: "ReactEdge Go",
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "ReactEdge Go", type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Home() {
  return (
    <main>
      <JsonLdBlock page="page-home" title={title} description={description} image={`${siteUrl}/opengraph-image`} />
      <HeroCard>
        <h1>ReactEdge <span>Go</span></h1>
        <p>A Next.js starter for building sites with reusable widgets and AI coding agents.</p>
      </HeroCard>
      <CardContent>
        <CategoryFaq />
      </CardContent>
    </main>
  );
}
