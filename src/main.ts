import { Application } from '#/core/application';

const app = new Application();

app.setupVue();

app.setupThema();

app.setupPWA();

app.mount();
