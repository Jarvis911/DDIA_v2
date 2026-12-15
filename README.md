# DDIA v2 Study Guide

An interactive **Google Material Design 3** learning companion for ***Designing Data-Intensive Applications, 2nd Edition*** (Martin Kleppmann & Chris Riccomini), built to distill complex architecture chapters into memorable summaries, everyday analogies, hands-on visual labs, flashcards, and quizzes — available in **English (EN)** and **Vietnamese (VI)**.

**Live Demo:** https://ddia-v2-study-guide.vercel.app

## Current Coverage

### Chapter 1: Trade-Offs in Data Systems Architecture
1. **Thinking in Trade-Offs** — Data-intensive apps, frontends & backends, composite data systems
2. **Operational (OLTP) vs Analytical (OLAP) Systems** — Row vs columnar storage, Data Warehouses, Data Lakes, and Lakehouses
3. **Systems of Record vs Derived Data** — Authoritative source of truth vs rebuildable caches/search indexes, dual writes vs CDC
4. **Cloud Versus Self-Hosting** — Elasticity, cloud-native layering, separation of storage and compute, cloud repatriation
5. **Distributed Versus Single-Node Systems** — Scale-up first, the 3 reasons to distribute, partial failures, microservices & HPC vs cloud
6. **Data Systems, Law, and Society** — GDPR deletion, crypto-shredding, data residency, and data minimization

## Features
- **Account-Based Cloud Sync (Better Auth + Neon Postgres)**: Sign up / sign in with email & password to save and sync completed lessons, mastered flashcards, quiz scores, and language preference across devices — guest progress automatically merges on login
- **Bilingual Switcher (`EN | VI`)**: Instant switching between English and Vietnamese with persisted preference
- **6 Interactive Visual Diagrams**: Request routing, Row vs Column storage highlighter, CDC & cache-rebuild simulator, Storage/Compute elasticity slider, Partial failure simulator, and Crypto-Shredding demo
- **Architecture Trade-Off Studio**: Practice architectural decisions across 4 real-world company scenarios with live trade-off meters
- **Active Recall Flashcards**: 12 flip cards with memory hooks and mastery tracking
- **Scenario Mastery Quiz**: 8 system-design questions with explanations and lesson links
- **1-Page Printable Cheat Sheet**: Quick revision summary and master trade-off table
- **Light & Dark Material 3 Themes** + `Ctrl+K` instant concept search

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
