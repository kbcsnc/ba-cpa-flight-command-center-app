import "@servicenow/sdk/global";
import { ServicePortal } from "@servicenow/sdk/core";
import { fccDashboardPage } from "../sp-page/dashboard.now";
import { fccMenu } from "../sp-instance-menu/menu.now";
import { x_snc_flight_comma_cathay_theme } from "../sp-theme/cathay_theme.now";

/**
 * Flight Command Center Service Portal — Cathay Pacific branding
 * Custom theme, stock header, structured home/dashboard/pages
 * Uses OOTB login and 404 pages for routing; custom pages/widgets follow
 */
export const x_snc_flight_comma_portal = ServicePortal({
  $id: Now.ID["x_snc_flight_comma_portal"],
  title: "Flight Command Center Portal",
  urlSuffix: "flight_command_center",
  theme: x_snc_flight_comma_cathay_theme,
  mainMenu: fccMenu,
  homePage: fccDashboardPage,
  loginPage: "6995a144cb11120000f8d856634c9c25",
  notFoundPage: "3c2c9063cb11020000f8d856634c9c1f"
});
