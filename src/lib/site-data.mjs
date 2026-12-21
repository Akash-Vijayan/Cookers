// DD Cookers site content — single source of truth, used by the public
// pages (menu, packages, booking, gallery) and by prisma/seed.mjs when
// setting up the optional admin database. No database is required to run
// the website: every page imports its content from this file at build time.
//
// Keep this file plain ESM (.mjs) so both Next.js and Node (seed script)
// can import it. Type declarations live in site-data.d.mts.

export const MENU_ITEMS = [
  {
    "id": "idly",
    "name": "Idly",
    "description": "Soft, fluffy steamed rice cakes — a classic South Indian breakfast staple.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1788621879512-0aefb7a774ff?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "dosai",
    "name": "Dosai",
    "description": "Crispy golden rice and lentil crepe served with sambar and chutney.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1694849789325-914b71ab4075?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "poori",
    "name": "Poori",
    "description": "Puffed whole wheat deep-fried bread served with potato masala.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1789990642580-58a36f812d11?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "pongal",
    "name": "Pongal",
    "description": "Creamy rice and lentils tempered with pepper, cumin, ginger, and cashews.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1562525922-cde78e2119f9?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "masala-dosai",
    "name": "Masala Dosai",
    "description": "Crisp rice crepe stuffed with spiced potato filling and red garlic chutney.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1743517894265-c86ab035adef?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "appam",
    "name": "Appam",
    "description": "Lacy fermented rice crepe with soft center, served with coconut milk.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1789993494863-437bee68f8e6?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "onion-dosai",
    "name": "Onion Dosai",
    "description": "Crispy crepe loaded with caramelized onions, green chillies, and coriander.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1743615467363-250466982515?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "podi-dosai",
    "name": "Podi Dosai",
    "description": "Crispy rice crepe coated with house-ground spiced lentil powder and ghee.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1791209135209-5fe1e8295b47?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "sambar",
    "name": "Sambar",
    "description": "Slow-simmered vegetable stew with drumsticks, tamarind, and hand-pounded spices.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1670432320633-08b1959aa883?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "coconut-chutney",
    "name": "Coconut Chutney",
    "description": "Freshly grated coconut ground with green chillies and tempered with mustard seeds.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1727404769553-f0ea7024de9e?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "spicy-chutney",
    "name": "Spicy Chutney",
    "description": "Tangy and spicy tomato-onion chutney roasted with red chillies and south Indian spices.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1623648920623-8f0b73b8818b?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "vada",
    "name": "Vada",
    "description": "Crispy golden deep-fried lentil doughnuts seasoned with pepper, ginger, and curry leaves.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1756757077703-26dc3ba7e853?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "tea-coffee",
    "name": "Tea Coffee",
    "description": "Freshly brewed filter coffee and aromatic tea — traditional Tamil Nadu style.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1668236482744-b48b28650f12?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "kesari",
    "name": "Kesari",
    "description": "Warm, fragrant semolina sweet cooked with ghee, saffron, cashews, and raisins.",
    "category": "Breakfast",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1794125342522-c49409ed54c9?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "mutton-biryani",
    "name": "Mutton Biryani",
    "description": "Tender mutton pieces layered with aromatic basmati rice, slow-cooked dum style.",
    "category": "Biryani",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "chicken-biryani",
    "name": "Chicken Biryani",
    "description": "Juicy chicken marinated in exotic spices, layered with fragrant basmati rice.",
    "category": "Biryani",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1782541370275-6761522e39d1?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "seela-fish-biryani",
    "name": "Seela Fish Biryani",
    "description": "Fresh Seela fish fillets cooked with spices and long-grain basmati rice.",
    "category": "Biryani",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1764315652645-81e5c2bdafb9?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "prawn-biryani",
    "name": "Prawn Biryani",
    "description": "Succulent prawns cooked with south Indian spices and aromatic rice.",
    "category": "Biryani",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1551326844-4df70f78d0e9?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "hyderabadi-biryani",
    "name": "Hyderabadi Biryani",
    "description": "Classic Hyderabadi dum biryani with saffron-infused rice and slow-cooked meat.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "aatukaal-biryani-seeraga-samba",
    "name": "Aatukaal Biryani (Seeraga Samba)",
    "description": "Kanyakumari-style goat leg biryani with aromatic seeraga samba rice.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "nattu-kozhi-biryani",
    "name": "Nattu Kozhi Biryani",
    "description": "Country chicken biryani with traditional spices and hand-pounded masala.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "turkey-biryani",
    "name": "Turkey Biryani",
    "description": "Tender turkey meat slow-cooked with fragrant basmati rice and exotic spices.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1710091691777-3115088962c4?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "kaadai-biryani",
    "name": "Kaadai Biryani",
    "description": "Quail biryani — a rare delicacy with tender quail and aromatic rice.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1716550781939-beb7d7247aae?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "egg-biryani",
    "name": "Egg Biryani",
    "description": "Boiled eggs cooked with spiced rice and aromatic herbs.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1644677859249-e0c8f5b4a74b?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "idiyappam-biryani",
    "name": "Idiyappam Biryani",
    "description": "String hoppers infused with biryani spices — a unique Kanyakumari specialty.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1633945274309-2c16c9682a8c?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "semiya-biryani",
    "name": "Semiya Biryani",
    "description": "Vermicelli biryani — delicate sevai cooked with spices and ghee.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1691171047462-66025ecd5efc?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "mushroom-biryani",
    "name": "Mushroom Biryani",
    "description": "Fresh mushrooms cooked with aromatic rice and whole spices.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "paneer-biryani",
    "name": "Paneer Biryani",
    "description": "Cottage cheese cubes layered with saffron rice and mild spices.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "veg-biryani-gopi-65-gravy",
    "name": "Veg Biryani (Gopi 65, Gravy)",
    "description": "Vegetable biryani topped with crispy Gopi 65 and rich gravy.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1788538397153-2d657cd6ca00?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "plain-biryani",
    "name": "Plain Biryani",
    "description": "Aromatic basmati rice cooked with whole garam masala — simple and flavorful.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1684409642850-b48e5ab8e67c?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "kushka-biryani",
    "name": "Kushka Biryani",
    "description": "Spiced plain biryani rice — the perfect accompaniment to any gravy.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1752673508949-f4aeeaef75f0?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "thakkali-biryani",
    "name": "Thakkali Biryani",
    "description": "Tangy tomato-based biryani with south Indian spice blend.",
    "category": "Special Biryani",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1681546898018-961e2a05c6fa?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "mutton-ghee-rice",
    "name": "Mutton Ghee Rice",
    "description": "Fragrant basmati rice cooked with tender mutton pieces and pure ghee.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1779469716753-ddb6937c63a0?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "chicken-ghee-rice",
    "name": "Chicken Ghee Rice",
    "description": "Aromatic rice cooked with succulent chicken pieces and ghee.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1733414717515-d997dafb7341?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "normal-rice-mutton",
    "name": "Normal Rice (Mutton)",
    "description": "Steamed rice served with mutton curry — simple comfort food.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1668236499396-a62d2d1cb0cf?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "normal-rice-chicken",
    "name": "Normal Rice (Chicken)",
    "description": "Steamed rice served with chicken curry — a wholesome meal.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1708782344490-9026aaa5eec7?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "marunthu-soru",
    "name": "Marunthu Soru",
    "description": "Medicinal rice cooked with herbs and traditional spices — a Kanyakumari specialty.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1562599746-de35a173487a?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "curd-rice",
    "name": "Curd Rice",
    "description": "Creamy yogurt rice tempered with mustard, curry leaves, and green chillies.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1633383718081-22ac93e3db65?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "lemon-rice",
    "name": "Lemon Rice",
    "description": "Tangy rice tempered with peanuts, mustard seeds, turmeric, and fresh lemon.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1733414717545-1d7031befbcf?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "tamarind-rice",
    "name": "Tamarind Rice",
    "description": "Tangy puliyodharai rice with tamarind paste, peanuts, and south Indian spices.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1666190092689-e3968aa0c32c?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "coconut-rice",
    "name": "Coconut Rice",
    "description": "Mild and fragrant rice mixed with freshly grated coconut and tempering.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1789991184293-224a84e41900?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "candy-rice",
    "name": "Candy Rice",
    "description": "Sweet jaggery-infused rice with cardamom, cashews, and ghee.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1665556899022-9761f95769e5?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "tomato-rice",
    "name": "Tomato Rice",
    "description": "Tangy rice cooked with ripe tomatoes, onions, and aromatic spices.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1664288377740-1bec924cd622?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "sambar-rice",
    "name": "Sambar Rice",
    "description": "Rice mixed with hot sambar, ghee, and a medley of vegetables.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1794125283094-ae6a445866a6?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "curry-leaves-rice",
    "name": "Curry Leaves Rice",
    "description": "Aromatic rice infused with fresh curry leaves and south Indian tempering.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1680461659647-8c0501b1f7c6?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "coriander-rice",
    "name": "Coriander Rice",
    "description": "Fresh coriander-infused rice with mild spices and lemon juice.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1767324672758-d3958e80f6ea?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "veg-rice",
    "name": "Veg Rice",
    "description": "Mixed vegetable rice cooked with seasonal vegetables and mild spices.",
    "category": "Rice Varieties",
    "availability": true,
    "dietaryTag": "VEG",
    "imageUrl": "https://images.unsplash.com/photo-1654333433211-608057c71603?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "mutton-chaaps",
    "name": "Mutton Chaaps",
    "description": "Tender mutton ribs marinated in spices and grilled to smoky perfection.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "mutton-chukka",
    "name": "Mutton Chukka",
    "description": "Spicy and dry mutton fry with roasted coconut and curry leaves.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1566635502495-665438372fdd?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "mutton-vettai-kari",
    "name": "Mutton Vettai Kari",
    "description": "Country-style mutton curry slow-cooked in iron wok with rustic spices.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1676436294062-011a8aae2120?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "mutton-boneless-gravy",
    "name": "Mutton Boneless Gravy",
    "description": "Succulent boneless mutton pieces in a rich, aromatic gravy.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1631292784640-2b24be784d5d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "mutton-fry",
    "name": "Mutton Fry",
    "description": "Crispy-fried mutton pieces tossed with onions and spicy masala.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1633945488458-f8cc1f3a0144?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "mutton-keema",
    "name": "Mutton Keema",
    "description": "Minced mutton cooked with onions, tomatoes, and aromatic spices.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1659716306796-03ba1370da45?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "chicken-65",
    "name": "Chicken 65",
    "description": "The iconic spicy deep-fried chicken with red chilli marinade.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1641873933980-fcff60026f50?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "chicken-boneless",
    "name": "Chicken Boneless",
    "description": "Tender boneless chicken pieces marinated and fried to golden perfection.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1566918214014-a3b3e0132267?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "chettinad-chicken",
    "name": "Chettinad Chicken",
    "description": "Fiery Chettinad-style chicken with freshly ground spice paste.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1750190624513-020c9df74b13?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "dragon-chicken",
    "name": "Dragon Chicken",
    "description": "Crispy chicken tossed in a sweet and spicy dragon sauce.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1792926941058-48caba8350ed?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "chicken-pakoda",
    "name": "Chicken Pakoda",
    "description": "Crispy gram flour-battered chicken fritters with spicy masala.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1765360024320-b2ab819c6f75?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "garlic-chicken",
    "name": "Garlic Chicken",
    "description": "Chicken pieces infused with roasted garlic and bold spices.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1707056503922-91c9ebaf0774?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "golden-chicken",
    "name": "Golden Chicken",
    "description": "Golden-fried crispy chicken with a crunchy outer layer.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1567529854970-ce2c4207e242?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "pepper-chicken-65",
    "name": "Pepper Chicken 65",
    "description": "Spicy pepper-infused Chicken 65 with a bold black pepper kick.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1642821372878-9004c24b7897?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "grill-chicken",
    "name": "Grill Chicken",
    "description": "Charcoal-grilled whole chicken pieces with smoky tandoori marinade.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1652545296821-09a023a9fd08?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "chicken-manchurian",
    "name": "Chicken Manchurian",
    "description": "Indo-Chinese style chicken balls in a tangy manchurian sauce.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1623689048105-a17b1e1936b8?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "chicken-tikka",
    "name": "Chicken Tikka",
    "description": "Succulent chicken chunks marinated in yogurt and spices, grilled in clay oven.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1793093399980-78c115de8377?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "chicken-lollipop",
    "name": "Chicken Lollipop",
    "description": "Crispy drumette chicken wings tossed in spicy Schezwan sauce.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1766589220977-143f5cba3f22?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "chicken-semi-gravy",
    "name": "Chicken Semi Gravy",
    "description": "Tender chicken pieces in a thick, luscious masala gravy.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1694579740719-0e601c5d2437?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "chicken-chukka",
    "name": "Chicken Chukka",
    "description": "Dry, spicy chicken masala with roasted onions and curry leaves.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1750190624838-0ef2c58a67f0?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "chicken-chaaps-coconut-mixing",
    "name": "Chicken Chaaps (Coconut Mixing)",
    "description": "Chicken chaaps tossed with freshly grated coconut and mild spices.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1788843304145-bec146aa83c5?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "nattu-kozhi-65",
    "name": "Nattu Kozhi 65",
    "description": "Country chicken deep-fried with traditional red chilli marinade.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1750190625049-b9f5c019f01f?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "nattu-kozhi-dry-masala",
    "name": "Nattu Kozhi Dry Masala",
    "description": "Country chicken cooked dry with hand-pounded masala paste.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1736239092878-95523f1b1d25?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "nattu-kozhi-golden-fry",
    "name": "Nattu Kozhi Golden Fry",
    "description": "Golden-fried country chicken with crispy turmeric coating.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1603122876935-13e7f40c3984?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "nattu-kozhi-pepper-65",
    "name": "Nattu Kozhi Pepper 65",
    "description": "Pepper-spiked country chicken 65 with bold black pepper flavor.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1766567461692-32c352d198d4?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "nattu-kozhi-green",
    "name": "Nattu Kozhi Green",
    "description": "Country chicken with green chilli and coriander-based green masala.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1750190624738-388a95f67131?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "nattu-kozhi-manchurian",
    "name": "Nattu Kozhi Manchurian",
    "description": "Country chicken in Indo-Chinese manchurian sauce — a fusion delicacy.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1696265498747-efc4c0dd7b98?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "nattu-kozhi-tikka",
    "name": "Nattu Kozhi Tikka",
    "description": "Country chicken tikka marinated in spices and grilled on charcoal.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "nattu-kozhi-semi-gravy",
    "name": "Nattu Kozhi Semi Gravy",
    "description": "Country chicken in a thick, rich semi-gravy masala.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1767974877206-a594e0b1008e?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "nattu-kozhi-chukka",
    "name": "Nattu Kozhi Chukka",
    "description": "Dry country chicken masala with roasted coconut and curry leaves.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1757445060056-6d6aeec73de4?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "nattu-kozhi-grill-full",
    "name": "Nattu Kozhi Grill Full",
    "description": "Whole country chicken grilled with tandoori marinade over charcoal.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "nattu-kozhi-chaaps",
    "name": "Nattu Kozhi Chaaps",
    "description": "Country chicken chaaps grilled with bold spices and aromatic herbs.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1642821368752-9535863c714e?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "pepper-chicken",
    "name": "Pepper Chicken",
    "description": "Succulent chicken pieces tossed with freshly cracked black pepper.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1775039984426-544b16dc2993?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "golden-kaadai",
    "name": "Golden Kaadai",
    "description": "Golden-fried quail with crispy turmeric and spice coating.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1666190091191-0cd0c5c8c5b5?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "pepper-65-kaadai",
    "name": "Pepper 65 Kaadai",
    "description": "Pepper-spiked quail 65 with bold and spicy flavor.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1708782341231-426344114ace?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "pepper-kaadai",
    "name": "Pepper Kaadai",
    "description": "Quail cooked with freshly ground pepper and south Indian spices.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "grill-kaadai",
    "name": "Grill Kaadai",
    "description": "Charcoal-grilled quail with smoky tandoori marinade.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1646158537387-4ae8b0f9e0ed?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "kaadai-manchurian",
    "name": "Kaadai Manchurian",
    "description": "Quail pieces in Indo-Chinese manchurian sauce — a unique fusion.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1696950168808-0ccf6ae6882d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "kaadai-semi-gravy",
    "name": "Kaadai Semi Gravy",
    "description": "Quail in a thick, luscious semi-gravy masala.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1624286487109-0d42dad998bb?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "kaadai-chukka",
    "name": "Kaadai Chukka",
    "description": "Dry quail masala with roasted spices and curry leaves.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1605988348610-cc6d828cc57d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "kaadai-chaaps",
    "name": "Kaadai Chaaps",
    "description": "Grilled quail chaaps with bold spices and aromatic herbs.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1788843303849-40b7eea25824?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "pepper-chicken-65-2",
    "name": "Pepper Chicken 65",
    "description": "Bold pepper-infused chicken 65 with a fiery kick.",
    "category": "Starters",
    "availability": true,
    "dietaryTag": "NON_VEG",
    "imageUrl": "https://images.unsplash.com/photo-1642821372878-9004c24b7897?auto=format&fit=crop&w=500&q=80"
  }
];

