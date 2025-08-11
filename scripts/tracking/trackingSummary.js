import {cart, removeFromCart, updateDeliveryOption, updateQuantity} from '../../data/cart.js';
import {products, getProduct} from '../../data/products.js';
import {formatCurrency} from '../utils/money.js';
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {deliveryOptions, getDeliveryOption} from '../../data/deliveryOptions.js';
import { getOrderById , orders } from '../../data/orders.js'
import { getProductDetail } from '../../data/orders.js';
export function renderTrackingSummary() {
  let trackingSummaryHTML = '';
  const urlParams = new URLSearchParams(window.location.search);
  const indexOrderId = urlParams.get("orderId");
  const indexProductId = urlParams.get("productId");

  const matchingProduct = getProductDetail(indexOrderId,  indexProductId);
  const product = getProduct(matchingProduct.productId);

  const deliveryOption = getDeliveryOption(matchingProduct.deliveryOptionId);
  const deliveryDate = dayjs().add(deliveryOption.deliveryDays,'days');
  const dateString = deliveryDate.format('dddd, MMMM D');

  trackingSummaryHTML += `
    <a class="back-to-orders-link link-primary" href="orders.html">
      View all orders
    </a>

    <div class="delivery-date">
      ${dateString}
    </div>

    <div class="product-info">
      ${product.name}
    </div>

    <div class="product-info">
      Quantity: ${matchingProduct.quantity}
    </div>

    <img class="product-image" src="${product.image}">
  `;

  const progressBar = document.querySelector(".progress-bar");
  let progressValue = matchingProduct && matchingProduct.progress
  ? matchingProduct.progress : 0;

  progressValue = Math.max(0, Math.min(100, progressValue));

  progressBar.style.width = progressValue + "%";
  
  document.querySelector('.js-tracking-summary')
    .innerHTML = trackingSummaryHTML;
  
}