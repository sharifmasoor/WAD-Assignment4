// The menu data (moved here from menu.js). Used ONLY by scripts/seed.js
// to fill the MongoDB "products" collection. `image` is just the file name;
// the browser adds the folder path.
module.exports = [
    { id: 1,  name: 'Durum Kebab',       category: 'kebab',   price: 350,  image: 'durum-kebab.png',     badge: 'Popular',     description: 'Grilled doner meat, salad and garlic sauce in a warm rolled wrap.' },
    { id: 2,  name: 'Doner Pita',        category: 'kebab',   price: 1000, image: 'doner-pita.png',      badge: '',            description: 'Doner meat, fresh lettuce, tomato and yogurt sauce in pita bread.' },
    { id: 3,  name: 'Chicken Durum',     category: 'kebab',   price: 800,  image: 'chicken-durum.png',   badge: '',            description: 'Tender chicken doner with salad and your choice of sauce.' },
    { id: 4,  name: 'Pizza Turca',       category: 'pizza',   price: 2000, image: 'pizza-turca.png',     badge: "Chef's pick", description: 'Turkish-style pizza topped with doner meat, cheese and peppers.' },
    { id: 5,  name: 'Pizza Pepperoni',   category: 'pizza',   price: 2500, image: 'pizza-pepperoni.png', badge: '',            description: 'Classic tomato and mozzarella pizza with pepperoni.' },
    { id: 6,  name: 'Burger',            category: 'burgers', price: 1200, image: 'burger.png',          badge: '',            description: 'Juicy beef patty, cheese, lettuce and tomato in a toasted bun.' },
    { id: 7,  name: 'Chicken Burger',    category: 'burgers', price: 450,  image: 'chicken-burger.png',  badge: '',            description: 'Crispy chicken fillet with lettuce and creamy sauce.' },
    { id: 8,  name: 'Chicken Nuggets',   category: 'chicken', price: 500,  image: 'chicken-nuggets.png', badge: '',            description: 'Golden crispy nuggets, 9 pieces, with dipping sauce.' },
    { id: 9,  name: 'Chicken Plate',     category: 'plates',  price: 900,  image: 'chicken-plate.png',   badge: 'Popular',     description: 'Grilled chicken with fries and salad.' },
    { id: 10, name: 'Mixed Kebab Plate', category: 'plates',  price: 1300, image: 'mixed-kebab.png',     badge: '',            description: 'Doner meat, fries, salad and bread.' },
    { id: 11, name: 'Durum Menu',        category: 'deals',   price: 700,  image: 'durum-menu.png',      badge: 'Deal',        description: 'Durum kebab + fries + a drink.' },
    { id: 12, name: 'Family Deal',       category: 'deals',   price: 3975, image: 'family-deal.png',     badge: 'Deal',        description: '5 SMASH + 5 DRINKS + 2 FRIES.' }
];