export const PACKAGES = [
  {
    "id": "silver",
    "name": "Silver Package",
    "description": "Ideal for intimate gatherings, small birthdays, or cozy family get-togethers.",
    "price": 499,
    "guestCapacity": 50,
    "menuHighlights": "2 Starters, 3 Main Courses, 1 Dessert, 1 Beverage",
    "servicesIncluded": "Buffet Table Setup, Basic Ceramic Crockery, 2 Servers, Trash Management",
    "isFeatured": false
  },
  {
    "id": "gold",
    "name": "Gold Package",
    "description": "Our most popular choice. Great for corporate events, grand birthdays, and mid-sized weddings.",
    "price": 999,
    "guestCapacity": 150,
    "menuHighlights": "4 Starters, 5 Main Courses, 2 Desserts, 2 Beverages, 1 Live Counter",
    "servicesIncluded": "Premium Buffet Decoration, Fine Ceramic Crockery, 4 Servers, Live Station Chef, Waste Disposal",
    "isFeatured": true
  },
  {
    "id": "platinum",
    "name": "Platinum Package",
    "description": "A grand, rich menu made for large weddings, big company events, and grand celebrations.",
    "price": 1799,
    "guestCapacity": 300,
    "menuHighlights": "6 Starters, 7 Main Courses, 3 Desserts, 3 Beverages, 2 Live Counters, Custom Salad Bar",
    "servicesIncluded": "Luxury Floral Buffet Setup, Fine-Bone China & Premium Cutlery, 8 Servers, Event Supervisor, Live Chefs",
    "isFeatured": false
  }
];

