# Service-area audit — 2026-12-01

Read-only inventory of ldndecks.com before the canonical service-area change. Counts are from the repository on `main` at the time of this branch. No Search Console or analytics data was available. A sitemap URL is not an indexed URL.

The owner’s service area is Northern Virginia, not Centreville alone: Fairfax County, Fairfax Station, Prince William County, Manassas Park, Loudoun County, Arlington, Alexandria, and Fairfax City, plus the towns and CDPs inside or adjacent to those jurisdictions. The business address stays 13704 Winding Oak Cir, Centreville, VA 20121. That address is the location, not the boundary.

## (a) Places the site named

### City and service-area routes

| Surface | Count | What it is |
| --- | ---: | --- |
| `/deck-builder-*-va` pages | 34 | One folder per place, including Stafford and Falls Church. Fairfax Station is one of the 34. `/deck-builder-northern-virginia` is regional and is not in this 34. |
| `/near-you/{county}` hubs | 5 | Loudoun, Fairfax, Prince William, Arlington, Stafford |
| `src/data/cityData.js` community names | 69 | Loudoun 22, Fairfax 22, Prince William 14, Arlington 7, Stafford 4 |
| Canonical city slugs (`canonicalCities`) | 33 | Indexable city links. Fairfax Station has a page and a sitemap URL but is not in this set. |
| Programmatic `/{service}/{city}` routes | 464 | 58 communities in Loudoun, Fairfax, and Prince William × 8 service templates. Most are noindex. |
| Indexable local-service URLs | 27 | 11 priority cities × 3 services (composite, deck repair, screened porch), minus 6 URLs consolidated away from Sterling and Centreville |

Other service-area routes that are not city pages: `/areas-we-serve`, `/near-you`, `/deck-builder-northern-virginia`, `/deck-builders-loudoun`, `/composite-deck-builder-loudoun`.

### Nav

The header “Near You” menu, desktop and mobile, listed all **5** `cityData` counties, including Stafford, and up to **15** canonical cities under each county. It did not list a separate service-area sentence.

### Footer and NAP

The footer did not name the jurisdictions. It linked to `/areas-we-serve` and to four county permit guides (Loudoun, Fairfax, Arlington, Prince William).

NAP, unchanged by this change:

- Phone displayed: `+1 (571) 655-7207` (schema `+15716557207`)
- Address: `13704 Winding Oak Cir, Centreville, VA 20121`

The same address is in the header. `ServicesFooterInfo` named **5** counties (including Stafford) and **5** independent cities (Alexandria, Falls Church, City of Fairfax, Manassas, Manassas Park).

### Homepage and service-area copy

`src/lib/serviceArea.js` published this sentence:

`Serving Loudoun, Fairfax, Prince William, Arlington, and Stafford counties, plus Alexandria and Falls Church.`

That sentence was the homepage hero line, the areas-page intro, the referral-partners intro, and the deck-resurfacing Northern Virginia line.

`BUSINESS.areaServed` was a separate list of **7** names: Loudoun County, Fairfax County, Prince William County, Arlington County, Alexandria, Falls Church, and Stafford County. Contact, estimate, about, the homepage SEO block, the trust section, and the service-area grid used that list. `public/llms.txt` repeated the same **7**.

`/near-you` titled itself “5 Counties” and named Stafford. The about page “Also Serving” line named Falls Church and Stafford.

## (b) Schema `areaServed`

No file emits `@type` `LocalBusiness` or `HomeAndConstructionBusiness`. The organization node is `@type` `GeneralContractor` (a subtype of both), built in `src/lib/business.js` `buildOrganizationSchema()` and printed from `src/components/StructuredData.jsx`.

That node had **20** `areaServed` values:

| @type | Count | Names |
| --- | ---: | --- |
| AdministrativeArea | 5 | Loudoun County, VA; Fairfax County, VA; Prince William County, VA; Arlington County, VA; Stafford County, VA |
| City | 15 | Alexandria, VA; Falls Church, VA; plus `cityServed`: Ashburn, Leesburg, Sterling, Reston, McLean, Arlington, Vienna, Great Falls, Centreville, Manassas, Manassas Park, City of Fairfax, Herndon |

