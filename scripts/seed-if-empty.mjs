// Seeds the database only when every table is empty.
//
// Runs as part of `npm run build` (before `next build`) so the prerendered
// pages — menu, packages, gallery, booking — bake real content into the HTML
// on a fresh host such as Vercel, where no database exists before the build.
// If any data is already present the seed is skipped, so a redeploy never
// wipes an existing database (bookings, messages, menu edits).
import { spawnSync } from 'node:child_process';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const TABLES = [
  ['users', (p) => p.user.count()],
  ['services', (p) => p.service.count()],
  ['menu items', (p) => p.menuItem.count()],
  ['packages', (p) => p.package.count()],
  ['bookings', (p) => p.booking.count()],
  ['gallery items', (p) => p.galleryItem.count()],
  ['chefs', (p) => p.chef.count()],
  ['testimonials', (p) => p.testimonial.count()],
  ['contact messages', (p) => p.contactMessage.count()],
];

async function main() {
  const counts = [];
  for (const [label, count] of TABLES) {
    counts.push([label, await count(prisma)]);
  }

  const total = counts.reduce((sum, [, n]) => sum + n, 0);
  if (total > 0) {
    const menuCount = counts.find(([label]) => label === 'menu items')?.[1] ?? 0;
    console.log(
      `seed-if-empty: database already has data (${menuCount} menu items) — skipping seed.`
    );
    return;
  }

  console.log('seed-if-empty: database is empty — running full seed...');
  const result = spawnSync(process.execPath, ['prisma/seed.mjs'], {
    stdio: 'inherit',
  });
  process.exit(result.status ?? 1);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
