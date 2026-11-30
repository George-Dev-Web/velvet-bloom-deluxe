# Velvet Bloom Deluxe

A luxury cake business website and integrated business-management system.

- **Public brand:** Velvet Bloom Deluxe
- **Private system:** Velvet Bloom Studio
- **Currency:** KES
- **Stack:** React + Vite, Flask REST API, MySQL 8.x, ReportLab

## Phase 1 scaffold

This initial scaffold establishes the project structure, brand design system, cinematic introduction, public website shell, Flask API foundation, and core MySQL schema.

## Local setup

### Front end

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
flask run
```

### Database

Create a MySQL database named `velvet_bloom_deluxe`, then import:

```bash
mysql -u root -p velvet_bloom_deluxe < database/schema.sql
```

## Brand assets

Place the original VB cupcake-swirl rose-gold logo at:

```text
frontend/public/brand/vb-logo.svg
```

Do not redesign, recreate, replace, or distort the original logo.

## Important

Business contact details, policies, pricing, photography, and product information use configurable placeholders until supplied.
