import Portfolio from "@/components/Portfolio";
import { profile } from "@/data/portfolio";
import { homeUrl } from "./site-url";

const profilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: homeUrl,
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    url: homeUrl,
    description: profile.headline,
    sameAs: [profile.github, profile.linkedin, profile.leetcode, profile.codeforces],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profilePage).replace(/</g, "\\u003c"),
        }}
      />
      <Portfolio />
    </>
  );
}
