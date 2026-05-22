=== TRL Assessment Tool ===
Contributors: ethinamanefoundation
Tags: TRL, technology readiness, assessment, NTRAF, R&D, innovation
Requires at least: 6.0
Tested up to: 6.7
Requires PHP: 7.4
Stable tag: 0.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

An interactive Technology Readiness Level (TRL) assessment tool based on the National Technology Readiness Assessment Framework (NTRAF). An Ethinamane Foundation initiative.

== Description ==

The TRL Assessment Tool provides a comprehensive, three-step technology maturity evaluation based on India's National Technology Readiness Assessment Framework (NTRAF), developed by the Confederation of Indian Industry (CII) at the behest of the Office of the Principal Scientific Adviser to the Government of India (December 2025).

**Framework Reference:** [NTRAF Document (PSA, Dec 2025)](https://psa.gov.in/CMS/web/sites/default/files/publication/National%20Technology%20Readiness%20Assessment%20Framework_Final.pdf)

**An initiative of the [Ethinamane Foundation](https://ethinamane.com)** — Nurturing stars to reach for the stars.

= Features =

* **Three-step NTRAF methodology** — Level 0 Pre-Assessment, Level 1 Anticipated TRL, Level 2 Detailed Criteria
* **133+ detailed readiness criteria** across all 9 TRL levels, categorised as Technology (T), Manufacturing (M), and Programmatic/Quality (P)
* **Critical vs Non-Critical flagging** — all Critical criteria must be YES; failure pegs technology at TRL n−1
* **Automatic scoring** — weighted indicators map to TRL bands (1–3, 4–6, 7–9)
* **SQL database storage** — all submissions saved to WordPress DB with full answer JSON
* **Admin dashboard** — view, search, filter, and delete all submissions
* **Print-to-PDF** — browser-native print produces a clean PDF report
* **Sector support** — General, Healthcare & Pharma, Software/AI, Energy, Aerospace, Agriculture, Advanced Materials
* **Responsive design** — works on mobile and desktop
* **Shortcode embedding** — add `[trl_assessment]` to any page or post

= Usage =

1. Install and activate the plugin
2. Add the shortcode `[trl_assessment]` to any page or post
3. Users complete the assessment (15–25 min) and receive a TRL certification report
4. All results are saved to the database (Admin → TRL Assessments)

= NTRAF Assessment Methodology =

The three-level assessment process:

**Level 0 — Pre-Assessment:** Score 9 weighted indicators (max 130 pts). Maps to TRL band estimate.
- Score 0–22: TRL 1–3 (Basic Research / Feasibility)
- Score 23–70: TRL 4–6 (Prototype Development)
- Score 71–130: TRL 7–9 (System Commissioning / Operations)

**Level 1 — Anticipated TRL:** Top-level milestone questions answered TRL 9 → 1. First YES = Anticipated TRL.

**Level 2 — Detailed Criteria:** All critical criteria for TRL 1 through Anticipated TRL must be YES. Any Critical NO → technology pegged at TRL n−1 (Certified TRL).

== Installation ==

1. Upload the `trl-assessment` folder to `/wp-content/plugins/`
2. Activate the plugin through the 'Plugins' menu in WordPress
3. The database table `wp_trl_assessments` is created automatically on activation
4. Add `[trl_assessment]` shortcode to any page

== Frequently Asked Questions ==

= What is TRL? =
Technology Readiness Level (TRL) is a scale from 1 to 9 that measures the maturity of a technology, originally developed by NASA. TRL 1 represents basic research; TRL 9 represents a fully operational system.

= What is NTRAF? =
The National Technology Readiness Assessment Framework is India's official methodology for TRL assessment, developed by CII for the Office of the Principal Scientific Adviser to the Government of India (December 2025).

= Where is assessment data stored? =
All assessment submissions are stored in a dedicated WordPress database table (`wp_trl_assessments`). No data is sent to external servers.

= How do users download a PDF? =
After completing the assessment, users click "🖨️ Print / Save PDF". The browser's native print-to-PDF functionality generates a clean report (all UI elements hidden in print view).

= Can I use this on a multi-site WordPress installation? =
The plugin is designed for single-site installations. Multi-site support may require additional configuration.

== Screenshots ==

1. Introduction screen with TRL scale overview
2. Pre-Assessment (Level 0) scoring interface
3. Level 1 top-level TRL questions
4. Level 2 detailed criteria with pass/fail indicators
5. Results report with certified TRL, gap analysis, and roadmap
6. WordPress admin submissions list
7. Admin single submission detail view

== Changelog ==

= 0.1 =
* Initial release — Ethinamane Foundation
* Full NTRAF three-level assessment methodology
* 133+ detailed criteria for TRL 1–9
* SQL database storage via custom WP table
* Admin dashboard for submissions
* Shortcode [trl_assessment]
* Print-to-PDF support
* Responsive design

== Upgrade Notice ==

= 0.1 =
Initial release.
