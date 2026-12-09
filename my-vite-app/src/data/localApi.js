// Local "backend" — replaces https://js2-ecommerce-api.vercel.app
// (dead: 504 FUNCTION_INVOCATION_TIMEOUT). Everything is stored
// in localStorage, so the app works as a self-contained demo.
//
// Demo account (seeded on first use):
//   email:    demo@demo.se
//   password: demo123
import { getProductById } from './products';

const USERS_KEY = 'ecom_users';
const ORDERS_KEY = 'ecom_orders';
const REVIEWS_KEY = 'ecom_reviews';
const MESSAGES_KEY = 'ecom_messages';
const TOKEN_KEY = 'authToken';

// --- fake JWT (same shape the old code expects) -----------------------
// Products.jsx decodes token.split('.')[1] with atob() and reads .id,
// so the payload is plain base64 JSON: { id, email }.
function makeToken(user) {
  const payload = btoa(JSON.stringify({ id: user.id, email: user.email }));
  return `local.${payload}.demo`;
}

export function decodeToken(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}

export function getCurrentUserId() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return null;
  return decodeToken(token)?.id ?? null;
}

// --- users -------------------------------------------------------------
function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function seedDemoUser() {
  const users = readUsers();
  if (!users.some((u) => u.email === 'demo@demo.se')) {
    users.push({
      id: 'demo-user-1',
      firstName: 'Demo',
      lastName: 'User',
      email: 'demo@demo.se',
      password: 'demo123',
      city: 'Stockholm',
      postalCode: '11145',
    });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
  return users;
}

export function loginUser(email, password) {
  const users = seedDemoUser();
  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) return { ok: false, message: 'Fel e-post eller lösenord.' };
  const token = makeToken(user);
  localStorage.setItem(TOKEN_KEY, token);
  return { ok: true, token, user };
}

export function registerUser(userData) {
  const users = seedDemoUser();
  if (users.some((u) => u.email.toLowerCase() === userData.email.toLowerCase())) {
    return { ok: false, message: 'En användare med den e-posten finns redan.' };
  }
  const user = {
    id: `user-${Date.now()}`,
    firstName: userData.firstName,
    lastName: userData.lastName,
    city: userData.city,
    postalCode: userData.postalCode,
    email: userData.email,
    password: userData.password,
    company: userData.company || '',
  };
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { ok: true, user };
}

// --- orders ------------------------------------------------------------
// Order shape matches what OrderHistory.jsx expects:
// { _id, createdAt, products: [{ product: {...}, quantity }] }
export function getOrders() {
  const userId = getCurrentUserId();
  if (!userId) return [];
  try {
    const all = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    return all.filter((o) => o.userId === userId);
  } catch {
    return [];
  }
}

export function createOrder(cartItems) {
  const userId = getCurrentUserId();
  if (!userId) throw new Error('No token found, please log in');
  const orderProducts = cartItems.map((item) => {
    const product = getProductById(item._id) || {
      _id: item._id,
      name: item.name,
      price: item.price,
    };
    return { product, quantity: 1 };
  });
  const order = {
    _id: `order-${Date.now()}`,
    userId,
    products: orderProducts,
    createdAt: new Date().toISOString(),
  };
  let all = [];
  try {
    all = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
  } catch {
    all = [];
  }
  all.push(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(all));
  return order;
}

// --- reviews -----------------------------------------------------------
export function getReviews(productId) {
  try {
    const all = JSON.parse(localStorage.getItem(REVIEWS_KEY)) || {};
    return all[productId] || [];
  } catch {
    return [];
  }
}

export function addReview(productId, { name, rating, comment }) {
  let all = {};
  try {
    all = JSON.parse(localStorage.getItem(REVIEWS_KEY)) || {};
  } catch {
    all = {};
  }
  const review = {
    id: `review-${Date.now()}`,
    name,
    rating,
    comment,
    createdAt: new Date().toISOString(),
  };
  all[productId] = [...(all[productId] || []), review];
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(all));
  return review;
}

// --- contact messages --------------------------------------------------
export function saveMessage(formData) {
  let all = [];
  try {
    all = JSON.parse(localStorage.getItem(MESSAGES_KEY)) || [];
  } catch {
    all = [];
  }
  all.push({ ...formData, createdAt: new Date().toISOString() });
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(all));
  return true;
}
