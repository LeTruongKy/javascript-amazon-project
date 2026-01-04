export let cart;
loadFromStorage();
export function loadFromStorage() {
    cart = JSON.parse(localStorage.getItem('cart'))
    if (!cart) {
        cart = [{
            productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
            quantity: 2,
            deliveryOptionId: '1'
        }, {
            productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
            quantity: 1,
            deliveryOptionId: '2'
        }];
    }
}


export const saveToStorage = () => {
    localStorage.setItem('cart', JSON.stringify(cart))
}

export const addToCart = (productId) => {
    let matchingItem;
    cart.forEach((item) => {
        if (productId === item.productId) {
            matchingItem = item
        }
    })

    if (matchingItem) {
        matchingItem.quantity += 1;
    } else {
        cart.push({
            productId,
            quantity: 1,
            deliveryOptionId: '1'
        })
    }

    saveToStorage();
}

export const caculateCartQuantity = () => {
    let cartQuantity = 0;
    cart.forEach(item => {
        if (item) {
            cartQuantity += item.quantity
        }
    })
    return cartQuantity;
}


export const removeFromCart = (productId) => {
    const newCart = [];
    cart.forEach((cartItem) => {
        if (cartItem.productId !== productId) {
            newCart.push(cartItem)
        }
    })
    cart = newCart
    saveToStorage();
}

export const updateQuantity = (productId, newQuantity) => {
    cart.forEach(item => {
        if (item.productId === productId) {
            item.quantity = newQuantity
        }
    })
    saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId) {
    let matchingItem;
    cart.forEach((cartItem) => {
        if (productId === cartItem.productId) {
            matchingItem = cartItem;
        }
    })
    matchingItem.deliveryOptionId = deliveryOptionId
    saveToStorage();
}

// export function loadCart(func) {
//     const xhr = new XMLHttpRequest()
//     xhr.addEventListener('load', () => {
//         console.log(xhr.response)
//         func();
//     })
//     xhr.open('GET', 'https://supersimplebackend.dev/cart')
//     xhr.send()
// }