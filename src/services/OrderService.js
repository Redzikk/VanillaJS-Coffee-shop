import { getProductById } from "./MenuServices.js";

export const addToCart = async (id) => {
  const product = await getProductById(id);
  const result = app.store.cart.filter((product) => product.id == id);

  if (result.length == 1) {
    app.store.cart = app.store.cart.map((p) =>
      p.id == id ? { ...p, quantity: p.quantity + 1 } : p
    );
  } else {
    app.store.cart = [...app.store.cart, { ...product, quantity: 1 }];
  }
};

export const removeFromCart = (id) => {
  app.store.cart = app.store.cart.filter((p) => p.id != id);
};
