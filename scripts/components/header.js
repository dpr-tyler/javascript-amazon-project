import { cart } from "../../data/cart-class.js";

export function renderHeader() {
  let headerHTML = "";

  headerHTML += `
        <div class="amazon-header-left-section">
            <a href="amazon.html" class="header-link">
                <img class="amazon-logo"
                    src="images/amazon-logo-white.png">
                <img class="amazon-mobile-logo"
                    src="images/amazon-mobile-logo-white.png">
            </a>
        </div>

        <div class="amazon-header-middle-section">
            <input class="search-bar" type="text" placeholder="Search">

            <button class="search-button">
                <img class="search-icon" src="images/icons/search-icon.png">
            </button>
        </div>

        <div class="amazon-header-right-section">
            <a class="orders-link header-link" href="orders.html">
                <span class="returns-text">Returns</span>
                <span class="orders-text">& Orders</span>
            </a>

            <a class="cart-link header-link" href="checkout.html">
                <img class="cart-icon" src="images/icons/cart-icon.png">
                <div class="cart-quantity">${cart.calculateCartQuantity()}</div>
                <div class="cart-text">Cart</div>
            </a>
        </div>
    `;

  document.querySelector(".amazon-header").innerHTML = headerHTML;

  document.querySelector(".search-button").addEventListener("click", () => {
    const searchTerm = document.querySelector(".search-bar").value;
    console.log(searchTerm);

    window.location.href = `amazon.html?search=${searchTerm}`;
  });

  document.querySelector(".search-bar").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      const searchTerm = event.target.value;
      console.log(searchTerm);

      window.location.href = `amazon.html?search=${searchTerm}`;
    }
  });
}
