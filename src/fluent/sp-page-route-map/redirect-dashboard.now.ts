import "@servicenow/sdk/global";
import { SPPageRouteMap } from "@servicenow/sdk/core";

/**
 * Redirects the old fcc_dashboard page to the new fcc2_dashboard page.
 * This ensures users visiting /flight_command_center see the updated content.
 * Scoped to the old portal (fbaae35ba38b44eaa22126ecbe2a047b).
 */
export const fccDashboardRedirect = SPPageRouteMap({
  $id: Now.ID["fcc_dashboard_redirect"],
  routeFromPage: "7b8646675e47471681e8f900830c3b51",
  routeToPage: "c11b1abecd6242deaecdc1123fc69bc2",
  shortDescription: "Redirect old FCC dashboard to new dashboard with updated widgets",
  portals: ["fbaae35ba38b44eaa22126ecbe2a047b"],
  order: 1,
  active: true
});
