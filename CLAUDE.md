# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Frontend of Yummy POS, a restaurant point-of-sale system that runs offline on one Windows PC. React 19, Vite 8, JavaScript (not TypeScript). The backend is a separate repository, `yummy_pos_bk`.

To log in during development, the backend must be running on `http://localhost:8080`. To have the login form filled in, set `VITE_LOGIN_USERNAME` and `VITE_LOGIN_PASSWORD` in `.env.development.local` for `npm run dev`, or in `.env.production.local` for the installed app (both ignored by Git). The owner asked for this on the installed app; remove that file and run the installer again to turn it off.

The full design is in `../docs/spec.md` and `../docs/architecture.md` (outside this repository). Read the relevant sections before building a feature. Check `package.json` before using a library, because some planned ones are not installed yet.

## Commands

```bash
npm run dev       # http://localhost:5173
npm run build
npm run lint
```

There is no test runner yet (Vitest is planned).

## Git workflow

- Never commit directly to `main` or `development`.
- Start each feature from an up-to-date `development`, on a branch named `feat/feature_name`, e.g. `feat/order_discount`. Use `fix/name` for bug fixes.
- If a feature needs both repositories, use the same branch name in each.
- Make small commits, each with one purpose and in a working state. Do not put a whole feature in one commit.
- Commit message format: `type(scope): short description`, e.g. `feat(orders): add discount dialog`. Types: `feat`, `fix`, `refactor`, `style`, `test`, `docs`, `chore`.
- Run `npm run lint` and `npm run build` before committing.
- Merge finished features into `development`. `main` receives only tested releases from `development`.
- Do not rewrite history that has been pushed.
- A push to `development` runs the checks on GitHub, and a push to `main` also updates the public demo (`.github/workflows/ci-cd.yml`).

## Architecture

Pages → features → `components/common` and `components/form` → `components/ui` (shadcn). Imports go only in that direction.

- API calls go component → feature hook (TanStack Query) → `api/*Api.js` → the shared Axios instance. Components never import Axios.
- Forms use Formik + Yup with the fields in `components/form`. Do not add React Hook Form, even though shadcn examples may use it.
- An action that may need a manager goes through `useApproval`: `withApproval((approver) => mutateAsync({ ...values, approver }))`. Do not build another approval pop-up.
- Printing goes through `PrintArea` (bills and tickets through `OrderPrint`, reports through `ReportPrint`), so only that content is on the paper.
- The backend sends the columns of each report. A new report needs only a line in `features/reports/lib/reportList.js`.
- For "today" in sales and reports use `getBusinessToday`, not `getToday`, because the business day starts at 4 AM.
- Totals shown in the UI are only a preview; the backend result is final.
- The access token stays in memory, never in `localStorage`. Use `localhost`, not `127.0.0.1`, or the refresh cookie is not sent.

## UI and UX

- Use shadcn components and theme variables. Do not hard-code colours, so the look stays consistent.
- Design the POS screen for speed and touch: few taps per order, targets of at least 44 × 44 px, total and Pay always visible.
- Support the keyboard: logical tab order, visible focus, Enter to submit, Esc to close.
- Every data screen has loading (skeleton), empty and error states.
- Give feedback for every action: disable the button while saving, then show a toast. Show form errors beside the field.
- Confirm destructive actions such as void, cancel and refund, and name exactly what will change.
- Never show status by colour alone; add text or an icon. Meet WCAG AA contrast.
- Keep animation short and useful, and respect `prefers-reduced-motion`.
- Layouts must work from 360 px phones to large screens, with no sideways page scroll (wide tables scroll inside their box). Below `lg` (1024 px) the side menu is a slide-in menu; below `md` (768 px) the POS shows the menu or the order, not both. Build mobile-first: base classes for phones, then `sm:`, `md:`, `lg:`.
- Show money as `Rs. 2,337.00`, right-aligned in tables.
- No CDN fonts, icons or scripts, because the app works offline.
