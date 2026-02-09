-- Add stripe_product_id to products table
alter table products add column if not exists stripe_product_id text;

-- Update existing products with the IDs provided by the user
-- Sticky Date Cake
update products 
set stripe_product_id = 'prod_TvnjCyXJNbz29I'
where name = 'Sticky Date Cake';

-- Artisan Brownies
update products 
set stripe_product_id = 'prod_TvnqppIOLpTa0e'
where name = 'Artisan Brownies';
