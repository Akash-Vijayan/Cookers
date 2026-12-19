import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { MENU_ITEMS, PACKAGES, SERVICES, GALLERY_STOCK } from '../src/lib/site-data.mjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Clean existing database
  await prisma.contactMessage.deleteMany({});
  await prisma.testimonial.deleteMany({});
  await prisma.chef.deleteMany({});
  await prisma.galleryItem.deleteMany({});
  await prisma.booking.deleteMany({});
  await prisma.package.deleteMany({});
  await prisma.menuItem.deleteMany({});
  await prisma.service.deleteMany({});
  await prisma.user.deleteMany({});

  // 2. Create Users
  // Prefer SEED_ADMIN_PASSWORD so deployments never ship a guessable admin
  // password; the legacy fallback is dev-only and warns loudly.
  const adminPasswordPlain = process.env.SEED_ADMIN_PASSWORD || 'admin123';
  if (!process.env.SEED_ADMIN_PASSWORD) {
    console.warn(
      '[seed] SEED_ADMIN_PASSWORD not set — using the weak dev fallback. Set SEED_ADMIN_PASSWORD before seeding anything shared.'
    );
  }
  const adminPassword = await bcrypt.hash(adminPasswordPlain, 10);
  const customerPassword = await bcrypt.hash('customer123', 10);

  await prisma.user.create({
    data: {
      name: 'DD Admin',
      email: 'admin@cookers.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  const customer = await prisma.user.create({
    data: {
      name: 'John Doe',
      email: 'customer@gmail.com',
      password: customerPassword,
      role: 'USER',
    },
  });

  console.log('Users seeded successfully.');

  // 3. Create Packages (content lives in src/lib/site-data.mjs)
  const [, goldPkg] = await Promise.all(
    PACKAGES.map((pkg) => prisma.package.create({ data: pkg }))
  );

  console.log('Packages seeded successfully.');

  // 4. Create Services
  
  for (const svc of SERVICES) {
    await prisma.service.create({ data: svc });
  }
  console.log('Services seeded successfully.');

  // 5. Create Menu Items — DD Cookers Real Menu
  
  for (const item of MENU_ITEMS) {
    await prisma.menuItem.create({ data: item });
  }
  console.log('Menu Items seeded successfully.');

  // 6. Create Chefs
  const chefs = [
    {
      name: 'Rajeev Kapoor',
      designation: 'Executive Head Chef',
      specialty: 'Traditional Indian & Mughlai Feasts',
      experience: 16,
      bio: 'Chef Rajeev spent years mastering spices in northern India. He curates rich, nostalgic curries and slow-cooked biryanis that define our premium wedding packages.',
      imageUrl: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Sarah Jenkins',
      designation: 'Sous Chef',
      specialty: 'Live Italian & Contemporary Pasta',
      experience: 9,
      bio: 'Chef Sarah brings passion for live interaction and fresh doughs. She runs our famous live pasta, pizza, and stir-fry counters with theatrical flair.',
      imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Marcus Bell',
      designation: 'Pastry & Dessert Chef',
      specialty: 'Artisanal Confectionery & Sweet Stations',
      experience: 11,
      bio: 'Chef Marcus is a chocolatier who curates dessert buffets featuring cotton candy spinners, molten fountains, traditional sweets, and delicate French pastries.',
      imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
    },
  ];

  for (const chef of chefs) {
    await prisma.chef.create({ data: chef });
  }
  console.log('Chefs seeded successfully.');

  // 6b. Create Gallery Items
  
  for (const item of GALLERY_STOCK) {
    await prisma.galleryItem.create({ data: item });
  }
  console.log('Gallery Items seeded successfully.');

  // 7. Create Testimonials
  const testimonials = [
    {
      customerName: 'Aishwarya Roy',
      content: 'Cookers handled our wedding food for 250 guests. The Gold Package was amazing! The Live Pasta and BBQ tikkas were the highlight. Every single guest praised the taste!',
      rating: 5,
      isApproved: true,
      eventDate: '2026-05-12',
    },
    {
      customerName: 'Robert D.',
      content: 'We used their Corporate Catering for our company summit. Extremely punctual, professional buffet decoration, and hygienic setup. Highly recommended!',
      rating: 5,
      isApproved: true,
      eventDate: '2026-06-02',
    },
    {
      customerName: 'Nisha Sharma',
      content: 'The Cotton Candy and Popcorn machines were a huge hit at my son\'s 5th birthday. The staff was clean and very friendly with the children.',
      rating: 4,
      isApproved: true,
      eventDate: '2026-05-28',
    },
    {
      customerName: 'David Miller',
      content: 'Excellent food, custom pricing structure, and super smooth process. The mock pricing estimator on their booking site was extremely accurate.',
      rating: 5,
      isApproved: false, // Pending approval
      eventDate: '2026-06-15',
    },
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({ data: testimonial });
  }
  console.log('Testimonials seeded successfully.');

  // 8. Create Contact Messages
  const contactMessages = [
    {
      name: 'Amit Patel',
      email: 'amit.patel@yahoo.com',
      message: 'Hello, do you support pure Jain catering menus for a small family gathering of 40 people? Let me know the prices.',
      status: 'UNREAD',
    },
    {
      name: 'Clarissa Vance',
      email: 'clarissa@vancemedia.com',
      message: 'Looking for a quote for corporate office lunch box delivery for 100 staff members daily. Please call back.',
      status: 'RESOLVED',
    },
  ];

  for (const msg of contactMessages) {
    await prisma.contactMessage.create({ data: msg });
  }
  console.log('Contact Messages seeded successfully.');

  // 9. Create a Sample Booking for our Customer
  await prisma.booking.create({
    data: {
      userId: customer.id,
      eventType: 'Birthday Party',
      date: '2026-08-25',
      time: '18:30',
      venue: 'Sheraton Grand Hall, Suite B',
      guestCount: 80,
      packageId: goldPkg.id,
      estimatedPrice: 79920, // 80 guests * 999
      status: 'APPROVED',
      specialRequests: 'Please make sure there are plenty of vegetarian snacks for our elders. Live station needs to setup by 17:30.',
      optionalServices: 'Popcorn Station, Cotton Candy Station',
    },
  });

  console.log('Sample booking seeded.');
  console.log('Database Seeding Completed Successfully! 🎉');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
