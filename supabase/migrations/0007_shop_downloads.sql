-- Private storage for paid shop downloads (the YOUbased ebook PDF).
-- No access policies: only the server, using the secret key, can read it,
-- and it hands buyers a one-hour signed link once Stripe confirms payment.
insert into storage.buckets (id, name, public)
values ('shop-downloads', 'shop-downloads', false)
on conflict (id) do nothing;
