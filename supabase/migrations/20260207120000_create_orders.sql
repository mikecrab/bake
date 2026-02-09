-- Create Orders Table
create table if not exists orders (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  status text not null default 'pending', -- 'pending', 'paid', 'fulfilled'
  total_amount integer not null, -- stored in cents
  items jsonb not null default '[]'::jsonb, -- Array of bought items snapshot
  stripe_session_id text, -- To link back to Stripe
  customer_email text,
  campaign_id uuid references campaigns(id) -- Linked to specific drop
);

-- Enable RLS
alter table orders enable row level security;

-- Policies (Simple for now: server can read/write, public can insert?)
-- Actually, for now, we will allow public insert since we might create order before auth/webhook?
-- But strictly usually webhook does insertion. 
-- Let's allow public insert for the immediate 'Checkout' intent if we do strict client-side creation, 
-- but better: only allow Service Role to fully manage, or public to read their own if auth'd.
-- Since we are Anon, let's just enable RLS but maybe allow specific policies later.
-- For v1, let's keep it open for Anon INSERT if needed? Or just Server Role?
-- Ideally: The Webhook (Service Role) creates the PAID order.
-- BUT, we might want to create a PENDING order when they click checkout? 
-- Let's just create the table for now. The Policy below allows Anon to insert (for testing) but we'll lock it down later.

drop policy if exists "Enable insert for all users" on orders;
create policy "Enable insert for all users" on orders for insert with check (true);

drop policy if exists "Enable read for all users" on orders;
create policy "Enable read for all users" on orders for select using (true);
