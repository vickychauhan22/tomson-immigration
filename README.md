# TOMSON IMMIGRATION PVT. LTD.

Premium React + Laravel + MySQL immigration consultancy starter project.

## Included
- Responsive React website with luxury maroon / ivory / gold styling.
- React Router pages for home, about, services, countries, study/work abroad, success stories, blog, contact, consultation and admin.
- Country and service detail routes generated from editable data.
- Enquiry and consultation forms wired to Laravel API endpoints.
- Laravel API routes, models, migration and controller examples for enquiries and consultations.
- Admin dashboard UI starter. Protect it with Laravel Sanctum before production.

## Run frontend
```bash
cd frontend
npm install
npm run dev
```
Create `frontend/.env`:
```env
VITE_API_URL=http://127.0.0.1:8000/api
```

## Install backend into a fresh Laravel app
```bash
composer create-project laravel/laravel backend-app
```
Copy the contents of this project's `backend/` folder into that Laravel app, then configure `.env` for MySQL:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=tomson_immigration
DB_USERNAME=root
DB_PASSWORD=
```
Run:
```bash
php artisan migrate
php artisan serve
```

## Important before launch
- Replace all company contact placeholders, logo and map embed.
- Add real company registration/licensing details only after verification.
- Success stories and testimonials are explicitly demo placeholders; replace them with consented genuine material.
- Add Laravel Sanctum authentication, role-based authorization, rate limiting, email verification, CAPTCHA, secure image storage and audit logging before exposing admin publicly.
- Immigration eligibility and policy text changes frequently. Have qualified professionals verify all country-specific content before publication. This starter intentionally avoids promises or fabricated approval statistics.
