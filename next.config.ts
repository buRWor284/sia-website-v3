import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // pdfkit is a native Node.js module — tell Next.js not to bundle it with webpack
  serverExternalPackages: ["pdfkit"],
  async headers() {
    return [
      {
        // Self-hosted fonts. The file names carry a content hash, so a long cache is safe.
        source: "/fonts/site/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  // For an hour on 26 Dec 2026 /resources forwarded to /guides, and some browsers
  // remember that. So /guides shows the /resources page. Never turn this into a
  // redirect: those browsers would loop between the two addresses.
  async rewrites() {
    return [{ source: "/guides", destination: "/resources" }];
  },

  async redirects() {
    const p = true; // permanent: true shorthand

    // emoshq.com — short printed domain for EMOS (business cards, slides).
    // TEMPORARY (307) on purpose: EMOS will move to its own site later, and a
    // 301 would be cached by browsers forever and keep sending people here.
    // Host-matched, so these only fire on emoshq.com / www.emoshq.com, and
    // they sit first so no other rule catches those requests. The domain must
    // also be added to this Vercel project for any of this to run.
    const EMOS_HOST = [{ type: "host" as const, value: "(www\\.)?emoshq\\.com" }];
    const SIA = "https://www.syedirfanajmal.com";
    const emoshq = [
      { source: "/platform",        destination: `${SIA}/emos-platform`,        permanent: false, has: EMOS_HOST },
      { source: "/platform/:path*", destination: `${SIA}/emos-platform/:path*`, permanent: false, has: EMOS_HOST },
      { source: "/academy",         destination: `${SIA}/emos-academy`,         permanent: false, has: EMOS_HOST },
      { source: "/academy/:path*",  destination: `${SIA}/emos-academy/:path*`,  permanent: false, has: EMOS_HOST },
      { source: "/residency",       destination: `${SIA}/emos-residency`,       permanent: false, has: EMOS_HOST },
      { source: "/residency/:path*", destination: `${SIA}/emos-residency/:path*`, permanent: false, has: EMOS_HOST },
      // Anything else on emoshq.com (including the bare domain) → the EMOS hub,
      // which presents Platform, Academy and Residency together (2026-10-24;
      // before that it went to the platform page alone).
      { source: "/:path*",          destination: `${SIA}/emoshq`,               permanent: false, has: EMOS_HOST },
    ];

    return [
      ...emoshq,
      { source: "/resources/viewall", destination: "/resources", permanent: p },

      // /writing → /resources (slug change)
      { source: "/writing",        destination: "/resources",        permanent: p },
      { source: "/writing/:path*", destination: "/resources/:path*", permanent: p },

      // /insights → /resources (section rename)
      { source: "/insights",        destination: "/resources",        permanent: p },
      { source: "/insights/:path*", destination: "/resources/:path*", permanent: p },

      // /blog → /resources (retiring blog)
      { source: "/blog",        destination: "/resources",        permanent: p },
      { source: "/blog/:path*", destination: "/resources/:path*", permanent: p },

      // About (merged pages)
      { source: "/bio-of-syed-irfan-ajmal",  destination: "/about", permanent: p },
      { source: "/bio-of-syed-irfan-ajmal/", destination: "/about", permanent: p },
      { source: "/press",                    destination: "/about", permanent: p },
      { source: "/press/",                   destination: "/about", permanent: p },
      { source: "/honors-and-awards",        destination: "/about", permanent: p },
      { source: "/honors-and-awards/",       destination: "/about", permanent: p },

      // Speaking
      { source: "/keynote-speaking-topics",  destination: "/speaking", permanent: p },
      { source: "/keynote-speaking-topics/", destination: "/speaking", permanent: p },
      { source: "/speaking-gallery",         destination: "/gallery",  permanent: p },
      { source: "/speaking-gallery/",        destination: "/gallery",  permanent: p },
      { source: "/videos",                   destination: "/gallery",  permanent: p },
      { source: "/videos/",                  destination: "/gallery",  permanent: p },

      // Flagship session renamed for the buyer's term (2026-09-28):
      // /speaking/earned-media-ai -> /speaking/ai-visibility, travel edition and
      // the hidden Arabic twin included. The 2026-07-24 long-slug rule now
      // points straight at the new home so nothing chains two redirects.
      { source: "/speaking/earned-media-in-the-age-of-ai",  destination: "/speaking/ai-visibility", permanent: p },
      { source: "/speaking/earned-media-in-the-age-of-ai/", destination: "/speaking/ai-visibility", permanent: p },
      { source: "/speaking/earned-media-ai",                 destination: "/speaking/ai-visibility",        permanent: p },
      { source: "/speaking/earned-media-ai/:path*",          destination: "/speaking/ai-visibility/:path*", permanent: p },
      { source: "/ar/speaking/earned-media-ai/:path*",       destination: "/ar/speaking/ai-visibility/:path*", permanent: p },

      // Hidden page renamed and moved (2026-12-24)
      { source: "/decoding-saudi", destination: "/ksa-culture-radar", permanent: p },

      // /case-studies was only a "Coming soon" page. Temporary (307) until the
      // case studies are hosted on this site; then delete this line (2026-12-26).
      { source: "/case-studies", destination: "https://dmr.agency/case-studies/", permanent: false },
      { source: "/services",     destination: "/work-with-me", permanent: false },

      // Speaker one-sheet refreshed (2026-10-20): June PDF replaced by the October
      // one. Old pitch emails link to the June URL, so keep it alive. statusCode
      // 301 (not permanent: true, which sends 308) because a true 301 was asked for.
      { source: "/press-kit/assets/Syed-Irfan-Ajmal-Speaker-One-Sheet-Jun-2026.pdf", destination: "/press-kit/assets/Syed-Irfan-Ajmal-Speaker-One-Sheet-Oct-2026.pdf", statusCode: 301 },

      // Writing guides (playbooks)
      { source: "/brand-yourself-for-success",                            destination: "/resources/personal-branding", permanent: p },
      { source: "/brand-yourself-for-success/",                           destination: "/resources/personal-branding", permanent: p },
      { source: "/neuromarketing-101-neuromarketing-work",                destination: "/resources/neuromarketing",    permanent: p },
      { source: "/neuromarketing-101-neuromarketing-work/",               destination: "/resources/neuromarketing",    permanent: p },
      { source: "/storytelling101-elevate-your-brand",                    destination: "/resources/storytelling",      permanent: p },
      { source: "/storytelling101-elevate-your-brand/",                   destination: "/resources/storytelling",      permanent: p },
      { source: "/writing-tips",                                          destination: "/resources/writing-tips",      permanent: p },
      { source: "/writing-tips/",                                         destination: "/resources/writing-tips",      permanent: p },
      { source: "/the-ultimate-bing-seo-guide",                           destination: "/infographics/bing-seo",       permanent: p },
      { source: "/the-ultimate-bing-seo-guide/",                          destination: "/infographics/bing-seo",       permanent: p },
      { source: "/become-a-good-writer",                                  destination: "/resources",      permanent: p },
      { source: "/become-a-good-writer/",                                 destination: "/resources",      permanent: p },
      { source: "/digital-tools-writers-editors",                         destination: "/resources",      permanent: p },
      { source: "/digital-tools-writers-editors/",                        destination: "/resources",      permanent: p },
      { source: "/6-productivity-hacks-entrepreneurs",                    destination: "/resources",                       permanent: p },
      { source: "/6-productivity-hacks-entrepreneurs/",                   destination: "/resources",                       permanent: p },
      { source: "/google-analytics-content-marketing",                    destination: "/resources",                       permanent: p },
      { source: "/google-analytics-content-marketing/",                   destination: "/resources",                       permanent: p },
      { source: "/maximize-ecommerce-conversions-using-product-discovery",destination: "/resources",                       permanent: p },
      { source: "/maximize-ecommerce-conversions-using-product-discovery/",destination: "/resources",                      permanent: p },

      // Infographics — each old slug → the specific interactive page or gallery
      { source: "/top-11-scientific-benefits-writing-infographic",        destination: "/infographics/writing-benefits", permanent: p },
      { source: "/top-11-scientific-benefits-writing-infographic/",       destination: "/infographics/writing-benefits", permanent: p },
      { source: "/managing-remote-teams-with-hubstaff-time-tracking",     destination: "/infographics",                  permanent: p },
      { source: "/managing-remote-teams-with-hubstaff-time-tracking/",    destination: "/infographics",                  permanent: p },
      { source: "/form-writing-habits-success-infographic",               destination: "/infographics",                  permanent: p },
      { source: "/form-writing-habits-success-infographic/",              destination: "/infographics",                  permanent: p },
      { source: "/content-ideas-from-customers-infographic",              destination: "/infographics",                  permanent: p },
      { source: "/content-ideas-from-customers-infographic/",             destination: "/infographics",                  permanent: p },

      // Contact
      { source: "/contacting-syed-irfan-ajmal",  destination: "/contact", permanent: p },
      { source: "/contacting-syed-irfan-ajmal/", destination: "/contact", permanent: p },

      // PartnerCollabIQ — renamed from CollabIQ; canonical URL is /tools/partnercollabiq
      { source: "/tools/collabiq",                  destination: "/tools/partnercollabiq", permanent: p },
      { source: "/tools/collabiq/",                 destination: "/tools/partnercollabiq", permanent: p },
      { source: "/tools/collab-link-building",      destination: "/tools/partnercollabiq", permanent: p },
      { source: "/tools/collab-link-building/",     destination: "/tools/partnercollabiq", permanent: p },
      { source: "/resources/collab-link-building",  destination: "/tools/partnercollabiq", permanent: p },
      { source: "/resources/collab-link-building/", destination: "/tools/partnercollabiq", permanent: p },

      // Clerk invite links use /signup (no hyphen) → canonical sign-up path
      { source: "/signup",        destination: "/emos-platform/signup",        permanent: false },
      { source: "/signup/:path*", destination: "/emos-platform/signup/:path*", permanent: false },

      // C3 (2026-07-15): auth pages moved under the platform prefix. 301 from root.
      // Preserve :path* because Clerk uses sub-paths for SSO / factor / verification callbacks.
      { source: "/sign-in",        destination: "/emos-platform/signin",        permanent: p },
      { source: "/sign-in/:path*", destination: "/emos-platform/signin/:path*", permanent: p },
      { source: "/sign-up",        destination: "/emos-platform/signup",        permanent: p },
      { source: "/sign-up/:path*", destination: "/emos-platform/signup/:path*", permanent: p },

      // EMOS Academy rename (2026-07-14): /emos/* -> /emos-academy/*.
      // Exact sources only (NOT /emos/:path*) so /emos/subscribe still resolves
      // until it moves in the platform-prefix commit. Trailing-slash variants
      // are explicit to avoid a 2-hop normalise-then-redirect chain.
      { source: "/emos",        destination: "/emos-academy",        permanent: p },
      { source: "/emos/",       destination: "/emos-academy",        permanent: p },
      { source: "/emos/apply",  destination: "/emos-academy/apply",  permanent: p },
      { source: "/emos/apply/", destination: "/emos-academy/apply",  permanent: p },
      { source: "/emos/pay",    destination: "/emos-academy/pay",    permanent: p },
      { source: "/emos/pay/",   destination: "/emos-academy/pay",    permanent: p },

      // EMOS Platform prefix rename (2026-07-14, commit 2): /emostool/* -> /emos-platform/*.
      // /api/emostool/* was renamed to /api/emos-platform/* in the API commit (2026-07-16); internal-only, deliberately NOT redirected.
      { source: "/emostool",        destination: "/emos-platform",        permanent: p },
      { source: "/emostool/",       destination: "/emos-platform",        permanent: p },
      { source: "/emostool/:path*", destination: "/emos-platform/:path*", permanent: p },
      // Platform checkout moved out from under the cohort prefix.
      { source: "/emos/subscribe",        destination: "/emos-platform/subscribe",        permanent: p },
      { source: "/emos/subscribe/:path*", destination: "/emos-platform/subscribe/:path*", permanent: p },

      // Legacy WordPress cleanup (added 2026-06-17)
      // Deleted author archives (e.g. /author/joceylnbrown) -> home
      { source: "/author",        destination: "/", permanent: p },
      { source: "/author/:path*", destination: "/", permanent: p },
      // Old blog taxonomy archives -> resources (closest live equivalent)
      { source: "/category",        destination: "/resources", permanent: p },
      { source: "/category/:path*", destination: "/resources", permanent: p },
      { source: "/tag",        destination: "/resources", permanent: p },
      { source: "/tag/:path*", destination: "/resources", permanent: p },
      // Old WP pagination archives -> section root
      { source: "/page/:path*",         destination: "/",        permanent: p },
      { source: "/podcast/page",        destination: "/podcast", permanent: p },
      { source: "/podcast/page/:path*", destination: "/podcast", permanent: p },
      // Old root-level podcast episode slugs -> canonical /podcast/<slug>
      { source: "/faisal-khan-interview",   destination: "/podcast/faisal-khan-interview",   permanent: p },
      { source: "/faisal-khan-interview/",  destination: "/podcast/faisal-khan-interview",   permanent: p },
      { source: "/greg-heilers-interview",  destination: "/podcast/greg-heilers-interview",  permanent: p },
      { source: "/greg-heilers-interview/", destination: "/podcast/greg-heilers-interview",  permanent: p },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "syedirfanajmal.com",
      },
    ],
  },
};

export default nextConfig;
