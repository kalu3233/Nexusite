/*
# Create contact submissions table

1. New Tables
- `contact_submissions`
- `id` (uuid, primary key)
- `name` (text, not null)
- `email` (text, not null)
- `subject` (text, not null)
- `message` (text, not null)
- `created_at` (timestamp)
2. Security
- Enable RLS on `contact_submissions`.
- Allow anon + authenticated users to submit contact forms.
- Only allow reading for authenticated users (admin access).
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact" ON contact_submissions;
CREATE POLICY "anon_insert_contact" ON contact_submissions FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "select_contact_admin" ON contact_submissions;
CREATE POLICY "select_contact_admin" ON contact_submissions FOR SELECT
  TO authenticated USING (true);
