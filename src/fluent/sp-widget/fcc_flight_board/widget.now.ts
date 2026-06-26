import "@servicenow/sdk/global";
import { SPWidget } from "@servicenow/sdk/core";

/**
 * Flight Status Board Widget — main dashboard widget for Flight Command Center
 * Shows KPIs (total, on_time, delayed, at_risk) + flight table with live refresh
 * Custom widget required: cross-table aggregation, domain-specific display, refresh capability
 */
export const fccFlightBoardWidget = SPWidget({
  $id: Now.ID["fcc_flight_board_widget"],
  id: "fcc2_flight_board",
  name: "FCC Flight Status Board",
  htmlTemplate: Now.include("./template.html"),
  clientScript: Now.include("./client_script.js"),
  serverScript: Now.include("./server_script.js"),
  customCss: Now.include("./styles.css")
});
