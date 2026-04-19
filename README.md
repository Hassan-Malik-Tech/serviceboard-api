# ServiceBoard Legacy

ServiceBoard Legacy is a deliberately older-style backend project built to showcase one specific skill well: extending an inherited API without rewriting it.

This folder contains:

- [requirements.md](./requirements.md): the project brief and target outcomes
- [code-base](./code-base): the actual legacy-style backend codebase

## Why This Project Exists

This repo is designed to complement a modern flagship backend project.

The intended project story is:

- one project shows greenfield architecture and modern backend choices
- ServiceBoard shows that you can read, maintain, harden, and extend an older Express/Postgres codebase with discipline

## What Makes It A Strong Project

- older Express/CommonJS/manual-SQL stack
- real relational domain with accounts, sites, users, work orders, notes, and event history
- intentional authorization debt and unfinished features
- tests, migrations, Docker, CI, and maintainer docs
- enough complexity to show backend ability without becoming a giant monolith

## Start Here

- Read [requirements.md](./requirements.md)
- Then open [code-base/readme.md](./code-base/readme.md)
