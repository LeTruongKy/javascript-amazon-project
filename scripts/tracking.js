import { orders } from '../data/orders.js'
import { getProduct, loadProductsFetch, products } from '../data/products.js';
import { formatDate } from './utils/dateFormat.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'

async function loadPage() {
  await loadProductsFetch();
  renderOrderTracking()
}
loadPage()
function renderOrderTracking() {
  const url = new URL(window.location.href)
  let orderTracking = document.querySelector('.order-tracking')
  const orderId = url.searchParams.get('orderId')
  const productId = url.searchParams.get('productId')
  let matchingProduct;
  let progress;
  orders.forEach(order => {
    if (order.id === orderId) {
      order.products.forEach(product => {
        if (product.productId === productId) {
          matchingProduct = product;
          const currentTime = dayjs();
          const orderTime = dayjs(order.orderTime);
          const deliveryTime = dayjs(product.estimatedDeliveryTime);
          const elapsed = currentTime.diff(orderTime);
          const total = deliveryTime.diff(orderTime);
          progress = ((elapsed / total)) * 100;
        }
      })
    }
  });
  const matchingProductInfo = getProduct(matchingProduct.productId)
  orderTracking.innerHTML += `
        <a class="back-to-orders-link link-primary" href="orders.html">
          View all orders
        </a>

        <div class="delivery-date">
          Arriving on ${formatDate(matchingProduct.estimatedDeliveryTime)}
        </div>

        <div class="product-info">
         ${matchingProductInfo.name}
        </div>

        <div class="product-info">
          Quantity: ${matchingProduct.quantity}
        </div>

        <img class="product-image" src="${matchingProductInfo.image}">

        <div class="progress-labels-container">
          <div class="progress-label">
            Preparing
          </div>
          <div class="progress-label current-status">
            Shipped
          </div>
          <div class="progress-label">
            Delivered
          </div>
        </div>

        <div class="progress-bar-container">
          <div class="progress-bar" style = "width: ${progress}%"></div>
        </div>
    `


}