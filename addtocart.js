const product = [
  {
    id: 0,
    image: "images/HerbsdeProvence.jpg",
    title: "Herbs de Provence",
    price: 24,
  },
  {
    id: 1,
    image: "images/SaffronSun.jpg",
    title: "Saffron Sun",
    price: 25,
  },
  {
    id: 2,
    image: "images/RasaPitta.jpg",
    title: "Pitta - Rose, Cardamom, Vanilla",
    price: 25,
  },
  {
    id: 3,
    image:
      "images/RasaGoldenPaste-15_022061be-0772-4f9c-b24f-ef46e007527b_1000x1500.jpg",
    title: "Golden Paste - Turmeric & Black Pepper",
    price: 24,
  },
  {
    id: 4,
    image: "images/RASAat3rd_Bird-2274_1000x1500.jpg",
    title: "Ayurvedic Digestive Chew",
    price: 30,
  },
  {
    id: 5,
    image: "images/GheeatFamr_1000x1500.jpg",
    title: "Rasa Ghee",
    price: 38,
  },
  {
    id: 6,
    image: "images/popcorn.jpg",
    title: "Popcorn Kit",
    price: 35,
  },
  {
    id: 7,
    image: "images/ElderWarriorSQ-80_1000x1500.jpg",
    title: "Elder Warrior Syrup",
    price: 28,
  },
];
const categories = [
  ...new Set(
    product.map((item) => {
      return item;
    })
  ),
];
let i = 0;
document.getElementById("root").innerHTML = categories
  .map((item) => {
    var { image, title, price } = item;
    return (
      `<div class='box'>
            <div class='img-box'>
                <img class='images' src=${image}></img>
            </div>
        <div class='bottom'>
        <p>${title}</p>
        <h2>$ ${price}.00</h2>` +
      "<button onclick='addtocart(" +
      i++ +
      ")'>Add to cart</button>" +
      `</div>
        </div>`
    );
  })
  .join("");

var cart = [];

function addtocart(a) {
  cart.push({ ...categories[a] });
  displaycart();
}
function delElement(a) {
  cart.splice(a, 1);
  displaycart();
}

function displaycart() {
  let j = 0,
    total = 0;
  document.getElementById("count").innerHTML = cart.length;
  if (cart.length == 0) {
    document.getElementById("cartItem").innerHTML = "Your cart is empty";
    document.getElementById("total").innerHTML = "$ " + 0 + ".00";
  } else {
    document.getElementById("cartItem").innerHTML = cart
      .map((items) => {
        var { image, title, price } = items;
        total = total + price;
        document.getElementById("total").innerHTML = "$ " + total + ".00";
        return (
          `<div class='cart-item'>
                <div class='row-img'>
                    <img class='rowimg' src=${image}>
                </div>
                <p style='font-size:12px;'>${title}</p>
                <h2 style='font-size: 15px;'>$ ${price}.00</h2>` +
          "<i class='fa-solid fa-trash' onclick='delElement(" +
          j++ +
          ")'></i></div>"
        );
      })
      .join("");
  }
}
