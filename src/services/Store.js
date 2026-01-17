const Store = {
  /**
   * states:
   * null -> we don't have menu yet
   * already loaded ->
   * Represents a single product in a menu category.
   * @typedef {Object} Product
   * @property {number} id - Unique product identifier.
   * @property {string} name - Display name of the product.
   * @property {number} price - Product price in the selected currency.
   * @property {string} description - Detailed product description.
   * @property {string} image - Image filename or asset path.
   */

  /**
   * Represents a menu category with a list of products.
   * @typedef {Object} MenuCategory
   * @property {string} name - Name of the category (e.g., "HOT COFFEE").
   * @property {Product[]} products - Products belonging to this category.
   */

  /**
   * @type {MenuCategory | null}
   */
  menu: null,
  cart: [],
};

const proxiedStore = new Proxy(Store, {
  set(target, prop, value) {
    target[prop] = value;
    if (prop == "menu") {
      window.dispatchEvent(new Event("storemenuchange"));
    }
    if (prop == "cart") {
      window.dispatchEvent(new Event("storecartchange"));
    }
    return true;
  },
});

export default proxiedStore;
