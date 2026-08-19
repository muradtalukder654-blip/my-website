insert into public.products (name,slug,description,price,compare_price,stock,status,featured,bestseller)
values
('Rose Bloom Dress','rose-bloom-dress','Elegant everyday dress with a soft, comfortable feel.',1890,2290,12,'active',true,true),
('Classic Black Gown','classic-black-gown','A timeless black look for parties and special evenings.',2590,2990,7,'active',true,false),
('Pastel Kameez','pastel-kameez','Soft pastel styling with an elegant silhouette.',2190,2490,9,'active',true,true)
on conflict (slug) do nothing;

insert into public.product_images(product_id,image_url,sort_order)
select id,'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=900&q=85',0 from public.products where slug='rose-bloom-dress'
on conflict do nothing;

insert into public.product_images(product_id,image_url,sort_order)
select id,'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85',0 from public.products where slug='classic-black-gown'
on conflict do nothing;

insert into public.product_images(product_id,image_url,sort_order)
select id,'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85',0 from public.products where slug='pastel-kameez'
on conflict do nothing;