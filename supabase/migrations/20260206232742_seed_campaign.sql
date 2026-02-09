-- Insert the first campaign only if it doesn't exist
do $$
declare
  v_campaign_id uuid;
begin
  -- Check if campaign exists
  select id into v_campaign_id from campaigns where name = 'Volume 1: The Beginning' limit 1;

  -- Create if missing
  if v_campaign_id is null then
    insert into campaigns (name, status, launch_date)
    values ('Volume 1: The Beginning', 'open', now())
    returning id into v_campaign_id;
    
    -- Link products
    insert into campaign_products (campaign_id, product_id, stock_level)
    select 
      v_campaign_id,
      id,
      20 -- Initial stock for both
    from products
    where name in ('Sticky Date Cake', 'Artisan Brownies');
  end if;
end $$;
