CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE public.todos (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT        NOT NULL,
  is_completed BOOLEAN    NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  user_id     UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Index for fast per-user queries
CREATE INDEX todos_user_id_idx ON public.todos (user_id);
