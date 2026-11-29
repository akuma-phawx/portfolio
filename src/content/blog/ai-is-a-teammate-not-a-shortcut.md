---
title: AI is a teammate, not a shortcut
description: How AI changed the way I write software, and the parts of the job it still can't do for me.
date: 2026-11-27
tags: [ai, engineering]
---

A couple of years ago, "using AI to code" meant autocomplete that was right just often enough to be annoying. Today I spend most of my side-project evenings in a conversation: I describe what I want, an assistant drafts it, I push back, it tries again. People call it vibe coding. I call it pairing with someone who never gets tired and occasionally gets very confidently wrong.

Here's what I've learned from doing a lot of it.

## Where it's genuinely great

**Getting from zero to something.** The blank file is the hardest part of any project. Scaffolding a new app, wiring up auth, writing the boring CRUD endpoints: that used to cost me a whole evening. Now it costs a coffee, and I get to spend my energy on the parts that are actually interesting.

**Reading code I didn't write.** Dropping into an unfamiliar codebase and asking "where does this request actually get handled?" saves me hours of jumping between files. It's like having a colleague who has already read everything.

**The chores nobody loves.** Tests for edge cases, documentation, migration scripts, renaming something across forty files. All the work that makes software good but never feels urgent.

## Where it still needs me

**Knowing what to build.** An assistant will happily build exactly what you asked for, even when what you asked for is wrong. Deciding what matters to the people using the product is still my job.

**Judgement in production.** At work, every customer-facing change I ship goes out behind an experiment, gets monitored, and can be rolled back. AI doesn't change any of that. If anything it makes it more important: when code is cheap to write, reviewing it carefully is where the real work moves.

**Ownership.** When something breaks at 3 a.m., "the model wrote it" isn't an answer. If my name is on the merge request, I need to understand every line in it.

## How I actually work now

1. **I write the plan first.** A few sentences on what we're building and what "done" looks like. Good input, good output.
2. **Small steps, always reviewed.** I ask for one change at a time and read the diff like I would a colleague's.
3. **Tests are the contract.** If the assistant says it works, I want a test that proves it.
4. **I still code by hand sometimes.** On purpose. It keeps the skills sharp, and honestly it's still fun.

## The bottom line

AI hasn't made engineering easier so much as moved the hard part. Less time typing, more time thinking about what's worth building and whether it's right. That's a trade I'll take every time.
