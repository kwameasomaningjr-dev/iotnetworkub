# Working Prototype Spec & Build Blueprint: IoT Network Hub Africa (iotnetworkhub.org)

EA Dev Group Engineering Blueprint | Document Version 1.0.4

| Field | Detail |
| --- | --- |
| Prepared by | EA Dev Group |
| Client / Target | IoT Network Hub Africa (iotnetworkhub.org) |
| Date | December 12, 2026 |
| Target Stack | React 18 + Vite + Tailwind CSS + React Router v6 (Deployed on Vercel/Netlify) |
| Runtime Profile | Static SPA with Client Hydration, Target Bundle < 1.5 MiB per route |

# 1. Prototype Objectives & Audit Fixes Solved

This blueprint addresses the performance bottlenecks, architectural limitations, and conversion failures audited on the legacy single-page application.

- 7-Route Architecture Migration: Replaced the bloated, single-page infinite-scroll view and broken anchor fragment links (/#, /#about, /#services) with a fully indexable, client-side routed architecture utilizing React Router DOM:

- / — Landing & Community Gateway

- /about — Origin, Mission, Leadership & Core Governance

- /initiatives — Deep-Dive Programs (STEMAIDE, IoT Meetup, IoT 4 Her, Experience AI)

- /events — Chronological & Filterable Flagship Convenings

- /partners — Multi-Sector Alliances & Institutional Collaboration Tracks

- /join — Segmented 3-Track Onboarding Hub

- /contact — Interactive Dispatch Form & North Ridge Secretariat Profile

- Asset & Payload Compression (< 1.5 MiB Target): The production build eliminates the legacy ~34.9 MiB cold payload footprint. All legacy .jpg and .png assets are mapped for WebP conversion, packaged with route-level dynamic code splitting via React.lazy() and Suspense, equipped with explicit width and height attributes to enforce zero Cumulative Layout Shift (CLS), and configured with native loading="lazy" attributes for off-screen viewports.

- Stateful Contact Validation Engine: The dead submit handler is replaced by an interactive client-side form controller backed by schema validation, inline error messaging, explicit loading skeletons/spinners, and an inline modal confirmation view with webhook simulation.

- Dual-Track Conversion Pathways: Replaced the generic, unsegmented footer Telegram link with distinct user journeys:

- Path A (Makers & Students): One-click direct community gateway, Telegram developer groups, and hardware workshop registration.

- Path B (Partners, Sponsors & Volunteers): Structured intake pipeline covering program co-sponsorship, hardware lab donations, and technical curriculum mentorship.

- Technical SEO & Accessibility Compliance: Implementation of semantic HTML5 landmark tags (<main>, <nav>, <article>, <section>, <footer>), descriptive ARIA roles for custom controls, unique document <title> strings via a lightweight head manager, and structured Open Graph tags (og:title, og:description, og:image, twitter:card).

# 2. Visual Direction & Design System Tokens

The visual foundation uses a clean, light-first editorial canvas tailored to hardware engineers, researchers, and institutional partners.

## Typography Engine

- Headings & Body Copy: Geist (Modern sans-serif with high legibility, neutral geometric forms, and high x-height).

- Hardware Tags, Metrics & Telemetry: Geist Mono (Tabular figures, high clarity for sensor readouts, dates, and hardware specs).

## Design Tokens & Color Palette

| Token Role | Hex Code | Usage Scope |
| --- | --- | --- |
| Canvas Light (Base) | #F8FAFC | Page backgrounds, section alternations, card backings |
| Surface White | #FFFFFF | Card surfaces, modal sheets, input backgrounds |
| Deep Slate Ink | #0F172A | Primary titles, hero typography, high-contrast headings |
| Muted Slate | #475569 | Secondary paragraphs, breadcrumbs, helper captions |
| Structural Border | #E2E8F0 | 1px card borders, table dividers, navbar border |
| Primary Accent | #0284C7 | Primary buttons, active tabs, focus rings, links |
| Deep Brand Accent | #0369A1 | Button hover states, section subheadings, badges |
| Hardware Emerald | #059669 | Active project indicators, community count metrics |
| Hardware Amber | #D97706 | Event status alerts, priority initiative flags |

## Component Craft Guidelines

- Card Design: Surfaces use crisp border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow. Avoid blurred drop shadows or colored glow effects.

- Metrics Strips: High-density key-value pairs utilizing Geist Mono for numbers and uppercase slate captions for labeling.

- Interactive Focus: Visible, accessible 2px focus rings via focus:ring-2 focus:ring-sky-600 focus:outline-none.

# 3. Multi-Page Sitemap & Wireframe Spec

## Route: / (Home / Ecosystem Overview)

- Sticky Top Navbar: Brand mark (IoT Network Hub Africa), primary navigation links (About, Initiatives, Events, Partners, Contact), and high-visibility action button (Join Hub -> /join).

- Hero Section:

- Headline: "Empowering Young Africans Through Emerging & Exponential Technologies".

- Subheadline: Highlighting experiential learning across IoT, Embedded AI, Robotics, and distributed systems from Accra to the pan-African ecosystem.

- Dual Action Group: Primary CTA (Join the Community -> /join), Secondary CTA (Partner With Us -> /partners).

- Hero Media Container: High-resolution, optimized WebP graphic with an explicit 16:9 container aspect ratio to prevent CLS.

- Impact Metrics Bar (Geist Mono Tabular Grid):

- 20,000+ Active Community Members & Developers

- 25,000+ Students Impacted via STEMAIDE Lab Deployments

- 5,000+ Hardware & STEM Kits Assembled & Distributed

- 320+ Certified Educators Trained Across Ghana

- Flagship Initiatives Preview: Three-column cards highlighting STEMAIDE (/initiatives#stemaide), IoT Meetups (/initiatives#iot-meetup), and IoT 4 Her (/initiatives#iot-4-her), each with program summaries and deep-link arrows.

- 6 Core Tech Pillars Grid:

- Internet of Things (IoT): Microcontrollers, LoRaWAN, Edge sensors, and Smart Agriculture.

- Artificial Intelligence (AI): TinyML, Computer Vision on Edge, and Experience AI.

- Robotics & Automation: Autonomous vehicles, industrial automation, and STEM kits.

- 5G & Connected Systems: High-bandwidth telemetry, smart city mesh networks.

- Blockchain & Distributed Ledger: Hardware wallets, decentralized physical infrastructure (DePIN).

- Extended Reality (VR/AR): Immersive spatial interfaces for industrial maintenance and STEM simulation.

- Institutional Partners Strip: Monochrome logo carousel linking directly to /partners showcasing GES, CSIR, AITI-KACE, Academic City, NVIDIA, Arduino, AIAG, IIPGH, and OpenLabs NIIT.

- Conversion Footer & Newsletter: Multi-column layout with quick links, legal notices, copyright, North Ridge physical office footprint, and direct community links.

## Route: /about (Mission, History & Governance)

- Mission & Vision: Detailed statements articulating the transition of African youth from mere technology consumers to global hardware and systems architecture innovators.

- Origin Story: Tracing the ecosystem from its grassroots 2018 founding in Accra, through early maker garage workshops, to a continental network.

- Leadership Team Grid:

- Prince Boateng Asare: Co-Founder & Chief Executive Officer

- Opoku Agyemang: Co-Founder & Technical Operations Director

- Core Operational Grid: Standardized bio cards with headshot, technical expertise tags, and social/GitHub links.

## Route: /initiatives (Flagship Programs)

- STEMAIDE (stemaide.com): Deep dive on high-school and university hardware kit programs, institutional micro-labs, robotics training, and open-source curriculums.

- IoT Meetup Series: Recurring monthly maker convenings, live prototyping sprints, circuit design labs, and hardware show-and-tells.

- IoT 4 Her: Targeted initiatives designed to eliminate gender disparity across African engineering, featuring dedicated bootcamps, hardware hackathons, and executive female mentorship.

- Experience AI Program: In-person computational intelligence workshops developed in partnership with pan-African and global AI foundations.

## Route: /events (Conferences & Convenings)

- Dynamic Event Filtering: Category filtering across All, Flagship Conferences, Monthly Meetups, Hackathons, and Workshops.

- Featured Event Display: Ghana Digital Innovation Week (GDIW) hardware stage showcase, hackathon sprint outcomes, and hardware product exhibits.

- Upcoming Session Registry: Card grid showing date, time, physical location (e.g., Accra Digital Centre, Academic City University), topic synopsis, and dynamic RSVP state modal.

## Route: /partners (Institutional Alliances & Frameworks)

- Categorized Directory:

- Government & Public Sector: Ghana Education Service (GES), Council for Scientific and Industrial Research (CSIR), AITI-KACE.

- Academia & Research: Academic City University College, OpenLabs NIIT.

- Industry & Ecosystem: NVIDIA, Arduino, AI Association of Ghana, IIPGH, TechAide, Ghana STEM Network.

- Three Engagement Frameworks:

- Program Sponsorship: Underwrite hackathon equipment, student grants, and regional chapter operations.

- School & Lab Deployment: Fund turnkey STEMAIDE maker labs in public secondary institutions.

- Technical Mentorship & Masterclasses: Industry engineers leading specialized hardware, firmware, and AI clinics.

## Route: /join (Segmented Onboarding Hub)

- Track 1: Student, Maker & Developer: Immediate link to the primary Telegram and Discord channels, access to weekly code labs, hardware library borrowing privileges, and meetup tickets.

- Track 2: Educator & School Institution: Intake application for bringing STEMAIDE curriculum, kit bundles, and certified teacher training to local campuses.

- Track 3: Mentor, Professional & Volunteer: Registration portal for experienced software architects, hardware design engineers, and event coordinators.

## Route: /contact (Secretariat & Communications)

- Physical Secretariat: North Ridge, Accra, Ghana.

- Direct Inquiries: Official contact emails, phone lines, social handles (@iotnetworkhub).

- Interactive Dispatch Engine:

- Inputs: Full Name, Email Address, Phone Number, Organization / Educational Institution, Inquiry Category (General, Partnership, Media, STEMAIDE Program), Message.

- State Management: Native client validation, loading state, error alert banners, and a success confirmation view.

# 4. Media Asset Mapping Plan (57 Extracted Files)

The 57 asset files extracted from IoT Network Hub - Akwaaba(Welcome Home).zip are organized into optimized /public/assets/ subdirectories after conversion to WebP format.

| Asset Directory | Source Files | Target Filename | Render Destination |
| --- | --- | --- | --- |
| /public/assets/hero/ | iotnetworkhub (1).jpgiotnetworkhub (2).jpgiotnetworkhub (3).jpgiotnetworkhub (4).jpgiotnetworkhub (14).jpgiotnetworkhub (17).jpg | hero-main.webpabout-hero.webpinitiatives-hero.webpevents-hero.webppartners-hero.webpjoin-hero.webp | Top-of-page hero banners, background visual accents, and section anchor backgrounds. |
| /public/assets/events/ | iotnetworkhub.jpgiotnetworkhub (5).jpg to (13).jpgiotnetworkhub (15).jpg to (16).jpgiotnetworkhub.png | gdiw-showcase-01.webpmeetup-gallery-[01-08].webphackathon-accra.webpawards-summit.webp | Chronological photo gallery, dynamic event detail pages, past recap showcases. |
| /public/assets/initiatives/ | iotnetworkhub (18).jpg to (33).jpgiotnetworkhub (1).png to (2).png | stemaide-kits-[01-04].webpiot-meetup-lab.webpiot-4-her-session.webptech-pillar-[iot\|ai\|robotics\|5g\|blockchain\|vrar].webp | Initiative feature blocks, Focus Area breakdown cards, hardware lab visual proof points. |
| /public/assets/partners/ | iotnetworkhub (34).jpg to (45).jpgiotnetworkhub (3).png to (9).png | logo-ges.webplogo-csir.webplogo-kace.webplogo-academic-city.webplogo-nvidia.webplogo-arduino.webplogo-aiag.webplogo-iipgh.webplogo-niit.webp | Home partner carousel, /partners categorized institutional index cards. |

# 5. Ready-to-Use Build Prompt for Antigravity & Claude Code

Run this self-contained prompt directly inside your agentic code generator (Antigravity or Claude Code):

You are acting as Senior Frontend Architect at EA Dev Group. Build a production-ready, highly polished, responsive prototype for IoT Network Hub Africa (iotnetworkhub.org) using React 18, Vite, Tailwind CSS, and React Router v6.

Target Specifications & Constraints:

1. Architecture & Routing:

- Configure React Router with 7 distinct routes:

* `/` (Home): Sticky top navbar, impactful hero section with dual CTAs, live impact metrics strip, 3 flagship initiative cards, 6 core technology pillars grid, partner logo strip, and full footer.

* `/about`: Origin story (founded 2018 in Accra), detailed mission & vision, and leadership profiles for Prince Boateng Asare (Co-Founder & CEO) and Opoku Agyemang (Co-Founder).

* `/initiatives`: Dedicated deep-dives for STEMAIDE (stemaide.com), IoT Meetup, IoT 4 Her, and Experience AI.

* `/events`: Filterable conference/meetup showcase (featuring Ghana Digital Innovation Week) with RSVP cards.

* `/partners`: Categorized partner directory (GES, CSIR, AITI-KACE, Academic City, NVIDIA, Arduino, AIAG, IIPGH, OpenLabs NIIT) + 3 collaboration models.

* `/join`: Segmented onboarding hub with 3 explicit user tracks (Students/Makers, Schools/Educators, Mentors/Volunteers).

* `/contact`: Fully interactive contact form with stateful validation, North Ridge Accra headquarters info, and official links.

2. Design System & Typography:

- Typography: Use 'Geist' for sans headings and body, and 'Geist Mono' for numbers, metrics, badges, and tech tags.

- Color Palette: Clean light-first editorial style. Canvas `#F8FAFC`, Surface `#FFFFFF`, Deep Slate Text `#0F172A`, Secondary Text `#475569`, Structural Borders `#E2E8F0`, Primary Brand Cobalt `#0284C7` (hover `#0369A1`), Hardware Status Emerald `#059669` and Amber `#D97706`. Do not use generic purple gradients or saturated teal.

- UI Elements: Crisp 1px borders, subtle hover transitions, clear typographic ramp, accessible 2px focus rings.

3. Form Handling:

- In `/contact`, implement full controlled form state for Full Name, Email, Phone, Organization, Inquiry Type, and Message. Include validation, submission spinner state, and a clean success state card with an option to reset.

4. Performance & Structure:

- Structure code into modular folders: `/src/components` (Navbar, Footer, MetricStrip, Cards), `/src/pages` (the 7 views), `/src/data` (structured JSON for partners, events, initiatives, metrics), and `/src/types` (or clean JSDoc).

- Use semantic HTML tags (<header>, <main>, <nav>, <article>, <section>, <footer>) with explicit accessibility attributes.

Initialize this project structure immediately with clean, production-grade JSX and Tailwind utility classes.


