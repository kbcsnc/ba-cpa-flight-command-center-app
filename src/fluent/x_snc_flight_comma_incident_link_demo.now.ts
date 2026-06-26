import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

/**
 * DEMO DATA: Flight ↔ Incident Links
 * Uses hardcoded sys_ids from keys.ts (Now.ID doesn't resolve inside data fields)
 */

// Flight sys_ids (from keys.ts)
const FLIGHT = {
  cx888: "37f8e6a0a65b414a88efbd27f96f11f8",
  cx531: "e8db886dae9842bdb983d58a132b4ede",
  cx173: "87fd66716b134b2c988cda1f41e293b7",
  cx756: "05a9840984b448619cf814383f8b2c62",
  cx382: "c8e0ef214a61427a84cb6b816439c7a0"
};

// Incident sys_ids (from keys.ts)
const INC = {
  core_switch: "c4be6f9a7f52438db73b344d156b8661",
  dcs_outage: "f0af902b47a843c8be5529fb15f12317",
  mobile_checkin: "0c98f06c0e904dd2aeba89afa3288eae",
  sita_link: "d3f26114fa40416ea22849637a5e27db",
  gate_mgmt: "f1ca60b82a7d491a955c0b400b4eef52"
};

// === CX888 (HKG→YVR, delayed 135 min) — 3 linked incidents ===
export const link_cx888_inc1 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx888_inc1"],
  data: { flight: FLIGHT.cx888, incident: INC.core_switch, impact_level: "critical" }
});

export const link_cx888_inc2 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx888_inc2"],
  data: { flight: FLIGHT.cx888, incident: INC.dcs_outage, impact_level: "critical" }
});

export const link_cx888_inc3 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx888_inc3"],
  data: { flight: FLIGHT.cx888, incident: INC.mobile_checkin, impact_level: "high" }
});

// === CX531 (HKG→NRT, delayed 85 min) — 2 linked incidents ===
export const link_cx531_inc1 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx531_inc1"],
  data: { flight: FLIGHT.cx531, incident: INC.dcs_outage, impact_level: "high" }
});

export const link_cx531_inc2 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx531_inc2"],
  data: { flight: FLIGHT.cx531, incident: INC.mobile_checkin, impact_level: "medium" }
});

// === CX173 (HKG→SYD, delayed 60 min) — 1 linked incident ===
export const link_cx173_inc1 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx173_inc1"],
  data: { flight: FLIGHT.cx173, incident: INC.dcs_outage, impact_level: "medium" }
});

// === CX756 (BKK→HKG, at_risk) — 1 linked incident ===
export const link_cx756_inc1 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx756_inc1"],
  data: { flight: FLIGHT.cx756, incident: INC.sita_link, impact_level: "high" }
});

// === CX382 (HKG→PVG, at_risk) — 1 linked incident ===
export const link_cx382_inc1 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx382_inc1"],
  data: { flight: FLIGHT.cx382, incident: INC.gate_mgmt, impact_level: "medium" }
});
