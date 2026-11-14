# Graph Report - udv_new  (2026-09-25)

## Corpus Check
- 79 files · ~1,051,613 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 517 nodes · 765 edges · 48 communities (25 shown, 23 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 40 edges (avg confidence: 0.59)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `aba0e981`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Homepage & About Sections|Homepage & About Sections]]
- [[_COMMUNITY_Destinations Pages|Destinations Pages]]
- [[_COMMUNITY_WebGL Circular Gallery|WebGL Circular Gallery]]
- [[_COMMUNITY_Sitemap & Breadcrumbs SEO|Sitemap & Breadcrumbs SEO]]
- [[_COMMUNITY_shadcnui Component System|shadcn/ui Component System]]
- [[_COMMUNITY_Root Layout & Fonts|Root Layout & Fonts]]
- [[_COMMUNITY_3D Globe Visualization|3D Globe Visualization]]
- [[_COMMUNITY_About Page & Owner Bio|About Page & Owner Bio]]
- [[_COMMUNITY_Trip 8-9 Sitemap & Photos|Trip 8-9 Sitemap & Photos]]
- [[_COMMUNITY_Himachal Trips Photo Gallery|Himachal Trips Photo Gallery]]
- [[_COMMUNITY_TypeScript Config|TypeScript Config]]
- [[_COMMUNITY_Fonts & Animation Libraries|Fonts & Animation Libraries]]
- [[_COMMUNITY_Package Dependencies (UI)|Package Dependencies (UI)]]
- [[_COMMUNITY_Package Dependencies (Motion)|Package Dependencies (Motion)]]
- [[_COMMUNITY_Darma Valley & Kumaon Trip|Darma Valley & Kumaon Trip]]
- [[_COMMUNITY_Zanskar Expedition Trip|Zanskar Expedition Trip]]
- [[_COMMUNITY_Reviews & Trust Bar|Reviews & Trust Bar]]
- [[_COMMUNITY_Button UI Component|Button UI Component]]
- [[_COMMUNITY_Sangla-Chitkul-Kalpa Trip|Sangla-Chitkul-Kalpa Trip]]
- [[_COMMUNITY_Spiti Valley Circuit Trip|Spiti Valley Circuit Trip]]
- [[_COMMUNITY_Dev Dependencies|Dev Dependencies]]
- [[_COMMUNITY_Blur Placeholder Generation|Blur Placeholder Generation]]
- [[_COMMUNITY_Trip 5 Photos|Trip 5 Photos]]
- [[_COMMUNITY_Trip 6 Photos|Trip 6 Photos]]
- [[_COMMUNITY_Trip 7 Photos|Trip 7 Photos]]
- [[_COMMUNITY_NPM Scripts|NPM Scripts]]
- [[_COMMUNITY_SEO Docs & Progress Log|SEO Docs & Progress Log]]
- [[_COMMUNITY_Trip 4 Photos (partial)|Trip 4 Photos (partial)]]
- [[_COMMUNITY_PostCSS Config|PostCSS Config]]
- [[_COMMUNITY_Token Save Database|Token Save Database]]
- [[_COMMUNITY_Meta Description|Meta Description]]
- [[_COMMUNITY_Trip 8 Photo 2|Trip 8 Photo 2]]
- [[_COMMUNITY_Trip 8 Photo 3|Trip 8 Photo 3]]
- [[_COMMUNITY_Trip 8 Photo 4|Trip 8 Photo 4]]
- [[_COMMUNITY_Trip 8 Photo 5|Trip 8 Photo 5]]
- [[_COMMUNITY_Trip 9 Photo 1|Trip 9 Photo 1]]
- [[_COMMUNITY_Trip 9 Photo 2|Trip 9 Photo 2]]
- [[_COMMUNITY_Trip 9 Photo 3|Trip 9 Photo 3]]
- [[_COMMUNITY_Trip 9 Photo 4|Trip 9 Photo 4]]
- [[_COMMUNITY_Trip 9 Photo 5|Trip 9 Photo 5]]
- [[_COMMUNITY_Trips Hero Image 1|Trips Hero Image 1]]
- [[_COMMUNITY_Trips Hero Image 2|Trips Hero Image 2]]
- [[_COMMUNITY_Trips Hero Image 3|Trips Hero Image 3]]
- [[_COMMUNITY_Trips Hero Image 4|Trips Hero Image 4]]
- [[_COMMUNITY_Trips Hero Image 5|Trips Hero Image 5]]
- [[_COMMUNITY_TouristDestination Schema|TouristDestination Schema]]
- [[_COMMUNITY_Trip Photos Constant|Trip Photos Constant]]

