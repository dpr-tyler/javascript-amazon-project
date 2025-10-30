// import { cart, addToCart, calculateCartQuantity } from "../data/cart.js";
import { cart } from "../data/cart-class.js";
import { products, loadProducts, loadProductsFetch } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";
import { renderHeader } from "./components/header.js";

async function loadProductsGrid() {
  try {
    await loadProductsFetch();
  } catch (error) {
    console.log(error);
  }
  renderHeader();
  renderProductsGrid();
  searchFilter();
}

function searchFilter() {
  let filterHTML = "";
  const url = new URL(window.location.href);
  const searchTerm = url.searchParams.get("search");

  if (searchTerm) {
    const searchLowerCase = searchTerm.toLowerCase();
    console.log(searchLowerCase);
    document.querySelector(".search-bar").value = searchTerm;

    products.forEach((product) => {
      const productLowerCase = product.name.toLowerCase();
      if (
        productLowerCase.includes(searchLowerCase) ||
        product.keywords.includes(searchLowerCase)
      ) {
        console.log(product.keywords);

        filterHTML += `
          <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="${product.getStarsUrl()}">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            ${product.getPrice()}
          </div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          ${product.extraInfoHTML()}

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart-${product.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart" 
          data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>
        `;
      }
    });
    document.querySelector(".js-products-grid").innerHTML = filterHTML;
  }
}

function renderProductsGrid() {
  let productsHTML = "";

  products.forEach((product) => {
    productsHTML += `
    <div class="product-container">
    <div class="product-image-container">
      <img class="product-image"
        src="${product.image}">
    </div>

    <div class="product-name limit-text-to-2-lines">
      ${product.name}
    </div>

    <div class="product-rating-container">
      <img class="product-rating-stars"
        src="${product.getStarsUrl()}">
      <div class="product-rating-count link-primary">
        ${product.rating.count}
      </div>
    </div>

    <div class="product-price">
      ${product.getPrice()}
    </div>

    <div class="product-quantity-container">
      <select class="js-quantity-selector-${product.id}">
        <option selected value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
        <option value="6">6</option>
        <option value="7">7</option>
        <option value="8">8</option>
        <option value="9">9</option>
        <option value="10">10</option>
      </select>
    </div>

    ${product.extraInfoHTML()}

    <div class="product-spacer"></div>

    <div class="added-to-cart js-added-to-cart-${product.id}">
      <img src="images/icons/checkmark.png">
      Added
    </div>

    <button class="add-to-cart-button button-primary js-add-to-cart" 
    data-product-id="${product.id}">
      Add to Cart
    </button>
  </div>
  `;
  });

  document.querySelector(".js-products-grid").innerHTML = productsHTML;

  function updateCartQuantity() {
    const cartQuantityElement = document.querySelector(".js-cart-quantity");
    if (cartQuantityElement) {
      // Add safety check
      cartQuantityElement.innerHTML = cart.calculateCartQuantity();
    }
  }

  function displayMessage(productId, messageTimeout) {
    const addedMessage = document.querySelector(
      `.js-added-to-cart-${productId}`
    );
    addedMessage.classList.add("show-message");

    if (messageTimeout) {
      clearTimeout(messageTimeout);
    }

    const timeoutId = setTimeout(() => {
      addedMessage.classList.remove("show-message");
    }, 2000);

    messageTimeout = timeoutId;
  }

  document.querySelectorAll(".js-add-to-cart").forEach((button) => {
    let messageTimeout;

    button.addEventListener("click", () => {
      const { productId } = button.dataset;
      cart.addToCart(productId);
      updateCartQuantity();
      displayMessage(productId, messageTimeout);
      renderHeader();
    });
  });

  updateCartQuantity();
}

// renderHeader();
// loadProducts(renderProductsGrid);
// searchFilter();

loadProductsGrid();
