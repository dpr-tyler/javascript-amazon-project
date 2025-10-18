import { calculateCartQuantity } from "../../data/cart.js";

export function renderCheckoutHeader() {
  //   function updateCheckoutQuantity() {
  document.querySelector(
    ".js-return-to-home-link"
  ).innerHTML = `${calculateCartQuantity()} items`;
  //   }
}
