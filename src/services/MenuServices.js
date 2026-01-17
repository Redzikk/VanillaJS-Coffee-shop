import API from "./API.js";

export const loadMenu = async () => {
  return await API.fetchMenu();
};

export const getProductById = async (id) => {
  if (app.store.menu == null) {
    app.store.menu = await loadMenu();
  }
  for (let category of app.store.menu) {
    for (let product of category.products) {
      if (product.id == id) {
        return product;
      }
    }
  }
  return null;
};
