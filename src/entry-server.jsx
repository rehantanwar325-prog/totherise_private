import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { ROUTES, NOT_FOUND_ROUTE, getRoute, buildHead, CONTENT_UPDATED } from './seo/routes.js';

export function render(url) {
  const route = getRoute(url);
  const path = route ? route.path : NOT_FOUND_ROUTE.path;
  return renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>
  );
}

export function headFor(url) {
  const route = getRoute(url);
  return buildHead(route || NOT_FOUND_ROUTE);
}

export function getRoutes() {
  return ROUTES;
}

export function getNotFoundRoute() {
  return NOT_FOUND_ROUTE;
}

export function getContentUpdated() {
  return CONTENT_UPDATED;
}