export const SERVICES = [
  {
    "id": "wedding-catering",
    "name": "Wedding Catering",
    "description": "Beautiful multi-course feasts, decorated buffet tables, and top service for your special day.",
    "basePrice": 50000,
    "imageUrl": "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80",
    "category": "Catering"
  },
  {
    "id": "corporate-catering",
    "name": "Corporate Catering",
    "description": "Professional catering for board meetings, annual events, and office parties with punctual delivery.",
    "basePrice": 30000,
    "imageUrl": "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    "category": "Catering"
  },
  {
    "id": "birthday-catering",
    "name": "Birthday Catering",
    "description": "Fun, tasty, and customized menus to make birthday celebrations special for kids and adults alike.",
    "basePrice": 15000,
    "imageUrl": "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
    "category": "Catering"
  },
  {
    "id": "live-cooking-station",
    "name": "Live Cooking Station",
    "description": "Watch our master chefs toss pasta, bake pizzas, or sizzle stir-fry live right before your guests.",
    "basePrice": 20000,
    "imageUrl": "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80",
    "category": "Live Station"
  },
  {
    "id": "popcorn-station",
    "name": "Popcorn Station",
    "description": "Fresh, warm popcorn popped live in theater-style machines. Perfect for movie nights and kids parties.",
    "basePrice": 5000,
    "imageUrl": "https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=800&q=80",
    "category": "Counter"
  },
  {
    "id": "cotton-candy-station",
    "name": "Cotton Candy Station",
    "description": "Sweet, fluffy spun cotton candy in multiple colors and flavors, served live on sticks.",
    "basePrice": 5000,
    "imageUrl": "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80",
    "category": "Counter"
  },
  {
    "id": "bbq-counter",
    "name": "BBQ Counter",
    "description": "Charcoal grilled kebabs, tikkas, and smoked veggies prepared live with signature marinades.",
    "basePrice": 25000,
    "imageUrl": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
    "category": "Live Station"
  },
  {
    "id": "juice-counter",
    "name": "Juice Counter",
    "description": "Freshly squeezed seasonal fruits, mocktails, and refreshing summer coolers served chilled.",
    "basePrice": 10000,
    "imageUrl": "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=800&q=80",
    "category": "Counter"
  },
  {
    "id": "dessert-counter",
    "name": "Dessert Counter",
    "description": "A decadent collection of pastries, traditional sweets, chocolate fountains, and ice creams.",
    "basePrice": 18000,
    "imageUrl": "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
    "category": "Counter"
  },
  {
    "id": "custom-event-catering",
    "name": "Custom Event Catering",
    "description": "Custom event planning where we design special recipes, themes, and layouts just for you.",
    "basePrice": 25000,
    "imageUrl": "https://images.unsplash.com/photo-1532635241-17e820aac597?auto=format&fit=crop&w=800&q=80",
    "category": "Catering"
  }
];

