import { orders } from "../data/orders.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { formatCurrency } from "./utils/money.js";
import { products, getProduct, loadProductsFetch } from "../data/products.js";
import { cart } from "../data/cart-class.js";

function renderHeader() {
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
}

async function renderOrders() {
  console.log(orders);

  try {
    await loadProductsFetch();
  } catch (error) {
    console.log(error);
  }

  console.log(products);
  let ordersHTML = "";

  orders.forEach((order) => {
    console.log(order);

    ordersHTML += `
       <div class="order-container">
          
          <div class="order-header">
            <div class="order-header-left-section">
              <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>${dayjs(order.orderTime).format("MMMM D")}</div>
              </div>
              <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>$${formatCurrency(order.totalCostCents)}</div>
              </div>
            </div>

            <div class="order-header-right-section">
              <div class="order-header-label">Order ID:</div>
              <div>${order.id}</div>
            </div>
          </div>

          <div class="order-details-grid">
            ${renderProducts(order.products, order.id)}
          </div>
        </div>
    `;
  });

  document.querySelector(".orders-grid").innerHTML = ordersHTML;

  document.querySelectorAll(".buy-again-button").forEach((button) => {
    button.addEventListener("click", () => {
      const productId = button.dataset.productId;
      cart.addToCart(productId);

      console.log(cart);
      renderHeader();
    });
  });
}

function renderProducts(products, orderId) {
  let productsHTML = "";

  products.forEach((product) => {
    const matchingProduct = getProduct(product.productId);
    console.log(matchingProduct);

    productsHTML += `
        <div class="product-image-container">
            <img src="${matchingProduct.image}">
        </div>

        <div class="product-details">
            <div class="product-name">
                ${matchingProduct.name}
            </div>
            <div class="product-delivery-date">
                Arriving on: ${dayjs(product.estimatedDeliveryTime).format(
                  "MMMM D"
                )}
            </div>
            <div class="product-quantity">
                Quantity: ${product.quantity}
            </div>
            <button class="buy-again-button button-primary" data-product-id="${
              product.productId
            }">
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
            </button>
        </div>

        <div class="product-actions">
            <a href="tracking.html?orderId=${orderId}&productId=${
      product.productId
    }">
                <button class="track-package-button button-secondary">
                    Track package
                </button>
            </a>
        </div>
        `;
  });
  return productsHTML;
}

renderHeader();
renderOrders();
