const Routes = {
  "/": (params = {}) => {
    const element = document.createElement("menu-page");
    return element;
  },
  "/order": (params = {}) => {
    const element = document.createElement("order-page");
    return element;
  },
  "/details": (params) => {
    const element = document.createElement("details-page");
    const id = params.get("id");
    element.dataset.id = id;
    return element;
  },
};

const switchPage = (newElement) => {
  const mainSection = document.querySelector("main");
  if (mainSection.children[0]) {
    mainSection.children[0].remove();
  }
  mainSection.appendChild(newElement);
};

const extractRouteFromParams = (route) => {
  let params = null;
  let path = route;
  if (route.includes("?")) {
    const splittedRoute = route.split("?");
    path = splittedRoute[0];
    params = new URLSearchParams(splittedRoute[1]);
  }
  return [path, params];
};

const Router = {
  init: () => {
    document.querySelectorAll("a.navlink").forEach((link) =>
      link.addEventListener("click", (e) => {
        e.preventDefault();
        Router.go(link.getAttribute("href"));
        return;
      })
    );
    window.addEventListener("popstate", (e) => {
      Router.go(history.state.route, false);
    });
    Router.go(location.pathname);
  },
  go: (route, addToHistory = true) => {
    const [path, params] = extractRouteFromParams(route);
    const pageElement = Routes[path]?.(params);
    if (!pageElement) {
      // 404 ?
      return;
    }
    if (addToHistory) {
      history.pushState({ route }, null, route);
    }
    switchPage(pageElement);
    window.scrollX = 0;
    window.scrollY = 0;
  },
};

export default Router;
