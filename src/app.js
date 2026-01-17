import Store from "./services/Store.js";
import { loadMenu } from "./services/MenuServices.js";
import Router from "./services/Router.js";
import { MenuPage } from "./components/MenuPage/MenuPage.js";
import { DetailsPage } from "./components/DetailsPage/DetailsPage.js";
import { OrderPage } from "./components/OrderPage/OrderPage.js";
import { ProductItem } from "./components/ProductItem/ProductItem.js";
import { CartItem } from "./components/CartItem/CartItem.js";

window.app = {};
app.store = Store;
app.router = Router;

customElements.define("menu-page", MenuPage);
customElements.define("details-page", DetailsPage);
customElements.define("order-page", OrderPage);
customElements.define("cart-item", CartItem);
customElements.define("product-item", ProductItem);

window.addEventListener("DOMContentLoaded", async () => {
  app.store.menu = await loadMenu();
  app.router.init();
});

window.addEventListener("storecartchange", (e) => {
  const badge = document.getElementById("badge");
  const qty = app.store.cart.reduce((acc, item) => acc + item.quantity, 0);
  badge.textContent = qty;
  badge.hidden = qty === 0;
});
