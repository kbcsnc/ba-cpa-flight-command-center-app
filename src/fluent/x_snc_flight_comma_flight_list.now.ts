import { List, default_view } from "@servicenow/sdk/core";

/**
 * Default list view for the Flight table
 * Columns shown when viewing the flight list in platform UI
 */
export const flightList = List({
  table: "x_snc_flight_comma_flight",
  view: default_view,
  columns: [
    { element: "ai_summary", position: 0 },
    { element: "arrival_airport", position: 1 },
    { element: "arrival_time", position: 2 },
    { element: "delay_minutes", position: 3 },
    { element: "delay_reason", position: 4 },
    { element: "departure_airport", position: 5 },
    { element: "departure_time", position: 6 },
    { element: "financial_exposure_hkd", position: 7 },
    { element: "flight_date", position: 8 },
    { element: "flight_number", position: 9 }
  ]
});
