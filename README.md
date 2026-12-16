# DDIA v2 Study Guide

A bilingual interactive learning companion for ***Designing Data-Intensive Applications, 2nd Edition*** (Martin Kleppmann & Chris Riccomini), built to distill complex architecture chapters into memorable summaries, everyday analogies, hands-on visual labs, flashcards, and quizzes — available in **English (EN)** and **Vietnamese (VI)**.

**Live Demo:** https://ddia-v2-study-guide.vercel.app

## Current Coverage

[Read the Vietnamese guide](docs/ba-chuong-dau.md) or visit `/foundations` for the illustrated edition. Chapters 1–3 now have 90 terms with Vietnamese explanations, 78 flashcards, three additional calculation labs and two eight-question sets per chapter. Application and review sets share the chapter high score. Switching sets starts a new attempt. The chapter descriptions below list the original exercises.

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

### Chapter 4 · Storage and Retrieval

The [chapter notes](docs/chuong-4.md) and [Vietnamese reader](https://ddia-v2-study-guide.vercel.app/foundations#c4) includes four illustrated sections with page references to Chapter_4.pdf. The chapter has 32 bilingual terms and cards, two eight-question sets sharing a high score, and labs on physical write volume and column scans. The explanations draw on the supplied chapter. Scenarios and diagrams are original adaptations.

### Chapters 5–14

Each of the 44 bilingual lessons includes a reasoning note, a worked example, an ungraded self-check with immediate feedback and links to related sections in the [O’Reilly second edition](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/). Each chapter also includes a numerical lab, eight flashcards and a printable review.

The graded quiz uses four independent scenarios per chapter, with two three-option questions per scenario. Explanations appear after submission. Question and option order are shared between English and Vietnamese. Historical high scores remain on the same eight-point scale across revisions.

#### Editorial scope

For chapters 5–14 the cross-check used O’Reilly’s public chapter previews, headings and section identifiers. The scenarios and answer explanations are original teaching material. We did not verify against the full subscription text. Section links identify topics for further study and may require a subscription. The additional sources below illustrate specific technical or ethical issues.

| Chapter | Reasoning tested | Supplementary source |
| --- | --- | --- |
| 4 | Write amplification, covering indexes, scan cost and recall | [RocksDB tuning](https://github.com/facebook/rocksdb/wiki/RocksDB-Tuning-Guide) |
| 5 | Compatibility direction, reader defaults, retries and event retention | [Avro schema resolution](https://avro.apache.org/docs/1.12.0/specification/) |
| 6 | Promotion, monotonic reads, offline edits and quorum assumptions | [Cassandra replication](https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html) |
| 7 | Tenant load, monotonic keys, rebalancing and index freshness | [MongoDB shard keys](https://www.mongodb.com/docs/manual/core/sharding-choose-a-shard-key/) |
| 8 | Atomicity boundaries, read skew, write skew and commit recovery | [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html) |
| 9 | Timeout ambiguity, clock uncertainty, fencing and fault models | [Kleppmann on locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html) |
| 10 | Linearization, ID order, Raft commitment and conditional updates | [Raft §5.4.2](https://raft.github.io/raft.pdf) |
| 11 | External sorting, task retries, join skew and temporal leakage | [Spark SQL tuning](https://spark.apache.org/docs/latest/sql-performance-tuning.html) |
| 12 | Retention gaps, CDC, watermarks and replay of external effects | [Kafka delivery semantics](https://kafka.apache.org/41/design/design/) |
| 13 | Replay boundaries, subscriptions, constraints and reconciliation | [Kleppmann on logs](https://martin.kleppmann.com/2015/05/27/logs-for-data-infrastructure.html) |
| 14 | Error denominators, selective labels, consent and externalities | [NIST AI risk management](https://www.nist.gov/itl/ai-risk-management-framework) |

Edit `src/data/cases.ts` for the bilingual case pairs, reading links and reasoning notes. Keys match lesson numbers. The ungraded exercises and glossary entries live in `src/data/units.ts`.

### Technical English

Open Vocabulary (`/#vocabulary`) to search 202 terms in English or Vietnamese. Practice by filling in the missing term before revealing the answer. Self-rated recall schedules reviews after 1, 3, 7, 14, 30 and 60 days. Misses return after 10 minutes. Sessions prioritize due terms and include up to ten items. Review schedules stay in local storage, separately for guests and each signed-in account. Pronunciation uses browser speech synthesis when available.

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
