-- Create Products Table
create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  description text,
  price integer not null, -- stored in cents
  stock_level integer default 0 not null,
  ingredients text[] default '{}',
  allergens text[] default '{}',
  image_url text
);

-- Row Level Security (RLS)
alter table products enable row level security;

-- Policy: Everyone can read products
create policy "Products are viewable by everyone" 
  on products for select 
  using ( true );

-- Seed Data
insert into products (name, description, price, stock_level, ingredients, allergens, image_url) values
(
  'Sticky Date Cake',
  'Rich, moist sponge cake made with finely chopped dates, covered in a toffee sauce.',
  2800, -- $28.00
  10,
  ARRAY['Dates', 'Flour', 'Butter', 'Sugar', 'Eggs', 'Vanilla', 'Baking Soda'],
  ARRAY['Wheat', 'Eggs', 'Milk'],
  'https://placehold.co/1000x1000/F0E5D8/C68E59?text=Sticky+Date+Cake+Close+Up&font=playfair-display'
),
(
  'Artisan Brownies',
  'Fudgy, dark chocolate brownies with a crackly top and sea salt finish.',
  2400, -- $24.00
  15,
  ARRAY['Dark Chocolate', 'Butter', 'Sugar', 'Eggs', 'Flour', 'Cocoa Powder', 'Sea Salt'],
  ARRAY['Wheat', 'Eggs', 'Milk'],
  'https://placehold.co/1000x1000/E6DCCD/2C2520?text=Artisan+Brownies&font=playfair-display'
);