Alexandria and Falls Church were `City`. The other five `areaServed` strings were `AdministrativeArea`. `cityServed` added 13 more `City` nodes, so Arlington appeared twice (county and city). `City of Fairfax` and `Manassas` were `City`, not `AdministrativeArea`.

`geo` is one `GeoCoordinates` pair for the Centreville street address (`38.83966`, `-77.43927`). There is no `serviceArea` field and no service-area polygon.

Other `areaServed` emitters, not the organization list:

| File | What it emits |
| --- | --- |
| `src/components/ServiceSchema.jsx` | Default: the 7 `BUSINESS.areaServed` names, every one `AdministrativeArea`, for Service nodes that do not pass their own list |
| `src/components/LocalBusinessSchema.jsx` | One place per city or county page. **40** call sites: 34 city pages, 5 county hubs, and the Mount Vernon corridor page. The component’s `@type` is `Service`, not `LocalBusiness`. |
| `src/components/LocalServicePage.jsx` | One `City` per programmatic local-service page, with `containedInPlace` when the place is not an independent city |
| `src/components/TeamGrid.jsx` | 5 counties on the founder `Person`, including Stafford, excluding Alexandria and Falls Church |
| `src/app/deck-financing/page.js` | The 7 names, all `AdministrativeArea` |
| `src/app/deck-builder-northern-virginia/page.js` | Northern Virginia plus 5 counties, including Stafford |
| County service hubs | One `AdministrativeArea` for that county |
| `src/app/showcase/[slug]/page.js` | One `Place` for the project city |
| `src/app/projects/[slug]/page.js` | One `AdministrativeArea` for the project county |

## (c) Sitemap city entries

From `src/app/sitemap.js`:

| Sitemap group | Count |
| --- | ---: |
| `/deck-builder-*-va` | 34 |
| `/near-you/{county}` | 5 |
| Indexable `/{service}/{city}` pages | 27 |
| **Location URLs above** | **66** |

`/near-you/{county}/{city}` is intentionally omitted. The deployment guard’s expected sitemap total remains **355** URLs. This change does not add or remove a URL.

## Proposed canonical list

One source: `src/lib/serviceAreaCatalog.js`. **54** places. **38** already have a page. **16** do not. **11** are the named jurisdictions. Schema uses `AdministrativeArea` for the **5** counties, including Stafford County, and `City` for independent cities, towns, and CDPs (**49** nodes). Nodes are `@type` and `name` only.

Summary sentence, also used in the footer:

`Serving Northern Virginia: Loudoun, Fairfax, Prince William & Stafford Counties, Arlington, Alexandria, Fairfax City, Falls Church, Manassas and Manassas Park.`

The owner’s list has **11** named jurisdictions. Falls Church stays. Manassas City is named on its own. Fairfax Station stays a City because it is a CDP in Fairfax County. Stafford County stays, as `AdministrativeArea` `Stafford County, VA`. Independent cities use City. Counties use AdministrativeArea. Washington, DC and Maryland are not on it.

| Place | Kind | Schema type | Page |
| --- | --- | --- | --- |
| Fairfax County | county | AdministrativeArea | `/near-you/fairfax-county` |
| Loudoun County | county | AdministrativeArea | `/near-you/loudoun-county` |
| Prince William County | county | AdministrativeArea | `/near-you/prince-william-county` |
| Stafford County | county | AdministrativeArea | `/near-you/stafford-county` (also `/deck-builder-stafford-va`) |
| Arlington County | county | AdministrativeArea | `/near-you/arlington-county` (also `/deck-builder-arlington-va`) |
| Alexandria | independent city | City | `/deck-builder-alexandria-va` |
| City of Fairfax | independent city | City | `/deck-builder-fairfax-va` |
| Falls Church | independent city | City | `/deck-builder-falls-church-va` |
| Manassas | independent city | City | `/deck-builder-manassas-va` |
| Manassas Park | independent city | City | none |
| Fairfax Station | CDP | City | `/deck-builder-fairfax-station-va` |
| Centreville, Chantilly, Reston, McLean, Burke, Springfield, Great Falls, Oakton, Lorton, Tysons | CDP | City | matching `/deck-builder-*-va` page |
| Vienna, Herndon | town | City | matching page |
| Ashburn, Sterling, South Riding, Aldie, Brambleton, Broadlands, Cascades, Lansdowne, One Loudoun | CDP | City | matching page |
| Leesburg, Purcellville | town | City | matching page |
| Gainesville, Woodbridge, Bristow | CDP | City | matching page |
| Haymarket | town | City | `/deck-builder-haymarket-va` |

