export class MenuPage extends HTMLElement {
  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    const template = document.getElementById("menu-page-template");
    this.root.appendChild(template.content.cloneNode(true));
    const styles = document.createElement("style");
    this.root.appendChild(styles);
    const loadCSS = async () => {
      const req = await fetch("/src/components/MenuPage/MenuPage.css");
      const css = await req.text();
      styles.textContent = css;
    };
    loadCSS();
  }

  connectedCallback() {
    window.addEventListener("storemenuchange", () => {
      this.render();
    });
    if (app.store.menu) {
      this.render();
    }
  }

  render() {
    const menu = this.root.querySelector("#menu");
    if (app.store.menu) {
      menu.innerHTML = "";
      for (let category of app.store.menu) {
        const elementCategory = document.createElement("li");
        elementCategory.innerHTML = `
          <h3>${category.name}</h3>
          <ul class='category'>
          </ul>
        `;
        menu.appendChild(elementCategory);
        category.products.forEach((product) => {
          const item = document.createElement("product-item");
          item.dataset.product = JSON.stringify(product);
          elementCategory.querySelector("ul").appendChild(item);
        });
      }
    } else {
      menu.innerHTML = "Loading...";
    }
  }
}