export const GALLERY_STOCK = [
  {
    "id": "stock-1",
    "imageUrl": "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80",
    "category": "Setups",
    "caption": "Grand Ballroom Wedding Floral Buffet Setup"
  },
  {
    "id": "stock-2",
    "imageUrl": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
    "category": "Food",
    "caption": "Live Grill Charcoal Seekh Kebabs"
  },
  {
    "id": "stock-3",
    "imageUrl": "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
    "category": "Food",
    "caption": "Decadent Mini Pastries & Chocolate Fountain"
  },
  {
    "id": "stock-4",
    "imageUrl": "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80",
    "category": "Live Stations",
    "caption": "Master Chef Preparing Live Alfredo Pasta"
  },
  {
    "id": "stock-5",
    "imageUrl": "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80",
    "category": "Team",
    "caption": "Executive Chefs Board Finalizing Banquet Plans"
  },
  {
    "id": "stock-6",
    "imageUrl": "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
    "category": "Events",
    "caption": "Happy Guests at a Summer Backyard Corporate Event"
  },
  {
    "id": "stock-7",
    "imageUrl": "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80",
    "category": "Live Stations",
    "caption": "Colorful Live Cotton Candy Station Spinner"
  },
  {
    "id": "stock-8",
    "imageUrl": "https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=800&q=80",
    "category": "Live Stations",
    "caption": "Theater Popcorn Counter Machine popping live"
  },
  {
    "id": "stock-9",
    "imageUrl": "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    "category": "Events",
    "caption": "Corporate Annual Day Grand Dining Setup"
  },
  {
    "id": "stock-10",
    "imageUrl": "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80",
    "category": "Setups",
    "caption": "Elegant Outdoor Garden Catering Arrangement"
  }
];
