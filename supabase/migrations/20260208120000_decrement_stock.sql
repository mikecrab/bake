-- Secure function to decrement stock
-- "SECURITY DEFINER" means it runs with Admin privileges, bypassing RLS
create or replace function decrement_stock(p_product_id uuid, p_quantity int, p_campaign_id uuid)
returns void
language plpgsql
security definer
as $$
begin
  update campaign_products
  set stock_level = greatest(0, stock_level - p_quantity)
  where product_id = p_product_id 
  and campaign_id = p_campaign_id;
end;
$$;
