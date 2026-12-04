# Chanani Hub

Responsive storefront starter for Chanani Hub, a Ghana-focused women's footwear shop.

## Stack
- Next.js
- Supabase (database, authentication and product image storage)
- Paystack Ghana (server-side payment initialization and verified webhooks)
- Vercel hosting

## Current state
This repository package contains the initial storefront design and a database foundation. It is **not yet a production e-commerce system**: checkout, authenticated admin screens, server-side stock reservation, Paystack verification/webhooks, delivery workflows and hardened admin authorization still need implementation and testing.

## Setup
1. Create a Supabase project.
2. Review and run `supabase/schema.sql` in its SQL Editor.
3. Configure the two trusted admin accounts; both are intended to have the `super_admin` role.
4. Copy `.env.example` to `.env.local` and add project values locally.
5. Run `npm install` then `npm run dev`.
6. Deploy through Vercel after environment variables and production flows have been tested.

Never commit `.env.local` or expose `PAYSTACK_SECRET_KEY` in browser code.
