/**
 * Application route definitions.
 * Centralized to decouple public marketing pages from future dashboard and auth modules.
 */
export const ROUTES = {
  home: "/",
  about: "/#about",
  problem: "/#problem",
  howItWorks: "/#how-it-works",
  features: "/#features",
  impact: "/#impact",
  dashboard: "/dashboard",
  login: "/login",
} as const;

export type RouteKey = keyof typeof ROUTES;

