const animalsForSale = [
  // Domestic & Farm
  { name: "Golden Retriever Puppy", category: "Domestic", price: 800,img: "img/goldendoggy.jpeg"},
  { name: "Calico Kitten", category: "Domestic", price: 150, img: "img/cutekitty.jpg" },
  { name: "Miniature Pygmy Goat", category: "Farm", price: 250, img: "img/shop2.jpg" },
  { name: "Holland Lop Rabbit", category: "Domestic", price: 75, img: "img/shop2.jpg" },
  { name: "Alpaca (Fluffy)", category: "Farm", price: 1200, img: "img/shop2.jpg" },

  // Exotic & Reptiles
  { name: "Axolotl (Leucistic Pink)", category: "Exotic", price: 60, img: "img/shop2.jpg" },
  { name: "Bearded Dragon", category: "Exotic", price: 120, img: "img/shop2.jpg" },
  { name: "Panther Chameleon", category: "Exotic", price: 350, img: "img/shop2.jpg" },
  { name: "Capybara", category: "Exotic", price: 2500, stock: 1, img: "img/shop2.jpg" },
  { name: "Sugar Glider Pair", category: "Exotic", price: 400, img: "img/shop2.jpg" },

  // Birds & Aquatic
  { name: "Scarlet Macaw", category: "Birds", price: 1800, img: "img/shop2.jpg" },
  { name: "Barn Owl", category: "Birds", price: 900, img: "img/shop2.jpg" },
  { name: "Emperor Penguin Chick", category: "Aquatic", price: 5000, img: "img/shop2.jpg" },
  { name: "Clownfish", category: "Aquatic", price: 25, img: "img/shop2.jpg" },
  { name: "Giant Pacific Octopus", category: "Aquatic", price: 1500, img: "img/shop2.jpg" },

  // Mythical & Rare
  { name: "Red Panda", category: "Rare", price: 4500, img: "img/shop2.jpg" },
  { name: "Baby Grumpy Wombat", category: "Rare", price: 650, img: "img/shop2.jpg" },
  { name: "Miniature Unicorn", category: "Mythical", price: 9999, img: "img/shop2.jpg" },
  { name: "Baby Phoenix", category: "Mythical", price: 7500, img: "img/shop2.jpg" },
  { name: "Pygmy Gryphon", category: "Mythical", price: 8800, img: "img/shop2.jpg" },
];

let cart = {};

function removeFromCart(itemKey) {
  if (cart[itemKey]) {
    delete cart[itemKey];
    console.log("Removed " + itemKey);
  }
}

function totalOfCart() {
  let price = 0;
    Object.values(cart).forEach((animal) => {
    price += animal.price * animal.quantity;
  });
  return price;
}

function filterCategory(category) {
  let filteredList = [];
  for (let animal of animalsForSale) {
    if (animal.category === category) {
      filteredList.push(animal);
    }
  }
  return filteredList;
}

function addToCart(animalName) {
  const x = item.name;
  if (cart[x]) {
    cart[x].quantity += 1;
    console.log("Increased quantity for " + x);
  } else {

    cart[x] = { ...item, quantity: 1 };
    console.log("Added " + x + " to cart");
  }
}

function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="box">
       <img src="${item.img}" alt="Pet picture" class="box-img">
        <h2 class="title">${item.name}</h2>
        <p class="desc">Category: ${item.category}</p>
        <p class="price">$${item.price}</p>
        
        <button onclick="console.log('Clicked ${item.name}')">Add to Cart</button>
      </div>`
  );
}



animalsForSale.forEach(animal => inject(animal));

function getRGB() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  const box = document.querySelector(".box"); 
  if (box) {
    box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
  }
}