Stafford County is in this list. Falls Church is in this list. Washington, DC and Maryland are not. No Stafford page is deleted or redirected by this change.

## Missing-page proposals

Do not create these pages in this change. Each is inside a named jurisdiction and has no `/deck-builder-*-va` or county hub yet.

| Place | Parent | Kind |
| --- | --- | --- |
| Manassas Park | independent city | independent city |
| Annandale | Fairfax County | CDP |
| West Springfield | Fairfax County | CDP |
| Mount Vernon | Fairfax County | CDP. `/outdoor-living-mount-vernon-alexandria-va` is a corridor page, not a city page. |
| Clifton | Fairfax County | town |
| Middleburg | Loudoun County | town |
| Hamilton | Loudoun County | town |
| Lovettsville | Loudoun County | town |
| Round Hill | Loudoun County | town |
| Dumfries | Prince William County | town |
| Dale City | Prince William County | CDP |
| Lake Ridge | Prince William County | CDP |
| Occoquan | Prince William County | town |
| Falmouth | Stafford County | CDP |
| Garrisonville | Stafford County | CDP |
| Aquia Harbour | Stafford County | CDP |

## Schema diff on the organization node

| | Before | After |
| --- | ---: | ---: |
| `areaServed` nodes | 20 | 54 |
| AdministrativeArea | 5 | 5 |
| City | 15 | 49 |
| Stafford County | included | kept as AdministrativeArea |
| Falls Church | `City` | kept, `City` |
| Alexandria, City of Fairfax, Manassas, Manassas Park | `City` | kept, `City` |
| Fairfax Station | absent from the organization list | `City` |
| Dumfries and the other catalog towns | absent, except the 13 `cityServed` names | included as `City` |

## DC and Maryland

Live service-area or schema claims found, and what this branch does with them:

| Place | What it said | Change |
| --- | --- | --- |
| `src/app/showcase/rooftop-deck-washington-dc/page.js` | Title, description, and body called Loudoun Decks a Washington, DC rooftop builder and offered “DC Deck Services” to DC homeowners. No `areaServed` node. The page was already noindex and out of `sitemap.xml`. | The body is a case study of the completed March 2025 rooftop deck in Washington, DC. It says Loudoun Decks currently serves Northern Virginia only and does not offer DC services. The job location stays Washington, DC. The URL is unchanged. |
| `src/lib/showcaseData.js` | Gallery card location `Washington, DC, March 2025`. | Kept. That string is the completed job location and date, not a service-area claim. |
| `src/lib/breadcrumbLabels.js` | Breadcrumb `Rooftop Deck — Washington DC`. | Kept. It names the same completed project, not a place the company currently serves. |
| `src/app/image-sitemap.xml/route.js` | Image title `Rooftop deck construction in Washington DC`. | Title no longer names DC. |
| `public/llms-full.txt` | Listed the rooftop URL as a showcase. | The line now says that URL is not part of the service area. |
| `src/app/services/entry-doors/page.js` | Fiberglass FAQ named “Maryland and Virginia’s humid summers.” Not schema. | Maryland removed. |
| `src/app/deck-roi-calculator-northern-virginia/page.js` | Two sentences said “DC metro” for the housing market. Not schema. | Both now say Northern Virginia. |

Comments in `src/lib/seo.js` and `src/app/sitemap.js` still say the rooftop URL is outside the service area. Those comments are why the page stays noindex. They are not `areaServed` values. Historical notes under `seo-blueprint/` and `docs/seo/` still mention DC or Maryland. They are not rendered and were not rewritten.

