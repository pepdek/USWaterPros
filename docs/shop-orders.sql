-- Retail shop tables. Apply only after owner approval. Do not run this against production from a preview branch.
-- Service role only. No public insert policy.

create table if not exists retail_orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  stripe_session_id text not null unique,
  status text not null default 'paid',
  email text,
  customer_name text,
  phone text,
  shipping jsonb,
  amount_cents integer,
  cart jsonb,
  fulfillments jsonb,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

alter table retail_orders enable row level security;
