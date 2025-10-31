// import {
//   cart,
//   removeFromCart,
//   calculateCartQuantity,
//   updateQuantity,
//   updateDeliveryOption,
// } from "../../data/cart.js";
import { cart } from "../../data/cart-class.js";
import { products, getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import {
  deliveryOptions,
  getDeliveryOption,
  calculateDeliveryDate,
} from "../../data/deliveryOptions.js";
import { renderPaymentSummary } from "./paymentSummary.js";
import { renderCheckoutHeader } from "./checkoutHeader.js";

export function renderOrderSummary() {
  const emptyStateContent =
    cart.cartItems.length === 0
      ? `<p>Your cart is empty.</p><br><button style="padding: 12px" class="button-primary empty-state-button">View Products</button>`
      : "";

  const emptyStateHTML = document.querySelector(".empty-state");

  if (emptyStateHTML) {
    emptyStateHTML.innerHTML = emptyStateContent;
  }

  const emptyStateButton = document.querySelector(".empty-state-button");

  if (emptyStateButton) {
    emptyStateButton.addEventListener("click", () => {
      window.location.href = "amazon.html";
    });
  }

  let cartSummaryHTML = "";

  cart.cartItems.forEach((cartItem) => {
    const productId = cartItem.productId;
    const matchingProduct = getProduct(productId);
    const deliveryOptionId = cartItem.deliveryOptionId;
    const deliveryOption = getDeliveryOption(deliveryOptionId);
    const dateString = calculateDeliveryDate(deliveryOption);

    cartSummaryHTML += `
        <div class="cart-item-container js-cart-item-container-${
          matchingProduct.id
        } js-cart-item-container">
            <div class="delivery-date">
                Delivery date: ${dateString}
            </div>

            <div class="cart-item-details-grid">
                <img class="product-image"
                src="${matchingProduct.image}">

                <div class="cart-item-details">
                <div class="product-name js-product-name-${matchingProduct.id}">
                    ${matchingProduct.name}
                </div>
                <div class="product-price js-product-price-${
                  matchingProduct.id
                }">
                    ${matchingProduct.getPrice()}
                </div>
                <div class="product-quantity js-product-quantity-${
                  matchingProduct.id
                }">
                    <span>
                        Quantity: <span class="quantity-label js-quantity-label-${
                          matchingProduct.id
                        }">${cartItem.quantity}</span>
                    </span>
                        <span class="update-quantity-link link-primary 
                        js-update-quantity-link" data-product-id="${
                          matchingProduct.id
                        }">
                            Update
                        </span>
                            <input class="quantity-input js-quantity-input-${
                              matchingProduct.id
                            }"  type="number">
                            <span class="save-quantity-link link-primary" data-product-id="${
                              matchingProduct.id
                            }">
                                Save
                            </span>
                    <span class="delete-quantity-link link-primary 
                    js-delete-link js-delete-link-${
                      matchingProduct.id
                    }" data-product-id="${matchingProduct.id}">
                        Delete
                    </span>
                </div>
                </div>

                <div class="delivery-options">
                    <div class="delivery-options-title">
                        Choose a delivery option:
                    </div>
                    ${deliveryOptionsHTML(matchingProduct, cartItem)}
                </div>
            </div>
        </div>
        `;
  });

  function deliveryOptionsHTML(matchingProduct, cartItem) {
    let html = "";

    deliveryOptions.forEach((deliveryOption) => {
      const dateString = calculateDeliveryDate(deliveryOption);

      const priceString =
        deliveryOption.priceCents === 0
          ? "FREE"
          : `$${formatCurrency(deliveryOption.priceCents)} -`;

      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

      html += `
            <div class="
            delivery-option 
            js-delivery-option 
            js-delivery-option-${matchingProduct.id}-${
        deliveryOption.id
      }" data-product-id="${matchingProduct.id}" data-delivery-option-id="${
        deliveryOption.id
      }">
                <input type="radio" 
                    ${isChecked ? "checked" : ""}
                    class="delivery-option-input js-delivery-option-input-${
                      matchingProduct.id
                    }-${deliveryOption.id}"
                    name="delivery-option-${matchingProduct.id}">
                <div>
                    <div class="delivery-option-date">
                        ${dateString}
                    </div>
                    <div class="delivery-option-price">
                        ${priceString} Shipping
                    </div>
                </div>
            </div>
        `;
    });

    return html;
  }

  document.querySelector(".js-order-summary").innerHTML = cartSummaryHTML;

  document.querySelectorAll(".js-delete-link").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;
      cart.removeFromCart(productId);

      renderOrderSummary();
      renderPaymentSummary();
      renderCheckoutHeader();
    });
  });

  document.querySelectorAll(".js-update-quantity-link").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;

      const container = document.querySelector(
        `.js-cart-item-container-${productId}`
      );

      // get corresponding input quantity field
      const inputQuantity = document.querySelector(
        `.js-quantity-input-${productId}`
      );
      // set input quantity field to empty value
      inputQuantity.value = "";

      container.classList.add("is-editing-quantity");

      document.body.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          container.classList.remove("is-editing-quantity");
        } else if (event.key === "Enter") {
          handleQuantityInput(productId);
        }
      });
    });
  });

  document.querySelectorAll(".save-quantity-link").forEach((link) => {
    link.addEventListener("click", () => {
      // get ID from data attribute
      const productId = link.dataset.productId;
      handleQuantityInput(productId);
      renderPaymentSummary();

      // update header quantity with new total
      renderCheckoutHeader();
    });
  });

  function handleQuantityInput(productId) {
    // get corresponding product container
    const container = document.querySelector(
      `.js-cart-item-container-${productId}`
    );

    // get corresponding input quantity field
    const inputQuantity = document.querySelector(
      `.js-quantity-input-${productId}`
    );

    // get new quantity from input and convert to a num
    const newQuantity = Number(inputQuantity.value);

    // check if input is empty
    if (inputQuantity.value === "") {
      container.classList.remove("is-editing-quantity");
    } else if (
      inputQuantity.value !== "" &&
      (newQuantity < 0 || newQuantity >= 1000)
    ) {
      // input validation
      alert("Quantity must be between 0 and 999");
    } else if (inputQuantity.value !== "" && newQuantity === 0) {
      // if new quantity is 0
      cart.removeFromCart(productId);
      container.remove();
      renderCheckoutHeader();
    } else {
      // update quantity in cart
      cart.updateQuantity(productId, newQuantity);

      // update label with new quantity
      const quantityLabel = document.querySelector(
        `.js-quantity-label-${productId}`
      );
      quantityLabel.innerHTML = newQuantity;
    }

    container.classList.remove("is-editing-quantity");
  }

  document.querySelectorAll(".js-delivery-option").forEach((element) => {
    element.addEventListener("click", () => {
      const { productId, deliveryOptionId } = element.dataset;
      cart.updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
      renderPaymentSummary();
    });
  });
}