No `areaServed` value in the repository named Washington, DC, Maryland, Bethesda, or Silver Spring.

`src/lib/business.js` still contains the old 7-name `areaServed` array. Open PR **#322** edits that file, `ServiceSchema.jsx`, and `LocalBusinessSchema.jsx`, so this branch does not touch them. `StructuredData.jsx` replaces `areaServed` on the organization node at render time. `ServiceSchema.jsx` still defaults Service nodes to those 7 names until #322 can be updated. Per-city `LocalBusinessSchema` values stay one place per page.

## Left in place because of open PRs

| PR | Files this change does not edit | Residual |
| --- | --- | --- |
| #322 | `src/lib/business.js`, `src/components/ServiceSchema.jsx`, `src/components/LocalBusinessSchema.jsx`, `src/components/LocalServicePage.jsx` | Source array and Service-schema default still list the old 7 names. City-page schema stays one city. |
| #333 and #334 | `src/app/deck-builder-stafford-va/page.js` and the other city pages those PRs edit | Stafford and Falls Church pages still describe those places. |
| #339 | `src/app/about/certifications-and-licenses/page.js`, `src/lib/educationData.js` | The certifications page still prints the old 7-name service area. |

`src/data/cityData.js` still includes Stafford and Falls Church so existing dynamic routes keep resolving. The header, areas page, and service-area grid include Stafford County again because it is in the canonical county list.

## Stafford pages kept

`Stafford County, VA` stays in `areaServed` as an `AdministrativeArea`. This draft does not delete, unpublish, or add a redirect for any Stafford URL. Existing redirects in `next.config.mjs` are unchanged. Open PRs #333 and #334 already edit `src/app/deck-builder-stafford-va/page.js`, so this branch does not touch that file. `next.config.mjs` is in PR #334 and is also untouched.

| URL | What it is | In sitemap |
| --- | --- | --- |
| `/near-you/stafford-county` | County hub | Yes |
| `/deck-builder-stafford-va` | City page | Yes |
| `/near-you/stafford-county/falmouth` | Noindex community route from `cityData` | No |
| `/near-you/stafford-county/garrisonville` | Noindex community route from `cityData` | No |
| `/near-you/stafford-county/aquia-harbour` | Noindex community route from `cityData` | No |
| `/near-you/stafford-county/stafford` | Already redirects to `/deck-builder-stafford-va`. Not changed here. | No |

`cityData` still lists Stafford County communities: Stafford, Falmouth, Garrisonville, and Aquia Harbour. Falmouth, Garrisonville, and Aquia Harbour are in the catalog without a new page.

## Sitemap city and area URLs

92 sitemap URLs target a city, a county, or the Northern Virginia service region. Checked on the local production build (`next start`, port 3456) on 2026-12-01. Every one returned HTTP 200. Every canonical is the URL itself on `https://ldndecks.com`. All 92 map to `src/lib/serviceAreaCatalog.js`. `/deck-builder-northern-virginia`, `/near-you`, and `/areas-we-serve` map to Northern Virginia (region), which covers the 10 top-level areas and is not emitted in `areaServed`. `/blog/deck-builder-ashburn-farm-va` maps to Ashburn Farm, a Loudoun County CDP nested under that county.

