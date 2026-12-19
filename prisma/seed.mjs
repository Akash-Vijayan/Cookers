import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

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

  const _admin = await prisma.user.create({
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

  // 3. Create Packages
  const _silverPkg = await prisma.package.create({
    data: {
      name: 'Silver Package',
      description: 'Ideal for intimate gatherings, small birthdays, or cozy family get-togethers.',
      price: 499,
      guestCapacity: 50,
      menuHighlights: '2 Starters, 3 Main Courses, 1 Dessert, 1 Beverage',
      servicesIncluded: 'Buffet Table Setup, Basic Ceramic Crockery, 2 Servers, Trash Management',
      isFeatured: false,
    },
  });

  const goldPkg = await prisma.package.create({
    data: {
      name: 'Gold Package',
      description: 'Our most popular choice. Great for corporate events, grand birthdays, and mid-sized weddings.',
      price: 999,
      guestCapacity: 150,
      menuHighlights: '4 Starters, 5 Main Courses, 2 Desserts, 2 Beverages, 1 Live Counter',
      servicesIncluded: 'Premium Buffet Decoration, Fine Ceramic Crockery, 4 Servers, Live Station Chef, Waste Disposal',
      isFeatured: true,
    },
  });

  const _platinumPkg = await prisma.package.create({
    data: {
      name: 'Platinum Package',
      description: 'A grand, rich menu made for large weddings, big company events, and grand celebrations.',
      price: 1799,
      guestCapacity: 300,
      menuHighlights: '6 Starters, 7 Main Courses, 3 Desserts, 3 Beverages, 2 Live Counters, Custom Salad Bar',
      servicesIncluded: 'Luxury Floral Buffet Setup, Fine-Bone China & Premium Cutlery, 8 Servers, Event Supervisor, Live Chefs',
      isFeatured: false,
    },
  });

  console.log('Packages seeded successfully.');

  // 4. Create Services
  const services = [
    {
      name: 'Wedding Catering',
      description: 'Beautiful multi-course feasts, decorated buffet tables, and top service for your special day.',
      basePrice: 50000,
      imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
      category: 'Catering',
    },
    {
      name: 'Corporate Catering',
      description: 'Professional catering for board meetings, annual events, and office parties with punctual delivery.',
      basePrice: 30000,
      imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
      category: 'Catering',
    },
    {
      name: 'Birthday Catering',
      description: 'Fun, tasty, and customized menus to make birthday celebrations special for kids and adults alike.',
      basePrice: 15000,
      imageUrl: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
      category: 'Catering',
    },
    {
      name: 'Live Cooking Station',
      description: 'Watch our master chefs toss pasta, bake pizzas, or sizzle stir-fry live right before your guests.',
      basePrice: 20000,
      imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80',
      category: 'Live Station',
    },
    {
      name: 'Popcorn Station',
      description: 'Fresh, warm popcorn popped live in theater-style machines. Perfect for movie nights and kids parties.',
      basePrice: 5000,
      imageUrl: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=800&q=80',
      category: 'Counter',
    },
    {
      name: 'Cotton Candy Station',
      description: 'Sweet, fluffy spun cotton candy in multiple colors and flavors, served live on sticks.',
      basePrice: 5000,
      imageUrl: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80',
      category: 'Counter',
    },
    {
      name: 'BBQ Counter',
      description: 'Charcoal grilled kebabs, tikkas, and smoked veggies prepared live with signature marinades.',
      basePrice: 25000,
      imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
      category: 'Live Station',
    },
    {
      name: 'Juice Counter',
      description: 'Freshly squeezed seasonal fruits, mocktails, and refreshing summer coolers served chilled.',
      basePrice: 10000,
      imageUrl: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=800&q=80',
      category: 'Counter',
    },
    {
      name: 'Dessert Counter',
      description: 'A decadent collection of pastries, traditional sweets, chocolate fountains, and ice creams.',
      basePrice: 18000,
      imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
      category: 'Counter',
    },
    {
      name: 'Custom Event Catering',
      description: 'Custom event planning where we design special recipes, themes, and layouts just for you.',
      basePrice: 25000,
      imageUrl: 'https://images.unsplash.com/photo-1532635241-17e820aac597?auto=format&fit=crop&w=800&q=80',
      category: 'Catering',
    },
  ];

  for (const svc of services) {
    await prisma.service.create({ data: svc });
  }
  console.log('Services seeded successfully.');

  // 5. Create Menu Items — DD Cookers Real Menu
  const menuItems = [
    // ===== BREAKFAST (14 items) =====
    { name: 'Idly', description: 'Soft, fluffy steamed rice cakes — a classic South Indian breakfast staple.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1788621879512-0aefb7a774ff?auto=format&fit=crop&w=500&q=80' },
    { name: 'Dosai', description: 'Crispy golden rice and lentil crepe served with sambar and chutney.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1694849789325-914b71ab4075?auto=format&fit=crop&w=500&q=80' },
    { name: 'Poori', description: 'Puffed whole wheat deep-fried bread served with potato masala.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1789990642580-58a36f812d11?auto=format&fit=crop&w=500&q=80' },
    { name: 'Pongal', description: 'Creamy rice and lentils tempered with pepper, cumin, ginger, and cashews.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1562525922-cde78e2119f9?auto=format&fit=crop&w=500&q=80' },
    { name: 'Masala Dosai', description: 'Crisp rice crepe stuffed with spiced potato filling and red garlic chutney.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1743517894265-c86ab035adef?auto=format&fit=crop&w=500&q=80' },
    { name: 'Appam', description: 'Lacy fermented rice crepe with soft center, served with coconut milk.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1789993494863-437bee68f8e6?auto=format&fit=crop&w=500&q=80' },
    { name: 'Onion Dosai', description: 'Crispy crepe loaded with caramelized onions, green chillies, and coriander.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1743615467363-250466982515?auto=format&fit=crop&w=500&q=80' },
    { name: 'Podi Dosai', description: 'Crispy rice crepe coated with house-ground spiced lentil powder and ghee.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1791209135209-5fe1e8295b47?auto=format&fit=crop&w=500&q=80' },
    { name: 'Sambar', description: 'Slow-simmered vegetable stew with drumsticks, tamarind, and hand-pounded spices.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1670432320633-08b1959aa883?auto=format&fit=crop&w=500&q=80' },
    { name: 'Coconut Chutney', description: 'Freshly grated coconut ground with green chillies and tempered with mustard seeds.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1727404769553-f0ea7024de9e?auto=format&fit=crop&w=500&q=80' },
    { name: 'Spicy Chutney', description: 'Tangy and spicy tomato-onion chutney roasted with red chillies and south Indian spices.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1623648920623-8f0b73b8818b?auto=format&fit=crop&w=500&q=80' },
    { name: 'Vada', description: 'Crispy golden deep-fried lentil doughnuts seasoned with pepper, ginger, and curry leaves.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1756757077703-26dc3ba7e853?auto=format&fit=crop&w=500&q=80' },
    { name: 'Tea Coffee', description: 'Freshly brewed filter coffee and aromatic tea — traditional Tamil Nadu style.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1668236482744-b48b28650f12?auto=format&fit=crop&w=500&q=80' },
    { name: 'Kesari', description: 'Warm, fragrant semolina sweet cooked with ghee, saffron, cashews, and raisins.', category: 'Breakfast', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1794125342522-c49409ed54c9?auto=format&fit=crop&w=500&q=80' },

    // ===== BIRYANI (4 items) =====
    { name: 'Mutton Biryani', description: 'Tender mutton pieces layered with aromatic basmati rice, slow-cooked dum style.', category: 'Biryani', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=500&q=80' },
    { name: 'Chicken Biryani', description: 'Juicy chicken marinated in exotic spices, layered with fragrant basmati rice.', category: 'Biryani', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1782541370275-6761522e39d1?auto=format&fit=crop&w=500&q=80' },
    { name: 'Seela Fish Biryani', description: 'Fresh Seela fish fillets cooked with spices and long-grain basmati rice.', category: 'Biryani', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1764315652645-81e5c2bdafb9?auto=format&fit=crop&w=500&q=80' },
    { name: 'Prawn Biryani', description: 'Succulent prawns cooked with south Indian spices and aromatic rice.', category: 'Biryani', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1551326844-4df70f78d0e9?auto=format&fit=crop&w=500&q=80' },

    // ===== SPECIAL BIRYANI (14 items) =====
    { name: 'Hyderabadi Biryani', description: 'Classic Hyderabadi dum biryani with saffron-infused rice and slow-cooked meat.', category: 'Special Biryani', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=500&q=80' },
    { name: 'Aatukaal Biryani (Seeraga Samba)', description: 'Tirunelveli-style goat leg biryani with aromatic seeraga samba rice.', category: 'Special Biryani', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=500&q=80' },
    { name: 'Nattu Kozhi Biryani', description: 'Country chicken biryani with traditional spices and hand-pounded masala.', category: 'Special Biryani', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80' },
    { name: 'Turkey Biryani', description: 'Tender turkey meat slow-cooked with fragrant basmati rice and exotic spices.', category: 'Special Biryani', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1710091691777-3115088962c4?auto=format&fit=crop&w=500&q=80' },
    { name: 'Kaadai Biryani', description: 'Quail biryani — a rare delicacy with tender quail and aromatic rice.', category: 'Special Biryani', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1716550781939-beb7d7247aae?auto=format&fit=crop&w=500&q=80' },
    { name: 'Egg Biryani', description: 'Boiled eggs cooked with spiced rice and aromatic herbs.', category: 'Special Biryani', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1644677859249-e0c8f5b4a74b?auto=format&fit=crop&w=500&q=80' },
    { name: 'Idiyappam Biryani', description: 'String hoppers infused with biryani spices — a unique Tirunelveli specialty.', category: 'Special Biryani', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1633945274309-2c16c9682a8c?auto=format&fit=crop&w=500&q=80' },
    { name: 'Semiya Biryani', description: 'Vermicelli biryani — delicate sevai cooked with spices and ghee.', category: 'Special Biryani', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1691171047462-66025ecd5efc?auto=format&fit=crop&w=500&q=80' },
    { name: 'Mushroom Biryani', description: 'Fresh mushrooms cooked with aromatic rice and whole spices.', category: 'Special Biryani', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=500&q=80' },
    { name: 'Paneer Biryani', description: 'Cottage cheese cubes layered with saffron rice and mild spices.', category: 'Special Biryani', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?auto=format&fit=crop&w=500&q=80' },
    { name: 'Veg Biryani (Gopi 65, Gravy)', description: 'Vegetable biryani topped with crispy Gopi 65 and rich gravy.', category: 'Special Biryani', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1788538397153-2d657cd6ca00?auto=format&fit=crop&w=500&q=80' },
    { name: 'Plain Biryani', description: 'Aromatic basmati rice cooked with whole garam masala — simple and flavorful.', category: 'Special Biryani', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1684409642850-b48e5ab8e67c?auto=format&fit=crop&w=500&q=80' },
    { name: 'Kushka Biryani', description: 'Spiced plain biryani rice — the perfect accompaniment to any gravy.', category: 'Special Biryani', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1752673508949-f4aeeaef75f0?auto=format&fit=crop&w=500&q=80' },
    { name: 'Thakkali Biryani', description: 'Tangy tomato-based biryani with south Indian spice blend.', category: 'Special Biryani', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1681546898018-961e2a05c6fa?auto=format&fit=crop&w=500&q=80' },

    // ===== RICE VARIETIES (15 items) =====
    { name: 'Mutton Ghee Rice', description: 'Fragrant basmati rice cooked with tender mutton pieces and pure ghee.', category: 'Rice Varieties', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1779469716753-ddb6937c63a0?auto=format&fit=crop&w=500&q=80' },
    { name: 'Chicken Ghee Rice', description: 'Aromatic rice cooked with succulent chicken pieces and ghee.', category: 'Rice Varieties', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1733414717515-d997dafb7341?auto=format&fit=crop&w=500&q=80' },
    { name: 'Normal Rice (Mutton)', description: 'Steamed rice served with mutton curry — simple comfort food.', category: 'Rice Varieties', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1668236499396-a62d2d1cb0cf?auto=format&fit=crop&w=500&q=80' },
    { name: 'Normal Rice (Chicken)', description: 'Steamed rice served with chicken curry — a wholesome meal.', category: 'Rice Varieties', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1708782344490-9026aaa5eec7?auto=format&fit=crop&w=500&q=80' },
    { name: 'Marunthu Soru', description: 'Medicinal rice cooked with herbs and traditional spices — a Tirunelveli specialty.', category: 'Rice Varieties', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1562599746-de35a173487a?auto=format&fit=crop&w=500&q=80' },
    { name: 'Curd Rice', description: 'Creamy yogurt rice tempered with mustard, curry leaves, and green chillies.', category: 'Rice Varieties', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1633383718081-22ac93e3db65?auto=format&fit=crop&w=500&q=80' },
    { name: 'Lemon Rice', description: 'Tangy rice tempered with peanuts, mustard seeds, turmeric, and fresh lemon.', category: 'Rice Varieties', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1733414717545-1d7031befbcf?auto=format&fit=crop&w=500&q=80' },
    { name: 'Tamarind Rice', description: 'Tangy puliyodharai rice with tamarind paste, peanuts, and south Indian spices.', category: 'Rice Varieties', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1666190092689-e3968aa0c32c?auto=format&fit=crop&w=500&q=80' },
    { name: 'Coconut Rice', description: 'Mild and fragrant rice mixed with freshly grated coconut and tempering.', category: 'Rice Varieties', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1789991184293-224a84e41900?auto=format&fit=crop&w=500&q=80' },
    { name: 'Candy Rice', description: 'Sweet jaggery-infused rice with cardamom, cashews, and ghee.', category: 'Rice Varieties', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1665556899022-9761f95769e5?auto=format&fit=crop&w=500&q=80' },
    { name: 'Tomato Rice', description: 'Tangy rice cooked with ripe tomatoes, onions, and aromatic spices.', category: 'Rice Varieties', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1664288377740-1bec924cd622?auto=format&fit=crop&w=500&q=80' },
    { name: 'Sambar Rice', description: 'Rice mixed with hot sambar, ghee, and a medley of vegetables.', category: 'Rice Varieties', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1794125283094-ae6a445866a6?auto=format&fit=crop&w=500&q=80' },
    { name: 'Curry Leaves Rice', description: 'Aromatic rice infused with fresh curry leaves and south Indian tempering.', category: 'Rice Varieties', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1680461659647-8c0501b1f7c6?auto=format&fit=crop&w=500&q=80' },
    { name: 'Coriander Rice', description: 'Fresh coriander-infused rice with mild spices and lemon juice.', category: 'Rice Varieties', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1767324672758-d3958e80f6ea?auto=format&fit=crop&w=500&q=80' },
    { name: 'Veg Rice', description: 'Mixed vegetable rice cooked with seasonal vegetables and mild spices.', category: 'Rice Varieties', availability: true, dietaryTag: 'VEG', imageUrl: 'https://images.unsplash.com/photo-1654333433211-608057c71603?auto=format&fit=crop&w=500&q=80' },

    // ===== STARTERS (41 items) =====
    // Mutton Starters (6)
    { name: 'Mutton Chaaps', description: 'Tender mutton ribs marinated in spices and grilled to smoky perfection.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=500&q=80' },
    { name: 'Mutton Chukka', description: 'Spicy and dry mutton fry with roasted coconut and curry leaves.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1566635502495-665438372fdd?auto=format&fit=crop&w=500&q=80' },
    { name: 'Mutton Vettai Kari', description: 'Country-style mutton curry slow-cooked in iron wok with rustic spices.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1676436294062-011a8aae2120?auto=format&fit=crop&w=500&q=80' },
    { name: 'Mutton Boneless Gravy', description: 'Succulent boneless mutton pieces in a rich, aromatic gravy.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1631292784640-2b24be784d5d?auto=format&fit=crop&w=500&q=80' },
    { name: 'Mutton Fry', description: 'Crispy-fried mutton pieces tossed with onions and spicy masala.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1633945488458-f8cc1f3a0144?auto=format&fit=crop&w=500&q=80' },
    { name: 'Mutton Keema', description: 'Minced mutton cooked with onions, tomatoes, and aromatic spices.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1659716306796-03ba1370da45?auto=format&fit=crop&w=500&q=80' },

    // Chicken Starters (14)
    { name: 'Chicken 65', description: 'The iconic spicy deep-fried chicken with red chilli marinade.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1641873933980-fcff60026f50?auto=format&fit=crop&w=500&q=80' },
    { name: 'Chicken Boneless', description: 'Tender boneless chicken pieces marinated and fried to golden perfection.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1566918214014-a3b3e0132267?auto=format&fit=crop&w=500&q=80' },
    { name: 'Chettinad Chicken', description: 'Fiery Chettinad-style chicken with freshly ground spice paste.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1750190624513-020c9df74b13?auto=format&fit=crop&w=500&q=80' },
    { name: 'Dragon Chicken', description: 'Crispy chicken tossed in a sweet and spicy dragon sauce.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1792926941058-48caba8350ed?auto=format&fit=crop&w=500&q=80' },
    { name: 'Chicken Pakoda', description: 'Crispy gram flour-battered chicken fritters with spicy masala.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1765360024320-b2ab819c6f75?auto=format&fit=crop&w=500&q=80' },
    { name: 'Garlic Chicken', description: 'Chicken pieces infused with roasted garlic and bold spices.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1707056503922-91c9ebaf0774?auto=format&fit=crop&w=500&q=80' },
    { name: 'Golden Chicken', description: 'Golden-fried crispy chicken with a crunchy outer layer.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1567529854970-ce2c4207e242?auto=format&fit=crop&w=500&q=80' },
    { name: 'Pepper Chicken 65', description: 'Spicy pepper-infused Chicken 65 with a bold black pepper kick.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1642821372878-9004c24b7897?auto=format&fit=crop&w=500&q=80' },
    { name: 'Grill Chicken', description: 'Charcoal-grilled whole chicken pieces with smoky tandoori marinade.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1652545296821-09a023a9fd08?auto=format&fit=crop&w=500&q=80' },
    { name: 'Chicken Manchurian', description: 'Indo-Chinese style chicken balls in a tangy manchurian sauce.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1623689048105-a17b1e1936b8?auto=format&fit=crop&w=500&q=80' },
    { name: 'Chicken Tikka', description: 'Succulent chicken chunks marinated in yogurt and spices, grilled in clay oven.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1793093399980-78c115de8377?auto=format&fit=crop&w=500&q=80' },
    { name: 'Chicken Lollipop', description: 'Crispy drumette chicken wings tossed in spicy Schezwan sauce.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1766589220977-143f5cba3f22?auto=format&fit=crop&w=500&q=80' },
    { name: 'Chicken Semi Gravy', description: 'Tender chicken pieces in a thick, luscious masala gravy.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1694579740719-0e601c5d2437?auto=format&fit=crop&w=500&q=80' },
    { name: 'Chicken Chukka', description: 'Dry, spicy chicken masala with roasted onions and curry leaves.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1750190624838-0ef2c58a67f0?auto=format&fit=crop&w=500&q=80' },
    { name: 'Chicken Chaaps (Coconut Mixing)', description: 'Chicken chaaps tossed with freshly grated coconut and mild spices.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1788843304145-bec146aa83c5?auto=format&fit=crop&w=500&q=80' },

    // Nattu Kozhi Starters (12)
    { name: 'Nattu Kozhi 65', description: 'Country chicken deep-fried with traditional red chilli marinade.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1750190625049-b9f5c019f01f?auto=format&fit=crop&w=500&q=80' },
    { name: 'Nattu Kozhi Dry Masala', description: 'Country chicken cooked dry with hand-pounded masala paste.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1736239092878-95523f1b1d25?auto=format&fit=crop&w=500&q=80' },
    { name: 'Nattu Kozhi Golden Fry', description: 'Golden-fried country chicken with crispy turmeric coating.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1603122876935-13e7f40c3984?auto=format&fit=crop&w=500&q=80' },
    { name: 'Nattu Kozhi Pepper 65', description: 'Pepper-spiked country chicken 65 with bold black pepper flavor.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1766567461692-32c352d198d4?auto=format&fit=crop&w=500&q=80' },
    { name: 'Nattu Kozhi Green', description: 'Country chicken with green chilli and coriander-based green masala.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1750190624738-388a95f67131?auto=format&fit=crop&w=500&q=80' },
    { name: 'Nattu Kozhi Manchurian', description: 'Country chicken in Indo-Chinese manchurian sauce — a fusion delicacy.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1696265498747-efc4c0dd7b98?auto=format&fit=crop&w=500&q=80' },
    { name: 'Nattu Kozhi Tikka', description: 'Country chicken tikka marinated in spices and grilled on charcoal.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=500&q=80' },
    { name: 'Nattu Kozhi Semi Gravy', description: 'Country chicken in a thick, rich semi-gravy masala.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1767974877206-a594e0b1008e?auto=format&fit=crop&w=500&q=80' },
    { name: 'Nattu Kozhi Chukka', description: 'Dry country chicken masala with roasted coconut and curry leaves.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1757445060056-6d6aeec73de4?auto=format&fit=crop&w=500&q=80' },
    { name: 'Nattu Kozhi Grill Full', description: 'Whole country chicken grilled with tandoori marinade over charcoal.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=500&q=80' },
    { name: 'Nattu Kozhi Chaaps', description: 'Country chicken chaaps grilled with bold spices and aromatic herbs.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1642821368752-9535863c714e?auto=format&fit=crop&w=500&q=80' },
    { name: 'Pepper Chicken', description: 'Succulent chicken pieces tossed with freshly cracked black pepper.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1775039984426-544b16dc2993?auto=format&fit=crop&w=500&q=80' },

    // Kaadai (Quail) Starters (8)
    { name: 'Golden Kaadai', description: 'Golden-fried quail with crispy turmeric and spice coating.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1666190091191-0cd0c5c8c5b5?auto=format&fit=crop&w=500&q=80' },
    { name: 'Pepper 65 Kaadai', description: 'Pepper-spiked quail 65 with bold and spicy flavor.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1708782341231-426344114ace?auto=format&fit=crop&w=500&q=80' },
    { name: 'Pepper Kaadai', description: 'Quail cooked with freshly ground pepper and south Indian spices.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&q=80' },
    { name: 'Grill Kaadai', description: 'Charcoal-grilled quail with smoky tandoori marinade.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1646158537387-4ae8b0f9e0ed?auto=format&fit=crop&w=500&q=80' },
    { name: 'Kaadai Manchurian', description: 'Quail pieces in Indo-Chinese manchurian sauce — a unique fusion.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1696950168808-0ccf6ae6882d?auto=format&fit=crop&w=500&q=80' },
    { name: 'Kaadai Semi Gravy', description: 'Quail in a thick, luscious semi-gravy masala.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1624286487109-0d42dad998bb?auto=format&fit=crop&w=500&q=80' },
    { name: 'Kaadai Chukka', description: 'Dry quail masala with roasted spices and curry leaves.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1605988348610-cc6d828cc57d?auto=format&fit=crop&w=500&q=80' },
    { name: 'Kaadai Chaaps', description: 'Grilled quail chaaps with bold spices and aromatic herbs.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1788843303849-40b7eea25824?auto=format&fit=crop&w=500&q=80' },

    // Additional Starters (1)
    { name: 'Pepper Chicken 65', description: 'Bold pepper-infused chicken 65 with a fiery kick.', category: 'Starters', availability: true, dietaryTag: 'NON_VEG', imageUrl: 'https://images.unsplash.com/photo-1642821372878-9004c24b7897?auto=format&fit=crop&w=500&q=80' },
  ];

  for (const item of menuItems) {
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
  const galleryItems = [
    {
      imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
      category: 'Setups',
      caption: 'Grand Ballroom Wedding Floral Buffet Setup',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
      category: 'Food',
      caption: 'Live Grill Charcoal Seekh Kebabs',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
      category: 'Food',
      caption: 'Decadent Mini Pastries & Chocolate Fountain',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80',
      category: 'Live Stations',
      caption: 'Master Chef Preparing Live Alfredo Pasta',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80',
      category: 'Team',
      caption: 'Executive Chefs Board Finalizing Banquet Plans',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
      category: 'Events',
      caption: 'Happy Guests at a Summer Backyard Corporate Event',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80',
      category: 'Live Stations',
      caption: 'Colorful Live Cotton Candy Station Spinner',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=800&q=80',
      category: 'Live Stations',
      caption: 'Theater Popcorn Counter Machine popping live',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
      category: 'Events',
      caption: 'Corporate Annual Day Grand Dining Setup',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80',
      category: 'Setups',
      caption: 'Elegant Outdoor Garden Catering Arrangement',
    },
  ];

  for (const item of galleryItems) {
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
