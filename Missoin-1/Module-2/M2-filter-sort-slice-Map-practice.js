//? Input
const rowApiData = [
  {
    id: "p-001",
    ProductName: "The Pragmatic Programmer",
    category: "Books",
    price: 39.99,
    rating: 4.8,
    stock: 120
  },
  {
    id: "p-002",
    ProductName: "Wireless Bluetooth Headphones",
    category: "Electronics",
    price: 89.99,
    rating: 4.5,
    stock: 75
  },
  {
    id: "p-003",
    ProductName: "Ergonomic Office Chair",
    category: "Furniture",
    price: 149.99,
    rating: 4.3,
    stock: 30
  },
  {
    id: "p-004",
    ProductName: "Ceramic Coffee Mug Set",
    category: "Home & Kitchen",
    price: 24.99,
    rating: 4.6,
    stock: 200
  },
  {
    id: "p-005",
    ProductName: "Smart Fitness Watch",
    category: "Electronics",
    price: 129.99,
    rating: 4.4,
    stock: 50
  },
  {
    id: "p-006",
    ProductName: "Cotton T-Shirt (Pack of 3)",
    category: "Clothing",
    price: 29.99,
    rating: 4.2,
    stock: 180
  },
  {
    id: "p-007",
    ProductName: "Nonstick Frying Pan",
    category: "Home & Kitchen",
    price: 34.99,
    rating: 4.7,
    stock: 95
  },
  {
    id: "p-008",
    ProductName: "Mechanical Gaming Keyboard",
    category: "Electronics",
    price: 79.99,
    rating: 4.5,
    stock: 65
  },
  {
    id: "p-009",
    ProductName: "Noise Cancelling Earbuds",
    category: "Electronics",
    price: 59.99,
    rating: 4.3,
    stock: 110
  },
  {
    id: "p-010",
    ProductName: "Waterproof Hiking Backpack",
    category: "Sports & Outdoors",
    price: 69.99,
    rating: 4.6,
    stock: 45
  },
  {
    id: "p-011",
    ProductName: "Stainless Steel Water Bottle",
    category: "Home & Kitchen",
    price: 19.99,
    rating: 4.8,
    stock: 250
  },
  {
    id: "p-012",
    ProductName: "LED Desk Lamp",
    category: "Home & Office",
    price: 39.49,
    rating: 4.4,
    stock: 85
  },
  {
    id: "p-013",
    ProductName: "Yoga Mat with Carrying Strap",
    category: "Sports & Outdoors",
    price: 24.49,
    rating: 4.5,
    stock: 140
  },
  {
    id: "p-014",
    ProductName: "Portable Power Bank 10000mAh",
    category: "Electronics",
    price: 44.99,
    rating: 4.3,
    stock: 90
  },
  {
    id: "p-015",
    ProductName: "Minimalist Analog Wristwatch",
    category: "Accessories",
    price: 79.99,
    rating: 4.6,
    stock: 60
  }
];

//? output =>{{name:"phone"},{name:"computer"}}

//TODO Filter => Electronics
//TODO Sort by => Rating
//TODO Slice => first 3 (top 3)
//TODO Map => transform object shape (name: "Name")

const topElectronicProducts = rowApiData.filter( 
    (item) => item.category === "Electronics"
 )
 .slice(0,3)
 .sort(
    (a,b)=> b.rating - a.rating
 )
 .map(
    (item)=> 
       ({name: item.ProductName})
    
 )

 console.log(topElectronicProducts);