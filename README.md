# Penan Rajput — Senior Java Spring Boot Backend Developer Portfolio

Static, 100% client-side portfolio built with Vanilla HTML5, CSS3, and ES Modules for GitHub Pages (`https://penanrajput.github.io/resume-site/`).

## Highlights & Features
- **Hero Profile & KPI Counter Bar**: Candidate details, contact chips (Email, Phone, LinkedIn, GitHub, LeetCode 469 Solved, GeeksforGeeks), Download Resume CTA, and core KPI metrics (4.8+ Years Telecom Backend, 30% Faster APIs, 469 Solved, 5x Awards).
- **Why You Should Hire Me**: 6 recruiter-focused value propositions highlighting telecom scale, sub-second ClickHouse analytics, 469+ LeetCode problems, Docker/Kubernetes container governance, and 5x awards.
- **Work Experience & Multi-Client Projects**: Tech Mahindra career progression (Joined March 2022) + BT Group (NPMS: High-throughput telemetry, ClickHouse ReplicatedMergeTree & ReplacatedReplacingMergeTree, Redis caching, 99.99% SLAs) and 3UK Telecom project breakdowns.
- **Skills & Technical Domains**: 6 core backend domains (Core Java & JVM, Backend Frameworks, Databases & Caching, Messaging & Architecture, Cloud/DevOps, Soft Skills) with real-time keyword search.
- **Honors & Work Awards**: 4x Standing Ovation awards (BT Group) and 1x Pat On Back award (Tech Mahindra).

## Local Preview
Because the site uses ES Modules (`type="module"`) and `fetch()` for decoupled JSON files under `assets/data/`, preview using any static HTTP server:

```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Architecture & Single Source of Truth
All content, text, metrics, and bullets live exclusively in `assets/data/*.json`. To update any information, edit only the corresponding JSON file:
- `assets/data/portfolio.json`: Name, designation, experience pill, summary bio, location, contact, social links, KPIs, education.
- `assets/data/why_hire_me.json`: Recruiter value proposition cards, badges, and points.
- `assets/data/experience.json`: Companies, career ladder, client projects, metrics, tech stack, contributions.
- `assets/data/domains_skills.json`: Backend domains, icons, descriptions, and skill chips.
- `assets/data/awards.json`: 5 Tech Mahindra honors and awards.

`index.html` serves strictly as the semantic layout skeleton and CSS styling container.
