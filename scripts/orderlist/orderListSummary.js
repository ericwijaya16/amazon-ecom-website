import { getProduct } from '../../data/products.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { getDeliveryOption } from '../../data/deliveryOptions.js';
import { getOrderById , orders } from '../../data/orders.js';

export function renderOrderListSummary() {
let orderListSummaryHTML = '';

orders.forEach((order) => {
  const matchingOrder = getOrderById(order.orderId);
  const datePlaced = matchingOrder.datePlaced ? new Date(matchingOrder.datePlaced) : new Date();

  const formattedDate = formatDateWithShortTZ(datePlaced);

  orderListSummaryHTML += `
    <div class="orders-grid-wrapper">
      <div class="orders-grid">
        <div class="order-container">
          <div class="order-header">
            <div class="order-header-left-section">
              <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>${formattedDate}</div>
              </div>
              <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>$${(matchingOrder.totalCents / 100).toFixed(2)}</div>
              </div>
              <div class="order-total-items">
                <div class="order-header-label">Total Items:</div>
                <div>${matchingOrder.cart.length}</div>
              </div>
              <div class="order-header-right-section">
                <div class="order-header-label">Order ID:</div>
                <div>${matchingOrder.orderId}</div>
              </div>
            </div>
          </div>
  `;

  // Loop through each product in this order
  order.cart.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);
    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);

    const deliveryDate = dayjs().add(deliveryOption.deliveryDays,'days');
    const dateString = deliveryDate.format('dddd, MMMM D');

    orderListSummaryHTML += `
      <div class="order-details-grid">
        <div class="product-image-container">
          <img src="${product.image}">
        </div>

        <div class="product-details">
          <div class="product-name">${product.name}</div>
          <div class="product-delivery-date">Arriving on: ${dateString}</div>
          <div class="product-quantity">Quantity: ${cartItem.quantity}</div>
          <button class="buy-again-button button-primary">
            <img class="buy-again-icon" src="images/icons/buy-again.png">
            <span class="buy-again-message">Buy it again</span>
          </button>
        </div>

        <div class="product-actions">
          <a href="tracking.html?orderId=${matchingOrder.orderId}&productId=${product.id}">
            <button class="track-package-button button-secondary">
              Track package
            </button>
          </a>
        </div>
      </div>
    `;
  });

  orderListSummaryHTML += `
        </div> <!-- order-container -->
      </div> <!-- orders-grid -->
    </div> <!-- orders-grip-wrapper -->
  `;
});

  document.querySelector('.js-order-list')
    .innerHTML = orderListSummaryHTML;
  
}

function formatDateWithShortTZ(date) {
  const tzOffset = date.getTimezoneOffset(); // in minutes
  const hours = String(Math.abs(Math.floor(tzOffset / 60))).padStart(2, '0');
  const sign = tzOffset > 0 ? '-' : '+';
  return date
    .toString()
    .replace(/\sGMT.*$/, ` GMT${sign}${hours}`);
}