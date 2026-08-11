// Client-Side Router for AgriGuard AI

export class Router {
  constructor(routes, onRouteChange) {
    this.routes = routes;
    this.onRouteChange = onRouteChange;
    this.init();
  }

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('load', () => this.handleRoute());
  }

  getCurrentRoute() {
    const hash = window.location.hash.slice(1) || '/';
    return hash.split('?')[0]; // strip query string if any
  }

  navigate(path) {
    window.location.hash = path;
  }

  handleRoute() {
    const path = this.getCurrentRoute();
    if (this.onRouteChange) {
      this.onRouteChange(path);
    }
  }
}
