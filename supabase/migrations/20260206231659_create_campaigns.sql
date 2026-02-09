-- Create the campaigns table
create table if not exists campaigns (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  status text not null check (status in ('draft', 'open', 'fulfilling', 'closed')) default 'draft',
  launch_date timestamptz,
  created_at timestamptz default now()
);

-- Create the inventory linking table (Campaign <-> Product)
create table if not exists campaign_products (
  id uuid default gen_random_uuid() primary key,
  campaign_id uuid references campaigns(id) on delete cascade not null,
  product_id uuid references products(id) on delete cascade not null,
  stock_level int not null default 0,
  unique(campaign_id, product_id)
);

-- Add campaign link to orders (Moved to create_orders.sql to avoid dependency loop in fresh install)
-- alter table orders
-- add column if not exists campaign_id uuid references campaigns(id);

-- Enable RLS
alter table campaigns enable row level security;
alter table campaign_products enable row level security;

-- Policies (Simple for now: Public read active, Admin write all)
create policy "Public read open campaigns" on campaigns
  for select using (status = 'open');

create policy "Public read campaign products" on campaign_products
  for select using (
    exists (
      select 1 from campaigns
      where campaigns.id = campaign_products.campaign_id
      and campaigns.status = 'open'
    )
  );
