# Elevate Landing Page

Vite + React landing page for Elevate Info.

## Prerequisites

- **Node.js** 18+ (recommended: 20+)
- npm (comes with Node)

Optional: Python 3.10+ only if you need local asset scripts (`requirements.txt`).

## Setup

```bash
cd elevate_service
npm install
```

Copy env example and fill in values if needed:

```bash
cp .env.example .env
```

## Run

```bash
npm run dev
```

App runs at [http://localhost:3000](http://localhost:3000).

## Other scripts

| Command        | Description                |
|----------------|----------------------------|
| `npm run build`  | Production build         |
| `npm run preview`| Preview production build |
| `npm run lint`   | Typecheck (`tsc`)        |

## Optional Python tooling

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
pip install -r requirements.txt
```
