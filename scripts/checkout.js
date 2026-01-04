import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProductsFetch } from "../data/products.js";
import { cart } from "../data/cart-class.js";
// import '../data/cart-class.js';
//import '../data/backend-practice.js'

async function loadPage() {
    await loadProductsFetch()
    await new Promise((resolve) => {
        cart.loadCart(() => {
            resolve();
        });
    })
    renderOrderSummary();
    renderPaymentSummary();
}

loadPage()
/*
Promise.all([
    loadProductsFetch(),
    new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    }),

]).then(() => {
    renderOrderSummary();
    renderPaymentSummary();
})*/
/*
new Promise((resolve) => {
    loadProducts(() => {
        resolve('value1');
    });
}).then((value) => {
    console.log(value)
    return new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    })

}).then(() => {
    renderOrderSummary();
    renderPaymentSummary();
})*/
/*
loadProducts(() => {
    loadCart(() => {
        renderOrderSummary();
        renderPaymentSummary();
    })

});
*/