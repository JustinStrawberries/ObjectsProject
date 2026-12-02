const animalsForSale = [
  // Domestic & Farm
  { name: "Golden Retriever Puppy", category: "Domestic", price: 800, img: "img/goldendoggy.jpeg" },
  { name: "Calico Kitten", category: "Domestic", price: 150, img: "img/cutekitty.jpg" },
  { name: "Miniature Pygmy Goat", category: "Farm", price: 250, img: "img/minigoat.jpg" },
  { name: "Holland Lop Rabbit", category: "Domestic", price: 75, img: "img/bunny.jpg" },
  { name: "Alpaca (Fluffy)", category: "Farm", price: 1200, img: "img/aplcapa.jpg" },

  // Exotic & Reptiles
  { name: "Axolotl (Leucistic Pink)", category: "Exotic", price: 60, img: "img/axolotl.jpg" },
  { name: "Bearded Dragon", category: "Exotic", price: 120, img: "img/beardeddragon.jpg" },
  { name: "Panther Chameleon", category: "Exotic", price: 350, img: "img/chameleon.jpg" },
  { name: "Capybara", category: "Exotic", price: 2500, stock: 1, img: "img/capybara.jpg" },
  { name: "Sugar Glider Pair", category: "Exotic", price: 400, img: "img/sugarglider.jpg" },

  // Birds & Aquatic
  { name: "Scarlet Macaw", category: "Birds", price: 1800, img: "img/macaw.jpg" },
  { name: "Barn Owl", category: "Birds", price: 900, img: "img/barnowl.jpg" },
  { name: "Emperor Penguin Chick", category: "Aquatic", price: 5000, img: "img/penguinchick.jpg" },
  { name: "Clownfish", category: "Aquatic", price: 25, img: "img/clownfish.jpg" },
  { name: "Giant Pacific Octopus", category: "Aquatic", price: 1500, img: "img/octopusbig.jpg" },

  // Mythical & Rare
  { name: "Red Panda", category: "Rare", price: 4500, img: "img/redpandacute.jpg" },
  { name: "Baby Grumpy Wombat", category: "Rare", price: 650, img: "img/wombatbaby.jpg" },
  { name: "Miniature Unicorn", category: "Mythical", price: 9999, img: "img/unicorn.jpg" },
  { name: "Baby Phoenix", category: "Mythical", price: 7500, img: "img/phoenix.jpg" },
  { name: "Pygmy Gryphon", category: "Mythical", price: 8800, img: "img/gryphonpigmy.jpg" },
];

let cart = {};