## God Nodes (most connected - your core abstractions)
1. `trips/[slug]/page.tsx` - 28 edges
2. `next` - 22 edges
3. `destinations/[slug]/page.tsx` - 21 edges
4. `trips/page.tsx` - 19 edges
5. `App` - 18 edges
6. `group-trips-for-solo-travellers/page.tsx` - 16 edges
7. `private-trips/page.tsx` - 16 edges
8. `compilerOptions` - 16 edges
9. `react` - 14 edges
10. `destinations/page.tsx` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Zanskar Padum Circuit Trip` ----> `Image: trip-9-cover`  [INFERRED]
  data/trips.ts → public/images/trip-9-cover.webp
- `Spiti Circuit Trip` ----> `Trip 8 Cover Image`  [INFERRED]
  data/trips.ts → public/images/trip-8-cover.webp
- `Darma Valley to Darchula Trip Photo` ----> `Into the Untouched Himalayas`  [EXTRACTED]
  public/images/trips/darma-valley-darchula.jpg → data/trips.ts
- `Kasar Devi, Munsiyari & Khaliya Top Trip Photo` ----> `Kasar Devi · Munsiyari · Khaliya Top`  [EXTRACTED]
  public/images/trips/kasar-devi-munsiyari-khaliya-top.jpg → data/trips.ts
- `Manali to Zanskar Expedition Photo` ----> `A Himalayan Expedition: Manali to Zanskar`  [EXTRACTED]
  public/images/trips/manali-to-zanskar.jpg → data/trips.ts

## Import Cycles
- None detected.

## Communities (48 total, 23 thin omitted)

### Community 0 - "Homepage & About Sections"
Cohesion: 0.06
Nodes (39): app_globals, bricolage, geist, inter, metadata, TODO: add `address` once the client sends it (docs/owner-todo.md)., TRAVEL_AGENCY, components/EscapeSection.tsx (+31 more)

### Community 1 - "Destinations Pages"
Cohesion: 0.08
Nodes (50): destinations/page.tsx, DestinationsPage(), metadata, destinations/[slug]/page.tsx, DestinationPage(), dynamicParams, generateMetadata(), group-trips-for-solo-travellers/page.tsx (+42 more)

### Community 2 - "WebGL Circular Gallery"
Cohesion: 0.09
Nodes (15): App, autoBind(), CircularGallery(), createTextTexture(), debounce(), deriveFontFamilyFromUrl(), getFontSize(), lerp() (+7 more)

### Community 3 - "Sitemap & Breadcrumbs SEO"
Cohesion: 0.10
Nodes (25): Sitemap, blurFor, BreadcrumbList schema, cn, Breadcrumbs, Crumb type, destinations data, destinationsForTrip (+17 more)

### Community 4 - "shadcn/ui Component System"
Cohesion: 0.08
Nodes (25): aliases, components, hooks, lib, ui, utils, Authorization, iconLibrary (+17 more)

### Community 5 - "Root Layout & Fonts"
Cohesion: 0.08
Nodes (20): about/page.tsx, metadata, galleryItems, metadata, AboutOwner(), PARAGRAPHS, AboutUntouch(), PARAGRAPHS (+12 more)

### Community 6 - "3D Globe Visualization"
Cohesion: 0.14
Nodes (17): DEFAULT_ARCS, DEFAULT_MARKERS, DELHI, fibonacciSphere(), Globe(), frame(), render(), GlobeArc (+9 more)

### Community 7 - "About Page & Owner Bio"
Cohesion: 0.24
Nodes (10): BlurHighlight(), BlurHighlightProps, Chunk, EASE_OUT_EXPO, EASE_OUT_QUINT, escapeRegExp(), splitByHighlight(), TAGS (+2 more)

### Community 8 - "Trip 8-9 Sitemap & Photos"
Cohesion: 0.11
Nodes (18): Trip 8 Photo 1, Trip 8 Cover Image, Image: trip-9-cover, Chitkul, Drang Drung Glacier, Hikkim, Kalpa, Kaza (+10 more)

### Community 9 - "Himachal Trips Photo Gallery"
Cohesion: 0.11
Nodes (19): Jibhi & Shangarh Trip Photo, Manali & Chandratal Trip Photo, Naggar & Parashar Lake Trip Photo, Atal Tunnel, Chandratal Lake, High altitude camping, Jalori Pass, Jana Waterfall (+11 more)

### Community 10 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 11 - "Fonts & Animation Libraries"
Cohesion: 0.25
Nodes (8): Bricolage Grotesque font, Footer, Navbar, Geist font, Inter font, Metadata template, RootLayout, TravelAgency schema

### Community 12 - "Package Dependencies (UI)"
Cohesion: 0.06
Nodes (31): Button(), buttonVariants, devDependencies, tailwindcss, @tailwindcss/postcss, @types/node, @types/react, @types/react-dom (+23 more)

### Community 13 - "Package Dependencies (Motion)"
Cohesion: 0.12
Nodes (16): dependencies, @base-ui/react, class-variance-authority, clsx, cn, framer-motion, gsap, lenis (+8 more)

### Community 14 - "Darma Valley & Kumaon Trip"
Cohesion: 0.15
Nodes (13): Darma Valley to Darchula Trip Photo, Kasar Devi, Munsiyari & Khaliya Top Trip Photo, Alpine meadows, Border town, Darchula, Darma Valley, Kasar Devi Temple, Khaliya Top (+5 more)

### Community 15 - "Zanskar Expedition Trip"
Cohesion: 0.15
Nodes (13): Manali to Zanskar Expedition Photo, Zanskar Padum Circuit Trip Photo, Drang Drung Glacier, Expedition, Padum, Phuktal Monastery, Sani Monastery, Shinku La Pass (+5 more)

### Community 16 - "Reviews & Trust Bar"
Cohesion: 0.21
Nodes (6): COLUMNS, ALL_REVIEWS, ALL_STATS, Review, REVIEWS, STATS

### Community 17 - "Button UI Component"
Cohesion: 0.25
Nodes (8): Framer Motion 12.23.12, GSAP 3.13.0, Image configuration, Next.js 16.3.5, Untouch Destination, React 19.3.0, Tailwind CSS 4.1.13, TypeScript 5.9.2

### Community 18 - "Sangla-Chitkul-Kalpa Trip"
Cohesion: 0.29
Nodes (7): Sangla, Chitkul & Kalpa Trip Photo, Chitkul (border village), Kalpa, Kinner Kailash, Sangla, Kinnaur, Himachal, Sangla · Chitkul · Kalpa

### Community 19 - "Spiti Valley Circuit Trip"
Cohesion: 0.29
Nodes (7): Spiti Valley Circuit Trip Photo, Hikkim Post Office, Komik Village, Langza, Tabo Monastery, Spiti, Himachal, Spiti Circuit

### Community 21 - "Blur Placeholder Generation"
Cohesion: 0.29
Nodes (6): ref_fs, ref_sharp, files, fs, sharp, src

### Community 22 - "Trip 5 Photos"
Cohesion: 0.60
Nodes (6): Trip 5 Photo 1, Trip 5 Photo 2, Trip 5 Photo 3, Trip 5 Photo 4, Trip 5 Photo 5, Trip 5 Cover Image

### Community 23 - "Trip 6 Photos"
Cohesion: 0.60
Nodes (6): Trip 6 Photo 1, Trip 6 Photo 2, Trip 6 Photo 3, Trip 6 Photo 4, Trip 6 Photo 5, Trip 6 Cover Image

### Community 24 - "Trip 7 Photos"
Cohesion: 0.60
Nodes (6): Trip 7 Photo 1, Trip 7 Photo 2, Trip 7 Photo 3, Trip 7 Photo 4, Trip 7 Photo 5, Trip 7 Cover Image

## Knowledge Gaps
- **242 isolated node(s):** `SEO rules (Untouch Destination)`, `graphify`, `metadata`, `galleryItems`, `PARAGRAPHS` (+237 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Homepage & About Sections` to `WebGL Circular Gallery`, `Package Dependencies (UI)`, `3D Globe Visualization`, `About Page & Owner Bio`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Why does `next` connect `Destinations Pages` to `Homepage & About Sections`, `Package Dependencies (UI)`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Why does `about/page.tsx` connect `Root Layout & Fonts` to `Destinations Pages`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **What connects `SEO rules (Untouch Destination)`, `graphify`, `metadata` to the rest of the system?**
  _244 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Homepage & About Sections` be split into smaller, more focused modules?**
  _Cohesion score 0.055523085914669784 - nodes in this community are weakly interconnected._
- **Should `Destinations Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.08013640238704177 - nodes in this community are weakly interconnected._
- **Should `WebGL Circular Gallery` be split into smaller, more focused modules?**
  _Cohesion score 0.08846153846153847 - nodes in this community are weakly interconnected._