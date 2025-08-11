export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order) {
  orders.push(order);
  saveToStorage();

  localStorage.removeItem('cart');
}

export function getOrderById(orderId) {
  const orders = JSON.parse(localStorage.getItem('orders')) || [];
  return orders.find(order => order.orderId === orderId);
}

function saveToStorage() {
  localStorage.setItem('orders', JSON.stringify(orders));
}

export function getProductDetail(orderId, productId) {
  const matchingOrder = getOrderById(orderId);
  let matchingItem = "";

  matchingOrder.cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });
  
  return matchingItem;
}