| URL | Area | In canonical list | Status | Canonical |
| --- | --- | --- | ---: | --- |
| `/deck-builder-northern-virginia` | Northern Virginia (region) | yes | 200 | `https://ldndecks.com/deck-builder-northern-virginia` |
| `/deck-builders-loudoun` | Loudoun County | yes | 200 | `https://ldndecks.com/deck-builders-loudoun` |
| `/screened-porch-contractor-loudoun-county` | Loudoun County | yes | 200 | `https://ldndecks.com/screened-porch-contractor-loudoun-county` |
| `/screened-porch-contractor-prince-william-county` | Prince William County | yes | 200 | `https://ldndecks.com/screened-porch-contractor-prince-william-county` |
| `/screened-porch-contractor-fairfax-county` | Fairfax County | yes | 200 | `https://ldndecks.com/screened-porch-contractor-fairfax-county` |
| `/screened-porch-contractor-arlington-county` | Arlington County | yes | 200 | `https://ldndecks.com/screened-porch-contractor-arlington-county` |
| `/patio-contractor-loudoun-county` | Loudoun County | yes | 200 | `https://ldndecks.com/patio-contractor-loudoun-county` |
| `/patio-contractor-fairfax-county` | Fairfax County | yes | 200 | `https://ldndecks.com/patio-contractor-fairfax-county` |
| `/patio-contractor-prince-william-county` | Prince William County | yes | 200 | `https://ldndecks.com/patio-contractor-prince-william-county` |
| `/deck-resurfacing-loudoun-county` | Loudoun County | yes | 200 | `https://ldndecks.com/deck-resurfacing-loudoun-county` |
| `/deck-resurfacing-fairfax-county` | Fairfax County | yes | 200 | `https://ldndecks.com/deck-resurfacing-fairfax-county` |
| `/deck-resurfacing-prince-william-county` | Prince William County | yes | 200 | `https://ldndecks.com/deck-resurfacing-prince-william-county` |
| `/deck-builder-ashburn-va` | Ashburn | yes | 200 | `https://ldndecks.com/deck-builder-ashburn-va` |
| `/deck-builder-leesburg-va` | Leesburg | yes | 200 | `https://ldndecks.com/deck-builder-leesburg-va` |
| `/deck-builder-lansdowne-va` | Lansdowne | yes | 200 | `https://ldndecks.com/deck-builder-lansdowne-va` |
| `/deck-builder-broadlands-va` | Broadlands | yes | 200 | `https://ldndecks.com/deck-builder-broadlands-va` |
| `/deck-builder-cascades-va` | Cascades | yes | 200 | `https://ldndecks.com/deck-builder-cascades-va` |
| `/deck-builder-one-loudoun-va` | One Loudoun | yes | 200 | `https://ldndecks.com/deck-builder-one-loudoun-va` |
| `/deck-builder-aldie-va` | Aldie | yes | 200 | `https://ldndecks.com/deck-builder-aldie-va` |
| `/deck-builder-reston-va` | Reston | yes | 200 | `https://ldndecks.com/deck-builder-reston-va` |
| `/deck-repair-loudoun-county` | Loudoun County | yes | 200 | `https://ldndecks.com/deck-repair-loudoun-county` |
| `/composite-deck-builder-loudoun` | Loudoun County | yes | 200 | `https://ldndecks.com/composite-deck-builder-loudoun` |
| `/near-you` | Northern Virginia (region) | yes | 200 | `https://ldndecks.com/near-you` |
| `/near-you/loudoun-county` | Loudoun County | yes | 200 | `https://ldndecks.com/near-you/loudoun-county` |
| `/near-you/fairfax-county` | Fairfax County | yes | 200 | `https://ldndecks.com/near-you/fairfax-county` |
| `/near-you/prince-william-county` | Prince William County | yes | 200 | `https://ldndecks.com/near-you/prince-william-county` |
| `/near-you/arlington-county` | Arlington County | yes | 200 | `https://ldndecks.com/near-you/arlington-county` |
| `/near-you/stafford-county` | Stafford County | yes | 200 | `https://ldndecks.com/near-you/stafford-county` |
| `/deck-builder-mclean-va` | McLean | yes | 200 | `https://ldndecks.com/deck-builder-mclean-va` |
| `/areas-we-serve` | Northern Virginia (region) | yes | 200 | `https://ldndecks.com/areas-we-serve` |
| `/deck-builder-great-falls-va` | Great Falls | yes | 200 | `https://ldndecks.com/deck-builder-great-falls-va` |
| `/deck-builder-vienna-va` | Vienna | yes | 200 | `https://ldndecks.com/deck-builder-vienna-va` |
| `/deck-builder-centreville-va` | Centreville | yes | 200 | `https://ldndecks.com/deck-builder-centreville-va` |
| `/deck-builder-herndon-va` | Herndon | yes | 200 | `https://ldndecks.com/deck-builder-herndon-va` |
| `/deck-builder-manassas-va` | Manassas | yes | 200 | `https://ldndecks.com/deck-builder-manassas-va` |
| `/deck-builder-woodbridge-va` | Woodbridge | yes | 200 | `https://ldndecks.com/deck-builder-woodbridge-va` |
| `/deck-builder-chantilly-va` | Chantilly | yes | 200 | `https://ldndecks.com/deck-builder-chantilly-va` |
| `/deck-builder-sterling-va` | Sterling | yes | 200 | `https://ldndecks.com/deck-builder-sterling-va` |
| `/deck-builder-fairfax-va` | City of Fairfax | yes | 200 | `https://ldndecks.com/deck-builder-fairfax-va` |
| `/deck-builder-fairfax-station-va` | Fairfax Station | yes | 200 | `https://ldndecks.com/deck-builder-fairfax-station-va` |
| `/deck-builder-oakton-va` | Oakton | yes | 200 | `https://ldndecks.com/deck-builder-oakton-va` |
| `/deck-builder-falls-church-va` | Falls Church | yes | 200 | `https://ldndecks.com/deck-builder-falls-church-va` |
| `/deck-builder-gainesville-va` | Gainesville | yes | 200 | `https://ldndecks.com/deck-builder-gainesville-va` |
| `/deck-builder-haymarket-va` | Haymarket | yes | 200 | `https://ldndecks.com/deck-builder-haymarket-va` |
| `/deck-builder-tysons-va` | Tysons | yes | 200 | `https://ldndecks.com/deck-builder-tysons-va` |
| `/deck-builder-alexandria-va` | Alexandria | yes | 200 | `https://ldndecks.com/deck-builder-alexandria-va` |
| `/deck-builder-arlington-va` | Arlington County | yes | 200 | `https://ldndecks.com/deck-builder-arlington-va` |
| `/deck-builder-brambleton-va` | Brambleton | yes | 200 | `https://ldndecks.com/deck-builder-brambleton-va` |
| `/deck-builder-south-riding-va` | South Riding | yes | 200 | `https://ldndecks.com/deck-builder-south-riding-va` |
| `/deck-builder-burke-va` | Burke | yes | 200 | `https://ldndecks.com/deck-builder-burke-va` |
| `/deck-builder-springfield-va` | Springfield | yes | 200 | `https://ldndecks.com/deck-builder-springfield-va` |
| `/deck-builder-lorton-va` | Lorton | yes | 200 | `https://ldndecks.com/deck-builder-lorton-va` |
| `/deck-builder-purcellville-va` | Purcellville | yes | 200 | `https://ldndecks.com/deck-builder-purcellville-va` |
| `/deck-builder-stafford-va` | Stafford | yes | 200 | `https://ldndecks.com/deck-builder-stafford-va` |
| `/deck-builder-bristow-va` | Bristow | yes | 200 | `https://ldndecks.com/deck-builder-bristow-va` |
| `/outdoor-living-mount-vernon-alexandria-va` | Mount Vernon and Alexandria | yes | 200 | `https://ldndecks.com/outdoor-living-mount-vernon-alexandria-va` |
| `/premium-composite-deck-replacement-arlington-alexandria-mclean-va` | Arlington, Alexandria, and McLean | yes | 200 | `https://ldndecks.com/premium-composite-deck-replacement-arlington-alexandria-mclean-va` |
| `/composite-decks/ashburn` | Ashburn | yes | 200 | `https://ldndecks.com/composite-decks/ashburn` |
| `/composite-decks/leesburg` | Leesburg | yes | 200 | `https://ldndecks.com/composite-decks/leesburg` |
| `/composite-decks/fairfax` | City of Fairfax | yes | 200 | `https://ldndecks.com/composite-decks/fairfax` |
| `/composite-decks/herndon` | Herndon | yes | 200 | `https://ldndecks.com/composite-decks/herndon` |
| `/composite-decks/reston` | Reston | yes | 200 | `https://ldndecks.com/composite-decks/reston` |
| `/composite-decks/mclean` | McLean | yes | 200 | `https://ldndecks.com/composite-decks/mclean` |
| `/composite-decks/vienna` | Vienna | yes | 200 | `https://ldndecks.com/composite-decks/vienna` |
| `/composite-decks/manassas` | Manassas | yes | 200 | `https://ldndecks.com/composite-decks/manassas` |
| `/composite-decks/woodbridge` | Woodbridge | yes | 200 | `https://ldndecks.com/composite-decks/woodbridge` |
| `/deck-repair/ashburn` | Ashburn | yes | 200 | `https://ldndecks.com/deck-repair/ashburn` |
| `/deck-repair/leesburg` | Leesburg | yes | 200 | `https://ldndecks.com/deck-repair/leesburg` |
| `/deck-repair/fairfax` | City of Fairfax | yes | 200 | `https://ldndecks.com/deck-repair/fairfax` |
| `/deck-repair/herndon` | Herndon | yes | 200 | `https://ldndecks.com/deck-repair/herndon` |
| `/deck-repair/reston` | Reston | yes | 200 | `https://ldndecks.com/deck-repair/reston` |
| `/deck-repair/mclean` | McLean | yes | 200 | `https://ldndecks.com/deck-repair/mclean` |
| `/deck-repair/vienna` | Vienna | yes | 200 | `https://ldndecks.com/deck-repair/vienna` |
| `/deck-repair/manassas` | Manassas | yes | 200 | `https://ldndecks.com/deck-repair/manassas` |
| `/deck-repair/woodbridge` | Woodbridge | yes | 200 | `https://ldndecks.com/deck-repair/woodbridge` |
| `/screened-porches/ashburn` | Ashburn | yes | 200 | `https://ldndecks.com/screened-porches/ashburn` |
| `/screened-porches/leesburg` | Leesburg | yes | 200 | `https://ldndecks.com/screened-porches/leesburg` |
| `/screened-porches/fairfax` | City of Fairfax | yes | 200 | `https://ldndecks.com/screened-porches/fairfax` |
| `/screened-porches/herndon` | Herndon | yes | 200 | `https://ldndecks.com/screened-porches/herndon` |
| `/screened-porches/reston` | Reston | yes | 200 | `https://ldndecks.com/screened-porches/reston` |
| `/screened-porches/mclean` | McLean | yes | 200 | `https://ldndecks.com/screened-porches/mclean` |
| `/screened-porches/vienna` | Vienna | yes | 200 | `https://ldndecks.com/screened-porches/vienna` |
| `/screened-porches/manassas` | Manassas | yes | 200 | `https://ldndecks.com/screened-porches/manassas` |
| `/screened-porches/woodbridge` | Woodbridge | yes | 200 | `https://ldndecks.com/screened-porches/woodbridge` |
| `/blog/deck-builder-annandale-va` | Annandale | yes | 200 | `https://ldndecks.com/blog/deck-builder-annandale-va` |
| `/blog/deck-builder-ashburn-farm-va` | Ashburn Farm | yes | 200 | `https://ldndecks.com/blog/deck-builder-ashburn-farm-va` |
| `/blog/deck-builder-hamilton-va` | Hamilton | yes | 200 | `https://ldndecks.com/blog/deck-builder-hamilton-va` |
| `/blog/deck-builder-lake-ridge-va` | Lake Ridge | yes | 200 | `https://ldndecks.com/blog/deck-builder-lake-ridge-va` |
| `/blog/deck-builder-clifton-va` | Clifton | yes | 200 | `https://ldndecks.com/blog/deck-builder-clifton-va` |
| `/blog/deck-builder-dumfries-va` | Dumfries | yes | 200 | `https://ldndecks.com/blog/deck-builder-dumfries-va` |
| `/blog/deck-builder-occoquan-va` | Occoquan | yes | 200 | `https://ldndecks.com/blog/deck-builder-occoquan-va` |
| `/blog/deck-builder-dale-city-va` | Dale City | yes | 200 | `https://ldndecks.com/blog/deck-builder-dale-city-va` |
