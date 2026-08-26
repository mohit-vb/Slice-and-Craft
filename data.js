import pepperBarbecueChickenImg from "./src/assets/paper-barbecue-chicken.jpg";
import margheritaImg from "./src/assets/margherita.jpg";
import chickenSausageImg from "./src/assets/chicken-sausage.jpg";
import cheeseNcornImg from "./src/assets/cheese-n-corn.jpg";
import paneerSpiceSupremeImg from "./src/assets/paneer-spice-supreme.jpg";
import peppyPaneerImg from "./src/assets/peppy-paneer.jpg";
import vegExtraVaganzaImg from "./src/assets/veg-extravaganza.jpg";
import farmhouseImg from "./src/assets/farmhouse.jpg";

export const pizzaData = [
  {
    id: 1,
    title: "Pepper Barbecue Chicken",
    category: "Non-Veg",
    crust: "New Hand Tossed",
    size: "Medium",
    price: 449,
    isVegetarian: false,
    toppings: ["Pepper Barbecue Chicken"],
    description: "Pepper barbecue chicken for that extra flavorful kick.",
    img: pepperBarbecueChickenImg,
  },
  {
    id: 2,
    title: "Margherita",
    category: "Veg",
    crust: "Classic Hand Tossed",
    size: "Medium",
    price: 239,
    isVegetarian: true,
    toppings: ["100% Real Mozzarella Cheese"],
    description: "A classic delight loaded with 100% real mozzarella cheese.",
    img: margheritaImg,
  },

  {
    id: 3,
    title: "Chicken Sausage",
    category: "Non-Veg",
    crust: "New Hand Tossed",
    size: "Medium",
    price: 369,
    isVegetarian: false,
    toppings: ["American Chicken Sausage"],
    description: "American chicken sausage sprinkled over a cheesy base.",
    img: chickenSausageImg,
  },

  {
    id: 4,
    title: "Cheese n Corn",
    category: "Veg",
    crust: "New Hand Tossed",
    size: "Medium",
    price: 379,
    isVegetarian: true,
    toppings: ["Golden Corn", "Mozzarella Cheese"],
    description:
      "A sweet and savory combination of juicy golden corn and molten cheese.",
    img: cheeseNcornImg,
  },

  {
    id: 5,
    title: "Farmhouse",
    category: "Veg",
    crust: "New Hand Tossed",
    size: "Medium",
    price: 459,
    isVegetarian: true,
    toppings: ["Onion", "Capsicum", "Grilled Mushroom", "Fresh Tomato"],
    description:
      "Delightful combination of fresh onions, capsicum, grilled mushroom, and juicy tomatoes.",
    img: farmhouseImg,
  },

  {
    id: 6,
    title: "Veg Extravaganza",
    category: "Veg",
    crust: "New Hand Tossed",
    size: "Medium",
    price: 549,
    isVegetarian: true,
    toppings: [
      "Black Olives",
      "Onion",
      "Capsicum",
      "Grilled Mushroom",
      "Pepper Red Paprika",
      "Sweet Corn",
      "Paneer",
    ],
    description:
      "Loaded with black olives, onions, capsicum, mushrooms, red paprika, sweet corn, and paneer.",
    img: vegExtraVaganzaImg,
  },

  {
    id: 7,
    title: "Peppy Paneer",
    category: "Veg",
    crust: "New Hand Tossed",
    size: "Medium",
    price: 459,
    isVegetarian: true,
    toppings: ["Flavorful Paneer", "Crisp Capsicum", "Red Paprika"],
    description:
      "Flavorful paneer bits paired with fresh capsicum and spicy red paprika.",
    img: peppyPaneerImg,
  },
  {
    id: 8,
    title: "Paneer Spice Supreme",
    category: "Veg",
    crust: "New Hand Tossed",
    size: "Medium",
    price: 489,
    isVegetarian: true,
    toppings: ["Spiced Paneer", "Onion", "Red Paprika", "Capsicum"],
    description:
      "Generous chunks of spicy paneer combined with crunchy veggies and aromatic spices.",
    img: paneerSpiceSupremeImg,
  },
];
