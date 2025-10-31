import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { renderHeader } from "./components/header.js";
import { orders } from "../data/orders.js";
import { products, getProduct, loadProductsFetch } from "../data/products.js";

const url = new URL(window.location.href);
const orderId = url.searchParams.get("orderId");
const productId = url.searchParams.get("productId");

async function renderTracking() {
  try {
    await loadProductsFetch();
  } catch (error) {
    console.log(error);
  }

  //   console.log(orders);
  //   console.log(products);

  const order = getOrder(orderId);
  //   console.log(order);
  const product = getOrderProduct(order.products, productId);
  //   console.log(product);

  const matchingProduct = getProduct(product.productId);
  //   console.log(matchingProduct);

  const deliveryProgress = getDeliveryProgress(
    order.orderTime,
    product.estimatedDeliveryTime
  );

  let trackingHTML = "";

  trackingHTML += `
        <a class="back-to-orders-link link-primary" href="orders.html">
            View all orders
        </a>

        <div class="delivery-date">${deliveryMessage} on ${dayjs(
    product.estimatedDeliveryTime
  ).format("dddd, MMMM D")}</div>
        <div class="product-info">
            ${matchingProduct.name}
        </div>

        <div class="product-info">Quantity: ${product.quantity}</div>

        <img
            class="product-image"
            src="${matchingProduct.image}"
        />

        <div class="progress-labels-container">
            <div class="progress-label ${
              deliveryProgress >= 0 && deliveryProgress <= 49
                ? "current-status"
                : ""
            }">Preparing</div>
            <div class="progress-label ${
              deliveryProgress >= 50 && deliveryProgress <= 99
                ? "current-status"
                : ""
            }">Shipped</div>
            <div class="progress-label ${
              deliveryProgress === 100 ? "current-status" : ""
            }">Delivered</div>
        </div>

        <div class="progress-bar-container">
            <div style="width: ${deliveryProgress}%" class="progress-bar"></div>
        </div>
    `;

  document.querySelector(".order-tracking").innerHTML = trackingHTML;
}

renderHeader();
renderTracking();

function getOrder(orderId) {
  return orders.find((order) => order.id === orderId);
}

function getOrderProduct(products, productId) {
  return products.find((product) => product.productId === productId);
}

let deliveryMessage;

function getDeliveryProgress(orderTime, deliveryTime) {
  const today = dayjs();
  const order = dayjs(orderTime);
  const delivery = dayjs(deliveryTime);

  //   console.log(current);
  //   console.log(orderTime);
  //   console.log(deliveryTime);

  //   console.log(current);
  //   console.log(order);
  //   console.log(delivery);

  const progress = ((today - order) / (delivery - order)) * 100;
  console.log(progress);

  deliveryMessage = today < delivery ? "Arriving" : "Delivered";

  return progress;
}
