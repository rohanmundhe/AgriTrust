-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- USERS TABLE
create table public.users (
  id uuid default uuid_generate_v4() primary key,
  email text unique not null,
  password text not null, -- In a real app, hash this!
  name text,
  role text check (role in ('farmer', 'buyer')),
  bio text,
  profile_image text,
  location text,
  latitude float,
  longitude float,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- LISTINGS TABLE
create table public.listings (
  id uuid default uuid_generate_v4() primary key,
  farmer_id uuid references public.users(id) not null,
  crop text not null,
  variety text,
  quantity float not null, -- Stored as number (kg)
  price float not null, -- Price per kg in Rupees
  grade text, -- e.g., 'A', 'B', 'C'
  freshness text, -- e.g., 'Harvested Today'
  image text,
  description text,
  location text, -- Human readable location
  latitude float,
  longitude float,
  status text default 'active' check (status in ('active', 'sold', 'pending')),
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- ORDERS TABLE
create table public.orders (
  id uuid default uuid_generate_v4() primary key,
  buyer_id uuid references public.users(id) not null,
  listing_id uuid references public.listings(id) not null,
  quantity float not null,
  total_price float not null,
  status text default 'pending' check (status in ('pending', 'completed', 'cancelled')),
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable RLS (Optional but recommended)
alter table public.users enable row level security;
alter table public.listings enable row level security;
alter table public.orders enable row level security;

-- POLICIES (Simplified for Hackathon - Public Read, Auth Write)
create policy "Public users are viewable by everyone" on public.users for select using (true);
create policy "Users can insert their own profile" on public.users for insert with check (true);
create policy "Users can update own profile" on public.users for update using (true);

create policy "Listings are viewable by everyone" on public.listings for select using (true);
create policy "Farmers can insert listings" on public.listings for insert with check (true);
create policy "Farmers can update own listings" on public.listings for update using (true); -- simplified

create policy "Buyers can see their orders" on public.orders for select using (true); -- simplified
create policy "Buyers can create orders" on public.orders for insert with check (true);
