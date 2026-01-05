import { cart } from "../data/cart-class.js";
import { products, loadProductsFetch } from "../data/products.js";
import formatCurrency from "./utils/money.js";
const url = new URL(window.location.href);
const searchKey = url.searchParams.get('search');
async function loadPage() {
  document.querySelector('.search-button').addEventListener('click', () => {
    if (document.querySelector('.search-bar').value) {
      window.location.href = `amazon.html?search=${document.querySelector('.search-bar').value}`
    } else {
      window.location.href = `amazon.html`
    }
  })
  await loadProductsFetch();
  console.log(products)
  if (!searchKey) {
    renderProductGrid();
  } else {
    renderProductFilter();
  }

}
loadPage();
function renderProductGrid() {
  const productGrid = document.querySelector('.products-grid');
  products.forEach((item, index) => {
    productGrid.innerHTML += `
        <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${item.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${item.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="${item.getStartUrl()}">
            <div class="product-rating-count link-primary">
              ${item.rating.count}
            </div>
          </div>

          <div class="product-price">
            ${item.getPrice()}
          </div>

          <div class="product-quantity-container">
            <select>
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
          ${item.extraInfoHTML()}

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart"
          data-product-name="${item.name}"
          data-product-price="${(item.priceCents / 100).toFixed(2)}"
          data-product-id="${item.id}">
            Add to Cart
          </button>
        </div>
    `
  },)
  clickAdd()
}

function renderProductFilter() {
  const productGrid = document.querySelector('.products-grid');
  const filterProducts = products.filter(product => {
    if (product.name.toLowerCase().includes(searchKey.toLowerCase())) {
      return true;
    }
    if (product.keywords.some(keyword => keyword.toLowerCase().includes(searchKey.toLowerCase()))) {
      return true;
    }
    return false;

  })
  filterProducts.forEach((item, index) => {
    productGrid.innerHTML += `
        <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${item.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${item.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="${item.getStartUrl()}">
            <div class="product-rating-count link-primary">
              ${item.rating.count}
            </div>
          </div>

          <div class="product-price">
            ${item.getPrice()}
          </div>

          <div class="product-quantity-container">
            <select>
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
          ${item.extraInfoHTML()}

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart"
          data-product-name="${item.name}"
          data-product-price="${(item.priceCents / 100).toFixed(2)}"
          data-product-id="${item.id}">
            Add to Cart
          </button>
        </div>
    `
  },)
  clickAdd()
}

function clickAdd() {
  const iconsAdded = document.querySelectorAll('.added-to-cart')
  document.querySelectorAll('.js-add-to-cart')
    .forEach((button, index) => {
      button.addEventListener('click', () => {
        const productId = button.dataset.productId;
        cart.addToCart(productId);
        updateCartQuantity();
        iconsAdded[index].style.opacity = 1;
        setTimeout(() => {
          iconsAdded[index].style.opacity = 0;
        }, 3000)
      })
    })
  const updateCartQuantity = () => {
    let cartTotalQuantity = cart.caculateCartQuantity()
    document.querySelector('.cart-quantity').innerHTML = cartTotalQuantity;
  }
  updateCartQuantity();
}

