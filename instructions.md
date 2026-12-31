# Task: on-site SEO for showlanka.com

Goal: make the homepage the main page for "tour operators in sri lanka", and /sri-lanka-tours the main page for "sri lanka tour packages".

## Business details (never guess these)
- SLTDA licence number: UNKNOWN
- Exact business name (Show Lanka Tours / Showlanka Tours): UNKNOWN
- Exact address (site says "No. 21 - 6/1, Nelu Gardens, Yatiyana, Minuwangda"; Google says "21, 1/6, Nelu Gardens, Minuwangoda, Colombo 11550"): UNKNOWN
- Current review scores and counts (Google, TourRadar, TripAdvisor): UNKNOWN

Known: founded 2002 by Janaka Wanniarachchi. Phones: +94 779 144 664, +94 112 281 729. Email: showlankatours@gmail.com. Hosted on Netlify. Preferred domain: https://showlanka.com (no www).

## Rules
- Explore first: identify the framework, how metadata, routes, redirects and the sitemap are generated, and whether articles live in the repo or in a CMS/database.
- Show me a short plan listing the files you'll change, then wait for my approval.
- Work on a new branch, with one commit per task. Don't push, deploy or edit production data.
- If content lives in a CMS/database, don't change it. Give me the exact text and steps to apply it myself.
- Don't invent facts, licences, awards, prices or reviews. Skip anything that depends on an UNKNOWN and list it at the end.
- Keep the current design. Check whether each problem really exists before fixing it.

## Tasks

### 1. Homepage targeting
- Title: `Tour Operators in Sri Lanka | Show Lanka Tours, Since 2002`
- Meta description: `Local Sri Lanka tour operator since 2002. Private, family and small-group tours with your own chauffeur guide. Get a free custom itinerary.`
- H1: `Your Local Tour Operator in Sri Lanka Since 2002`
- The current H1 also contains the hero slide text (Golden Beaches, Ancient Wonders, etc.). Move that outside the H1 and keep it visible.
- Update the Open Graph and Twitter titles and descriptions to match.
- Improve the intro so it clearly says who we are, what tours we run and why to book locally. No keyword stuffing.

### 2. Merge two competing articles
- Sources: `/tour-operators-in-sri-lanka` and `/best-sri-lanka-tour-operators-in-2027`
- New page: `/how-to-choose-a-sri-lanka-tour-operator`
- Title: `How to Choose a Sri Lanka Tour Operator | Show Lanka Tours`
- Keep the best unique material from both, remove repetition, and use H2s for main sections.
- Keep the FAQ and the author note. Clearly disclose that we publish the guide and are on the shortlist, and explain how operators were chosen. If the selection method isn't documented, ask me.
- Flag statistics, prices and awards that have no source; don't make up sources.
- 301 redirect both old URLs to the new page.

### 3. Internal links
- In the merged guide, link to the homepage once with the anchor "tour operator in Sri Lanka", and to /sri-lanka-tours, /about and 2-4 relevant tour pages.
- Link to the guide from the homepage or /about, and from relevant articles.
- Update internal links that point to redirected URLs.

### 4. News title template
- Article titles are about 200 characters because the template adds "Sri Lanka Travel News: ... Find Destination Updates, Holiday Ideas...".
- Change it to `{Article title} | Show Lanka Tours`, and support a shorter SEO title for long headlines.
- Meta descriptions are cut off at about 300 characters. Support a custom description, with a clean fallback of 155 characters or fewer.

### 5. Redirect old URLs (301, with and without trailing slash)
- `/winter-tours` -> `/sri-lanka-tours?winter`
- `/category/packages/winter` -> `/sri-lanka-tours?winter`
- `/category/packages/family` -> `/sri-lanka-tours?family`
- `/category/news` -> `/news-offers`
- Check the repo and git history for other old WordPress URLs and suggest redirects. Don't send unrelated URLs to the homepage.
- Avoid redirect chains and loops, including www to non-www.

### 6. Rename the deals page
- `/sweet-bonanza` -> `/sri-lanka-tour-deals`, with a 301.
- Replace the "Sweet Bonanza" label in the menu, footer and page with "Tour Deals".

### 7. Business details and trust
- Use one name, address and phone format across the header, footer, contact page and structured data. Correct "Minuwangda" to "Minuwangoda".
- Add a compact homepage trust section: since 2002, founder's name, SLTDA number, and review scores linking to each source.

### 8. Canonicals and structured data
- Add a self-referencing canonical to every indexable page, using https://showlanka.com. Filtered URLs such as `/sri-lanka-tours?winter` should point to `/sri-lanka-tours`.
- Add JSON-LD: `TravelAgency` on the homepage, `BreadcrumbList` on inner pages, `Article` on articles.
- It must match visible content. Don't add review or aggregateRating markup for our own business.

### 9. Images and mobile speed
- Add useful alt text to meaningful images; use `alt=""` for decorative ones.
- Lighthouse mobile performance was 66. Measure first, then fix the largest causes: hero image size and priority, image formats, lazy loading below the fold, unused JavaScript, and third-party scripts or embeds.
- Don't remove analytics or booking features without asking.

### 10. Tour packages page
- Improve `/sri-lanka-tours` for "sri lanka tour packages": a helpful intro, sections by trip length and travel style, links to tours, and a short FAQ.
- Use only facts already on the site. Don't target "tour operators in sri lanka" here.

### 11. Sitemap
- Include the new URLs and remove the redirected ones. List only canonical pages that return 200.

## Checks before you finish
- Run the build, lint and existing tests.
- On a local or preview build, confirm: each changed page has one H1, a unique title and a canonical; every redirect is a single 301 to a page returning 200; JSON-LD is valid; no internal links are broken; mobile layout still works.
- Compare Lighthouse mobile scores before and after.

## Final report
List what changed by task, files edited, test results, skipped items and why, CMS changes I must make, and URLs to submit in Google Search Console after deployment.