function inject(item, index) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="box" data-item="${index}" data-category="${item.category}">
      <img src="${item.img}" alt="${item.name}" class="box-img">
      <h2 class="title">${item.name}</h2>
      <p class="desc">Category: ${item.category}</p>
      <p class="price">$${item.price.toLocaleString()}</p>
      <button class="add-btn">Add to Cart</button>
    </div>`
  );
}

animalsForSale.forEach((animal, index) => inject(animal, index));

const buttons = document.querySelectorAll(".add-btn");
buttons.forEach((button) => {
  button.addEventListener("click", function (event) {
    const card = event.target.closest(".box");
    const index = card.getAttribute("data-item");
    const selectedAnimal = animalsForSale[index];

    if (selectedAnimal) {
      addToCart(selectedAnimal.name);
    }
  });
});

function addToCart(animalName) {
  const animal = animalsForSale.find((a) => a.name === animalName);
  if (!animal) return;

  if (cart[animalName]) {
    cart[animalName].quantity += 1;
  } else {
    cart[animalName] = { ...animal, quantity: 1 };
  }

  updateCartUI();
}

function removeFromCart(itemKey) {
  if (cart[itemKey]) {
    delete cart[itemKey];
    updateCartUI();
  }
}

function totalOfCart() {
  return Object.values(cart).reduce(
    (sum, animal) => sum + animal.price * animal.quantity, 0 );
}

function getTotalCount() {
  return Object.values(cart).reduce(
    (count, animal) => count + animal.quantity, 0 );
}

// function filterCategory(category) {
//   return animalsForSale.filter((animal) => animal.category === category);
// }

function filterByCat(category) {
  document.querySelectorAll(".box").forEach((card) => {
    let cardCat = card.getAttribute("data-category");
    if (cardCat === category || category === "all") {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}

document.querySelectorAll(".category-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedCategory = btn.getAttribute("data-category");
    filterByCat(selectedCategory);
  });
});


function injectC(item) {
  const cartItems = document.querySelector(".cart-items");
  cartItems.insertAdjacentHTML(
    "beforeend",
    `<div class="cart-item">
      <span>${item.name} x${item.quantity} - $${(item.price * item.quantity).toLocaleString()}</span>
      <button onclick="removeFromCart('${item.name.replace(/'/g, "\\'")}')">Remove</button>
    </div>`
  );
}



function updateCartUI() {
  const items = Object.values(cart);
  const cartItems = document.querySelector(".cart-items");

  document.querySelector(".cart-btn").textContent = `Cart (${getTotalCount()})`;

  if (items.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    document.querySelector(".cart-total").textContent = "Total: $0";
    return;
  }

  cartItems.innerHTML = "";
  items.forEach((item) => injectC(item));

  document.querySelector(".cart-total").textContent = `Total: $${totalOfCart().toLocaleString()}`;
}




function toggleCart() {
  const cartBox = document.querySelector(".cart");
  cartBox.classList.toggle("hidden");
}

function toggleFilter() {
  const cartBox = document.querySelector(".filter");
  cartBox.classList.toggle("hidden");

}

function getRGB() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  const box = document.querySelector(".box");
  if (box) {
    box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
  }
}

updateCartUI();


// const animalsForSale = [
//   // Domestic & Farm
//   { name: "Golden Retriever Puppy", category: "Domestic", price: 800,img: "img/goldendoggy.jpeg"},
//   { name: "Calico Kitten", category: "Domestic", price: 150, img: "img/cutekitty.jpg" },
//   { name: "Miniature Pygmy Goat", category: "Farm", price: 250, img: "img/minigoat.jpg" },
//   { name: "Holland Lop Rabbit", category: "Domestic", price: 75, img: "img/bunny.jpg" },
//   { name: "Alpaca (Fluffy)", category: "Farm", price: 1200, img: "img/aplcapa.jpg" },

//   // Exotic & Reptiles
//   { name: "Axolotl (Leucistic Pink)", category: "Exotic", price: 60, img: "img/axolotl.jpg" },
//   { name: "Bearded Dragon", category: "Exotic", price: 120, img: "img/beardeddragon.jpg" },
//   { name: "Panther Chameleon", category: "Exotic", price: 350, img: "img/chameleon.jpg" },
//   { name: "Capybara", category: "Exotic", price: 2500, stock: 1, img: "img/capybara.jpg" },
//   { name: "Sugar Glider Pair", category: "Exotic", price: 400, img: "img/sugarglider.jpg" },

//   // Birds & Aquatic
//   { name: "Scarlet Macaw", category: "Birds", price: 1800, img: "img/macaw.jpg" },
//   { name: "Barn Owl", category: "Birds", price: 900, img: "img/barnowl.jpg" },
//   { name: "Emperor Penguin Chick", category: "Aquatic", price: 5000, img: "img/penguinchick.jpg" },
//   { name: "Clownfish", category: "Aquatic", price: 25, img: "img/clownfish.jpg" },
//   { name: "Giant Pacific Octopus", category: "Aquatic", price: 1500, img: "img/octopusbig.jpg" },

//   // Mythical & Rare
//   { name: "Red Panda", category: "Rare", price: 4500, img: "img/redpandacute.jpg" },
//   { name: "Baby Grumpy Wombat", category: "Rare", price: 650, img: "img/wombatbaby.jpg" },
//   { name: "Miniature Unicorn", category: "Mythical", price: 9999, img: "img/unicorn.jpg" },
//   { name: "Baby Phoenix", category: "Mythical", price: 7500, img: "img/phoenix.jpg" },
//   { name: "Pygmy Gryphon", category: "Mythical", price: 8800, img: "img/gryphonpigmy.jpg" },
// ];

// let cart = {};

// function removeFromCart(itemKey) {
//   if (cart[itemKey]) {
//     delete cart[itemKey];
//   updateCartUI();
//   }
// }

// function totalOfCart() {
//   let price = 0;
//     Object.values(cart).forEach((animal) => {
//     price += animal.price * animal.quantity;
//   });
//   return price;
// }

// function filterCategory(category) {
//   let filteredList = [];
//   for (let animal of animalsForSale) {
//     if (animal.category === category) {
//       filteredList.push(animal);
//     }
//   }
//   return filteredList;
// }

// function addToCart(animalName) {
//   const animal = animalsForSale.find(a => a.name === animalName);
//   if (!animal) return;

//   if (cart[animalName]) {
//     cart[animalName].quantity += 1;
//   } else {
//     cart[animalName] = { ...animal, quantity: 1 };
//   }
//   updateCartUI();
// }

// function toggleCart() {
//   const cartBox = document.querySelector(".cart");
//   cartBox.classList.toggle("hidden");
// }

// function inject(item, index) {
//   const container = document.querySelector(".container");
//   container.insertAdjacentHTML(
//     "beforeend",
//     `<div class="box" data-item="${index}">
//       <img src="${item.img}" alt="${item.name}" class="box-img">
//       <h2 class="title">${item.name}</h2>
//       <p class="desc">Category: ${item.category}</p>
//       <p class="price">$${item.price.toLocaleString()}</p>
//       <button class="add-btn">Add to Cart</button>
//     </div>`
//   );
// }

// animalsForSale.forEach(animal => inject(animal));

// function getRGB() {
//   let r = Math.floor(Math.random() * 256);
//   let g = Math.floor(Math.random() * 256);
//   let b = Math.floor(Math.random() * 256);
//   const box = document.querySelector(".box"); 
//   if (box) {
//     box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
//   }
// }

// function updateCartUI() {
//   const items = Object.values(cart);
//   const cartItems = document.querySelector(".cart-items");

//   document.querySelector(".cart-btn").textContent = `Cart (${getTotalCount()})`;

//   if (items.length === 0) {
//     cartItems.innerHTML = "<p>Your cart is empty.</p>";
//     document.querySelector(".cart-total").textContent = "Total: $0";
//     return;
//   }
//   cartItems.innerHTML = items
//     .map(
//       (item) => `
//       <div class="cart-item">
//         <span>${item.name} x${item.quantity} - $${(item.price * item.quantity).toLocaleString()}</span>
//         <button onclick="removeFromCart('${item.name.replace(/'/g, "\\'")}')">Remove</button>
//       </div>`

//     )
//     document.querySelector(".cart-total").textContent = `Total: $${totalOfCart().toLocaleString()}`;
//   }
