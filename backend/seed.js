const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const connectDB = require('./config/db');

const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const importData = async () => {
  try {
    await connectDB();
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@shopnest.com',
      password: hashedPassword,
      role: 'admin',
      isVerified: true
    });

    const sampleUser = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: hashedPassword,
      role: 'user',
      isVerified: true
    });

    const products = [
      // 1. Electronics (10 items)
      {
        name: 'Wireless Noise-Cancelling Headphones',
        description: 'Immersive sound experience with advanced active noise cancellation and 30-hour battery life.',
        price: 299.99,
        category: 'Electronics',
        stock: 15,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.8,
        numReviews: 24
      },
      {
        name: 'Professional DSLR Camera',
        description: 'Capture stunning moments with high-resolution 24.1MP clarity and 4K video recording.',
        price: 1199.99,
        category: 'Electronics',
        stock: 8,
        imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.9,
        numReviews: 50
      },
      {
        name: 'Ultra HD Smartwatch',
        description: 'Track your heart rate, sleep metrics, and workout routines with AMOLED touch display.',
        price: 199.99,
        category: 'Electronics',
        stock: 25,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.6,
        numReviews: 32
      },
      {
        name: 'Mechanical RGB Gaming Keyboard',
        description: 'Tactile mechanical switches with customizable per-key RGB backlighting and wrist rest.',
        price: 129.99,
        category: 'Electronics',
        stock: 20,
        imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.7,
        numReviews: 19
      },
      {
        name: 'Portable Waterproof Bluetooth Speaker',
        description: 'Deep bass sound output with IPX7 waterproof housing for outdoor pool parties.',
        price: 79.99,
        category: 'Electronics',
        stock: 40,
        imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.5,
        numReviews: 42
      },
      {
        name: 'Ergonomic Wireless Gaming Mouse',
        description: 'Precision 26K DPI optical sensor with lightweight honey-comb shell and ultra-fast wireless connectivity.',
        price: 59.99,
        category: 'Electronics',
        stock: 35,
        imageUrl: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.6,
        numReviews: 28
      },
      {
        name: '27-inch 4K Curved Gaming Monitor',
        description: '144Hz refresh rate with 1ms response time and HDR600 for buttery smooth visual immersion.',
        price: 449.99,
        category: 'Electronics',
        stock: 12,
        imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.9,
        numReviews: 15
      },
      {
        name: 'Active Noise Cancelling Earbuds',
        description: 'True wireless stereo earbuds with spatial audio and wireless charging case.',
        price: 149.99,
        category: 'Electronics',
        stock: 30,
        imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.4,
        numReviews: 60
      },
      {
        name: 'Compact Foldable 4K Drone',
        description: 'GPS assisted quadcopter with 3-axis gimbal 4K video camera and 30-min flight time.',
        price: 599.99,
        category: 'Electronics',
        stock: 6,
        imageUrl: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.8,
        numReviews: 11
      },
      {
        name: 'Aluminum Adjustable Laptop Stand',
        description: 'Ergonomic heat-dissipating riser compatible with all MacBooks and PC laptops.',
        price: 39.99,
        category: 'Electronics',
        stock: 50,
        imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.7,
        numReviews: 38
      },

      // 2. Furniture (10 items)
      {
        name: 'Minimalist Modern Chair',
        description: 'A stylish and comfortable addition to any contemporary living room.',
        price: 150.00,
        category: 'Furniture',
        stock: 30,
        imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.2,
        numReviews: 12
      },
      {
        name: 'Executive Ergonomic Desk Chair',
        description: 'Breathable mesh back with adjustable lumbar support and 3D armrests.',
        price: 249.99,
        category: 'Furniture',
        stock: 18,
        imageUrl: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.7,
        numReviews: 45
      },
      {
        name: 'Scandinavian 3-Seater Fabric Sofa',
        description: 'Plush high-density foam cushioning with solid oak wooden legs.',
        price: 699.99,
        category: 'Furniture',
        stock: 10,
        imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.8,
        numReviews: 22
      },
      {
        name: 'Motorized Electric Standing Desk',
        description: 'Dual motor height adjustment from 28 to 48 inches with memory presets.',
        price: 429.99,
        category: 'Furniture',
        stock: 14,
        imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.9,
        numReviews: 36
      },
      {
        name: 'Solid Wood Rustic Coffee Table',
        description: 'Handcrafted reclaimed wood tabletop with heavy-duty metal frame legs.',
        price: 189.99,
        category: 'Furniture',
        stock: 22,
        imageUrl: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.6,
        numReviews: 18
      },
      {
        name: '5-Tier Industrial Bookshelf',
        description: 'Open display storage rack for books, plants, and home decorations.',
        price: 159.99,
        category: 'Furniture',
        stock: 25,
        imageUrl: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.5,
        numReviews: 29
      },
      {
        name: 'Modern Arc LED Floor Lamp',
        description: 'Dimmable standing pole light with heavy marble base and fabric shade.',
        price: 99.99,
        category: 'Furniture',
        stock: 35,
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.4,
        numReviews: 14
      },
      {
        name: 'Minimalist Bedside Nightstand',
        description: 'Compact wooden side table featuring smooth gliding drawer and open shelf.',
        price: 119.99,
        category: 'Furniture',
        stock: 28,
        imageUrl: 'https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.3,
        numReviews: 21
      },
      {
        name: 'Velvet Accent Armchair',
        description: 'Luxurious emerald velvet upholstery with gold-accented metal legs.',
        price: 210.00,
        category: 'Furniture',
        stock: 16,
        imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.7,
        numReviews: 19
      },
      {
        name: 'Dining Table Set with 4 Chairs',
        description: 'Modern dining room set with tempered glass top and ergonomic padded chairs.',
        price: 549.99,
        category: 'Furniture',
        stock: 8,
        imageUrl: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.8,
        numReviews: 13
      },

      // 3. Clothing (10 items)
      {
        name: 'Classic White Sneakers',
        description: 'Versatile and comfortable, a staple for any casual outfit.',
        price: 85.00,
        category: 'Clothing',
        stock: 50,
        imageUrl: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.5,
        numReviews: 89
      },
      {
        name: 'Premium Leather Biker Jacket',
        description: 'Genuine leather motorcycle jacket with asymmetrical zip closure.',
        price: 220.00,
        category: 'Clothing',
        stock: 15,
        imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.9,
        numReviews: 64
      },
      {
        name: 'Slim Fit Dark Wash Denim Jeans',
        description: 'Durable stretch denim engineered for all-day flexible movement.',
        price: 65.00,
        category: 'Clothing',
        stock: 45,
        imageUrl: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.4,
        numReviews: 40
      },
      {
        name: 'Unisex Heavyweight Oversized Hoodie',
        description: 'Cozy fleece-lined pullover hoodie with kangaroo pocket.',
        price: 55.00,
        category: 'Clothing',
        stock: 60,
        imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.8,
        numReviews: 105
      },
      {
        name: 'Breathable Casual Linen Shirt',
        description: 'Lightweight 100% French flax linen shirt ideal for summer days.',
        price: 45.00,
        category: 'Clothing',
        stock: 35,
        imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.3,
        numReviews: 27
      },
      {
        name: 'Thermal Insulated Winter Parka Coat',
        description: 'Windproof and waterproof winter coat with faux-fur trimmed hood.',
        price: 180.00,
        category: 'Clothing',
        stock: 20,
        imageUrl: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.7,
        numReviews: 52
      },
      {
        name: 'Organic Cotton Crewneck T-Shirt',
        description: 'Ultra-soft combed organic cotton basic tee for daily layering.',
        price: 28.00,
        category: 'Clothing',
        stock: 80,
        imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.6,
        numReviews: 73
      },
      {
        name: 'Athletic Slim Jogger Pants',
        description: 'Moisture-wicking stretch fabric with zippered side pockets.',
        price: 42.00,
        category: 'Clothing',
        stock: 50,
        imageUrl: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.5,
        numReviews: 38
      },
      {
        name: 'Double-Breasted Classic Trench Coat',
        description: 'Timeless belted outerwear jacket crafted from water-resistant cotton twill.',
        price: 165.00,
        category: 'Clothing',
        stock: 14,
        imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.8,
        numReviews: 31
      },
      {
        name: 'Cable Knit Wool Sweater',
        description: 'Warm blend of merino wool featuring classic Aran cable knit patterns.',
        price: 75.00,
        category: 'Clothing',
        stock: 25,
        imageUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.6,
        numReviews: 22
      },

      // 4. Home & Kitchen (10 items)
      {
        name: 'Italian Espresso Coffee Machine',
        description: '15-bar professional pump pressure machine with milk frothing wand.',
        price: 299.99,
        category: 'Home & Kitchen',
        stock: 12,
        imageUrl: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.8,
        numReviews: 54
      },
      {
        name: 'Digital Air Fryer XL (5.8 Qt)',
        description: '8 one-touch cooking presets for oil-free crispy frying and roasting.',
        price: 119.99,
        category: 'Home & Kitchen',
        stock: 30,
        imageUrl: '/images/products/air_fryer.jpg',
        ratings: 4.7,
        numReviews: 88
      },
      {
        name: '10-Piece Stainless Steel Cookware Set',
        description: 'Tri-ply clad construction pans suitable for all cooktops including induction.',
        price: 199.99,
        category: 'Home & Kitchen',
        stock: 18,
        imageUrl: '/images/products/cookware_set.jpg',
        ratings: 4.6,
        numReviews: 29
      },
      {
        name: 'High-Speed Professional Countertop Blender',
        description: '1400W motor blender for smoothies, hot soups, and nut butters.',
        price: 139.99,
        category: 'Home & Kitchen',
        stock: 22,
        imageUrl: '/images/products/blender.jpg',
        ratings: 4.5,
        numReviews: 41
      },
      {
        name: '16-Piece Ceramic Matte Dinnerware Set',
        description: 'Modern round dinner plates, salad plates, and bowls service for 4.',
        price: 89.99,
        category: 'Home & Kitchen',
        stock: 25,
        imageUrl: '/images/products/dinnerware_set.jpg',
        ratings: 4.4,
        numReviews: 20
      },
      {
        name: 'Electric Gooseneck Temperature Kettle',
        description: 'Precision pour-over spout with LCD display and 1-hour keep warm function.',
        price: 69.99,
        category: 'Home & Kitchen',
        stock: 35,
        imageUrl: '/images/products/electric_kettle.jpg',
        ratings: 4.9,
        numReviews: 63
      },
      {
        name: 'Non-Stick Granite Frying Pan (11 Inch)',
        description: 'PFOA-free nonstick coating skillet with stay-cool wooden handle.',
        price: 34.99,
        category: 'Home & Kitchen',
        stock: 50,
        imageUrl: '/images/products/frying_pan.jpg',
        ratings: 4.3,
        numReviews: 34
      },
      {
        name: 'German Steel Knife Block Set (15-Piece)',
        description: 'High-carbon stainless steel forged kitchen knives with built-in sharpener.',
        price: 129.99,
        category: 'Home & Kitchen',
        stock: 15,
        imageUrl: '/images/products/knife_block.jpg',
        ratings: 4.8,
        numReviews: 47
      },
      {
        name: 'Cordless Lightweight Stick Vacuum Cleaner',
        description: '250W powerful suction vacuum for hardwood floors and pet hair.',
        price: 179.99,
        category: 'Home & Kitchen',
        stock: 16,
        imageUrl: '/images/products/vacuum_cleaner.jpg',
        ratings: 4.5,
        numReviews: 39
      },
      {
        name: 'Luxury Soy Scented Candle Gift Set',
        description: 'Aromatherapy lavender and vanilla scented candles with 45-hour burn time.',
        price: 29.99,
        category: 'Home & Kitchen',
        stock: 45,
        imageUrl: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.7,
        numReviews: 26
      },

      // 5. Fitness & Outdoors (10 items)
      {
        name: 'Extra Thick Eco-Friendly Yoga Mat',
        description: '6mm non-slip TPE yoga mat with alignment lines and carrying strap.',
        price: 39.99,
        category: 'Fitness & Outdoors',
        stock: 40,
        imageUrl: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.6,
        numReviews: 58
      },
      {
        name: 'Adjustable Dumbbell Set (50 lbs)',
        description: 'Quick-change weight system replacing 5 pairs of traditional dumbbells.',
        price: 149.99,
        category: 'Fitness & Outdoors',
        stock: 20,
        imageUrl: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.8,
        numReviews: 76
      },
      {
        name: 'Lightweight Performance Running Shoes',
        description: 'Breathable mesh sneakers with responsive foam cushioning for road running.',
        price: 110.00,
        category: 'Fitness & Outdoors',
        stock: 35,
        imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.7,
        numReviews: 92
      },
      {
        name: 'Outdoor Hydration Hiking Backpack',
        description: '20L daypack featuring 2L leak-proof water bladder for trail adventures.',
        price: 59.99,
        category: 'Fitness & Outdoors',
        stock: 28,
        imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.5,
        numReviews: 33
      },
      {
        name: 'Advanced Fitness Tracker Watch',
        description: 'Built-in GPS, SpO2 blood oxygen sensor, and 14-day battery life.',
        price: 89.99,
        category: 'Fitness & Outdoors',
        stock: 30,
        imageUrl: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.4,
        numReviews: 44
      },
      {
        name: 'Heavy-Duty Resistance Loop Bands Set',
        description: 'Set of 5 natural latex exercise bands for strength training and rehab.',
        price: 24.99,
        category: 'Fitness & Outdoors',
        stock: 60,
        imageUrl: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.6,
        numReviews: 67
      },
      {
        name: '4-Person Waterproof Camping Tent',
        description: 'Easy setup dome tent with rainfly, mesh windows, and carry bag.',
        price: 159.99,
        category: 'Fitness & Outdoors',
        stock: 12,
        imageUrl: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.7,
        numReviews: 25
      },
      {
        name: 'Waterproof Trail Hiking Boots',
        description: 'Suede leather ankle boots with high-traction rubber outsole.',
        price: 135.00,
        category: 'Fitness & Outdoors',
        stock: 22,
        imageUrl: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.8,
        numReviews: 38
      },
      {
        name: 'High-Density Muscle Foam Roller',
        description: 'Deep tissue massage roller for physical therapy and back pain relief.',
        price: 22.99,
        category: 'Fitness & Outdoors',
        stock: 50,
        imageUrl: 'https://images.unsplash.com/photo-1600881333168-2ef49b341f30?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.5,
        numReviews: 29
      },
      {
        name: 'Speed Cordless Jump Rope with Counter',
        description: 'Digital weighted jump rope with ball bearings for indoor cardio workout.',
        price: 19.99,
        category: 'Fitness & Outdoors',
        stock: 45,
        imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.4,
        numReviews: 18
      },

      // 6. Kids (10 items)
      {
        name: 'Kids Wooden Building Blocks Set',
        description: 'Creative 100-piece wooden construction toy blocks set for motor skills development.',
        price: 34.99,
        category: 'Kids',
        stock: 35,
        imageUrl: '/images/products/kids_blocks.jpg',
        ratings: 4.8,
        numReviews: 42
      },
      {
        name: 'Interactive Educational Kids Tablet',
        description: 'Learning tablet with pre-loaded math, reading & science games with parent control.',
        price: 79.99,
        category: 'Kids',
        stock: 25,
        imageUrl: '/images/products/kids_tablet.jpg',
        ratings: 4.7,
        numReviews: 31
      },
      {
        name: 'Plush Teddy Bear Soft Toy',
        description: 'Ultra-soft premium plush stuffed animal bear for cozy bedtime comfort.',
        price: 24.99,
        category: 'Kids',
        stock: 50,
        imageUrl: '/images/products/teddy_bear.jpg',
        ratings: 4.9,
        numReviews: 68
      },
      {
        name: 'Kids Convertible Balance Bike',
        description: 'Lightweight 2-in-1 toddler training balance bicycle with adjustable seat.',
        price: 69.99,
        category: 'Kids',
        stock: 20,
        imageUrl: '/images/products/balance_bike.jpg',
        ratings: 4.8,
        numReviews: 29
      },
      {
        name: 'Colorful Kids Waterproof Raincoat',
        description: 'Fun hooded rain jacket with reflective safety strips and breathable lining.',
        price: 29.99,
        category: 'Kids',
        stock: 40,
        imageUrl: '/images/products/kids_raincoat.jpg',
        ratings: 4.6,
        numReviews: 18
      },
      {
        name: 'Kids Ergonomic Study Desk & Chair',
        description: 'Height-adjustable tilt desktop study table set with pull-out drawer.',
        price: 139.99,
        category: 'Kids',
        stock: 15,
        imageUrl: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.7,
        numReviews: 22
      },
      {
        name: 'Kids Analog & Digital Sports Watch',
        description: 'Water-resistant shockproof wrist watch for children with backlight timer.',
        price: 22.99,
        category: 'Kids',
        stock: 45,
        imageUrl: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.5,
        numReviews: 36
      },
      {
        name: 'Kids Canvas High-Top Sneakers',
        description: 'Durable non-slip rubber sole lace-up canvas sneakers for daily play.',
        price: 39.99,
        category: 'Kids',
        stock: 30,
        imageUrl: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.6,
        numReviews: 50
      },
      {
        name: 'Art & Craft Painting Kit for Kids',
        description: '60-piece washable acrylic paints, brushes, canvas & easel set for young artists.',
        price: 32.99,
        category: 'Kids',
        stock: 28,
        imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.8,
        numReviews: 41
      },
      {
        name: 'Kids Remote Control Off-Road Car',
        description: '2.4GHz high-speed monster truck stunt RC vehicle with rechargeable batteries.',
        price: 49.99,
        category: 'Kids',
        stock: 25,
        imageUrl: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.7,
        numReviews: 53
      },

      // 7. Accessories (10 items)
      {
        name: 'Polarized UV400 Classic Sunglasses',
        description: 'Timeless unisex aviator sunglasses with anti-glare polarized lenses.',
        price: 45.00,
        category: 'Accessories',
        stock: 50,
        imageUrl: '/images/products/sunglasses.jpg',
        ratings: 4.8,
        numReviews: 64
      },
      {
        name: 'Genuine Grain Leather Slim Wallet',
        description: 'RFID blocking minimalist bifold credit card wallet crafted from full-grain leather.',
        price: 39.99,
        category: 'Accessories',
        stock: 45,
        imageUrl: '/images/products/leather_wallet.jpg',
        ratings: 4.9,
        numReviews: 87
      },
      {
        name: 'Stainless Steel Chronograph Wrist Watch',
        description: 'Luxury analog timepiece with date display and genuine leather wristband.',
        price: 189.99,
        category: 'Accessories',
        stock: 18,
        imageUrl: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.8,
        numReviews: 45
      },
      {
        name: 'Water-Resistant Travel Laptop Backpack',
        description: 'Anti-theft 15.6-inch commuter backpack featuring built-in USB charging port.',
        price: 59.99,
        category: 'Accessories',
        stock: 35,
        imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.7,
        numReviews: 73
      },
      {
        name: 'Classic Italian Leather Waist Belt',
        description: 'Handcrafted genuine leather pin buckle dress belt for formal and casual wear.',
        price: 29.99,
        category: 'Accessories',
        stock: 60,
        imageUrl: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.5,
        numReviews: 38
      },
      {
        name: 'Sterling Silver Minimalist Pendant Necklace',
        description: '18k white gold plated delicate chain necklace with solitaire crystal pendant.',
        price: 49.99,
        category: 'Accessories',
        stock: 40,
        imageUrl: '/images/products/silver_necklace.jpg',
        ratings: 4.9,
        numReviews: 92
      },
      {
        name: 'Knit Wool Winter Beanie & Scarf Set',
        description: 'Thermal fleece-lined warm knit beanie hat and matching infinity neck warmer.',
        price: 34.99,
        category: 'Accessories',
        stock: 30,
        imageUrl: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.6,
        numReviews: 27
      },
      {
        name: 'Adjustable Cotton Baseball Cap',
        description: 'Breathable 6-panel athletic snapback sun hat with embroidered logo.',
        price: 24.99,
        category: 'Accessories',
        stock: 55,
        imageUrl: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.5,
        numReviews: 41
      },
      {
        name: 'Noise-Isolating Earphones Case Bag',
        description: 'Compact protective hardshell storage organizer pouch for earbuds and cables.',
        price: 14.99,
        category: 'Accessories',
        stock: 70,
        imageUrl: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.4,
        numReviews: 29
      },
      {
        name: 'Designer Crossbody Shoulder Bag',
        description: 'Premium vegan leather travel messenger handbag with adjustable strap.',
        price: 65.00,
        category: 'Accessories',
        stock: 25,
        imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=1080',
        ratings: 4.8,
        numReviews: 56
      }
    ];

    const createdProducts = await Product.insertMany(products);

    const sampleOrders = [
      {
        userId: sampleUser._id,
        items: [
          { productId: createdProducts[0]._id, qty: 1, price: createdProducts[0].price },
          { productId: createdProducts[10]._id, qty: 2, price: createdProducts[10].price }
        ],
        totalAmount: createdProducts[0].price + (createdProducts[10].price * 2),
        address: {
          fullName: 'John Doe',
          street: '124 Main Street',
          city: 'New York',
          postalCode: '10001',
          country: 'USA'
        },
        paymentId: 'pay_demo_12345',
        status: 'Delivered'
      },
      {
        userId: sampleUser._id,
        items: [
          { productId: createdProducts[20]._id, qty: 1, price: createdProducts[20].price }
        ],
        totalAmount: createdProducts[20].price,
        address: {
          fullName: 'John Doe',
          street: '124 Main Street',
          city: 'New York',
          postalCode: '10001',
          country: 'USA'
        },
        paymentId: 'pay_demo_67890',
        status: 'Pending'
      }
    ];

    await Order.insertMany(sampleOrders);
    
    console.log('✅ Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error with data import: ${error.message}`);
    process.exit(1);
  }
};

importData();

