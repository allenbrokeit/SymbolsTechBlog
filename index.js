import { create } from 'smbls';
import * as app from './symbols/index.js';

const appObj = app.default || app;

create({
  routes: appObj.pages,
  state: appObj.state
}, {
  ...appObj,
  key: 'app',
  router: {
    initRouter: true,
    injectRouterInLinkComponent: true,
    popState: true
  }
});