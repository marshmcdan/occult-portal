# Occult Portal Tier 1 MVP

A privacy-forward numerology landing page and report flow designed for fast deployment on Vercel.

## What is included

- Single-page landing experience
- Instant numerology report generated through `/api/submit`
- Configurable master number handling
- Optional Supabase lead storage
- Tier 2 and Tier 3 teaser sections

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Optional: create `.env.local` for storage and numerology config:

   ```bash
   SUPABASE_URL=your-project-url
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   NUMEROLOGY_PRESERVE_MASTER_NUMBERS=true
   NUMEROLOGY_PRESERVE_COMPOUNDS_IN_DISPLAY=true
   ```

3. Create the Supabase table if you want signup storage:

   ```sql
   create table if not exists numerology_submissions (
     id bigint generated always as identity primary key,
     created_at timestamptz not null default now(),
     full_name text not null,
     email text not null,
     birth_date date not null,
     birth_time_nullable text,
     birth_location text not null,
     life_path_number integer not null,
     birthday_number integer not null,
     expression_number integer not null,
     soul_urge_number integer not null,
     personality_number integer not null,
     source text,
     consent_version text
   );
   ```

4. Run the local dev server:

   ```bash
   npm run dev
   ```

5. Run the numerology smoke check:

   ```bash
   npm run check
   ```

## Notes

- If Supabase variables are not set, profiles still generate immediately and the UI states that storage is disabled.
- Accented Latin characters are transliterated before calculations.
- Hyphens, apostrophes, and spaces are ignored for number calculations.
