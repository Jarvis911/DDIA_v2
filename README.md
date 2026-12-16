# DDIA v2 Study Guide

A bilingual interactive learning companion for ***Designing Data-Intensive Applications, 2nd Edition*** (Martin Kleppmann & Chris Riccomini), built to distill complex architecture chapters into memorable summaries, everyday analogies, hands-on visual labs, flashcards, and quizzes — available in **English (EN)** and **Vietnamese (VI)**.

**Live Demo:** https://ddia-v2-study-guide.vercel.app

## Current Coverage

### Chapter 1: Trade-Offs in Data Systems Architecture
1. **Thinking in Trade-Offs** — Data-intensive apps, frontends & backends, composite data systems
2. **Operational (OLTP) vs Analytical (OLAP) Systems** — Row vs columnar storage, Data Warehouses, Data Lakes, and Lakehouses
3. **Systems of Record vs Derived Data** — Authoritative source of truth vs rebuildable caches/search indexes, dual writes vs CDC
4. **Cloud Versus Self-Hosting** — Elasticity, cloud-native layering, separation of storage and compute, cloud repatriation
5. **Distributed Versus Single-Node Systems** — Scale-up first, the 3 reasons to distribute, partial failures, microservices & HPC vs cloud
6. **Data Systems, Law, and Society** — GDPR deletion, crypto-shredding, data residency, and data minimization

### Chapter 2: Defining Nonfunctional Requirements

1. Social network timelines, follows and fan-out
2. Performance, latency, percentiles and service agreements
3. Reliability, hardware and software faults, incident reviews
4. Scalability, load distribution and shared resources
5. Operability, simplicity and safe schema changes

Use the sidebar chapter selector to switch chapters. Chapter 2 includes five interactive exercises, ten flashcards, eight scenario questions and a printable summary. The study notes follow the public O’Reilly chapter outlines. Examples and exercises illustrate the concepts independently.

### Chapter 3 — Data Models and Query Languages

Eight bilingual lessons follow the [public chapter outline](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch03.html). The chapter covers documents, joins, analytical schemas, property graphs, RDF and Datalog, GraphQL, event sourcing and CQRS, and numerical data models. Model Lab uses worked examples with selectable inputs and simulated outputs. Review with 16 flashcards, eight quiz questions and a printable summary.

### Chapters 4–14

Each chapter has four short bilingual lessons, worked examples, decision exercises, a numerical lab, eight flashcards, eight quiz questions and a printable review. These original notes cover selected topics from the public chapter outlines. See the chapter links in the guide for the full treatment.

### Technical English

Open Vocabulary (`/#vocabulary`) to search 138 terms in English or Vietnamese. Practice by filling in the missing term before revealing the answer. Self-rated recall schedules reviews after 1, 3, 7, 14, 30 and 60 days. Misses return after 10 minutes. Sessions prioritize due terms and include up to ten items. Review schedules stay in local storage, separately for guests and each signed-in account. Pronunciation uses browser speech synthesis when available.

Run `node --test scripts/*.test.mjs` with Node 24 to check the study data and review logic.

For account sync, run `node scripts/migrate.mjs` with the intended development `DATABASE_URL` to add the nullable `chapter2_score` and `chapter3_score` columns and the chapter_scores JSONB map for chapters 4–14. The existing `best_quiz_score` stores Chapter 1 results.

## Features
- **Account-Based Cloud Sync (Better Auth + Neon Postgres)**: Sign up / sign in with email & password to save and sync completed lessons, mastered flashcards, quiz scores, and language preference across devices — guest progress automatically merges on login
- **Bilingual Switcher (`EN | VI`)**: Instant switching between English and Vietnamese with persisted preference
- **6 Chapter 1 Interactive Visual Diagrams**: Request routing, Row vs Column storage highlighter, CDC & cache-rebuild simulator, Storage/Compute elasticity slider, Partial failure simulator, and Crypto-Shredding demo
- **Architecture Trade-Off Studio**: Practice architectural decisions across 4 real-world company scenarios with live trade-off meters
- **Chapter 1 Active Recall Flashcards**: 12 flip cards with memory hooks and mastery tracking
- **Chapter 1 Scenario Mastery Quiz**: 8 system-design questions with explanations and lesson links
- **1-Page Printable Cheat Sheet**: Quick revision summary and master trade-off table
- **Light & Dark Material 3 Themes** + `Ctrl+K` instant concept search

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
