import { orders } from '../data/orders.js'
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'
import formatCurrency from './utils/money.js';
import { getProduct, loadProductsFetch } from '../data/products.js';
import { formatDate } from './utils/dateFormat.js';
import { cart } from '../data/cart-class.js';
async function loadPage() {
  const product = await loadProductsFetch();
  renderOrderGrid()
}
loadPage()
console.log(orders)
function renderOrderGrid() {
  let orderGrid = document.querySelector('.orders-grid');
  orders.forEach(order => {
    orderGrid.innerHTML += `<div class="order-container order-container-${order.id}"></div>`
    let orderContainer = document.querySelector(`.order-container-${order.id}`)
    orderContainer.innerHTML += `
            <div class="order-header">
                <div class="order-header-left-section">
                <div class="order-date">
                    <div class="order-header-label">Order Placed:</div>
                    <div>${formatDate(order.orderTime)}</div>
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
        `;
    orderContainer.innerHTML += `<div class="order-details-grid order-details-grid-${order.id}"></div>`
    let orderDetails = document.querySelector(`.order-details-grid-${order.id}`)
    order.products.forEach((product) => {
      const matchingProduct = getProduct(product.productId)
      orderDetails.innerHTML += `
            <div class="product-image-container">
              <img src="${matchingProduct.image}">
            </div>

            <div class="product-details">
              <div class="product-name">
                ${matchingProduct.name}
              </div>
              <div class="product-delivery-date">
                Arriving on: ${formatDate(product.estimatedDeliveryTime)}
              </div>
              <div class="product-quantity">
                Quantity: ${product.quantity}
              </div>
              <button class="buy-again-button button-primary js-buy-again-button" data-product-id="${product.productId}">
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
              </button>
            </div>

            <div class="product-actions">
              <a href="tracking.html?orderId=${order.id}&productId=${product.productId}">
                <button class="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>
        `
    })

  });
  document.querySelectorAll('.js-buy-again-button')
    .forEach((button, index) => {
      button.addEventListener('click', () => {
        const timeOut = setTimeout(() => {
          button.innerHTML = `
            <img class="buy-again-icon" src="images/icons/buy-again.png">
            <span class="buy-again-message">Buy it again</span>
          `
        }, 3000)
        const productId = button.dataset.productId;
        cart.addToCart(productId);
        updateCartQuantity();
        button.innerHTML = `✓ Added`

      })
    })
  const updateCartQuantity = () => {
    let cartTotalQuantity = cart.caculateCartQuantity()
    document.querySelector('.cart-quantity').innerHTML = cartTotalQuantity;
  }
  updateCartQuantity();
}