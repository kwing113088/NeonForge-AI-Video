import Stripe from 'stripe';
if (!process.env.STRIPE_SECRET_KEY) throw new Error('STRIPE_SECRET_KEY missing');
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' });
export const PRICES = {
  starter: process.env.PRICE_STARTER!,
  pro: process.env.PRICE_PRO!,
  enterprise: process.env.PRICE_ENTERPRISE!,
};
export const DOMAIN = process.env.NEXT_PUBLIC_DOMAIN || 'http://localhost:3000';
