import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

/**
 * DEMO DATA: P1 Incident Links to Departure Flights
 * Uses hardcoded sys_ids (Now.ID doesn't resolve inside data fields)
 */

const FLIGHT = {
  cx888: "37f8e6a0a65b414a88efbd27f96f11f8",
  cx531: "e8db886dae9842bdb983d58a132b4ede",
  cx173: "87fd66716b134b2c988cda1f41e293b7",
  cx135: "4bebccbaab474b8b9898cbcf373dc2c1",
  cx619: "f724e35905954c41b2b5d4fd88025e39",
  cx260: "fdaca5f0083e4d60ad98e0a8ceed73ba",
  cx450: "6f0a934d710647e1aea2e63e01ccd098"
};

const INC = {
  runway_lights: "e6c0d432eea24942be704c06cfb3b741",
  atm_datalink: "6b1cc97771ed4ca3997c85ce16840c39",
  pax_recon: "6c00bd5d40044794bd17019dcf253724"
};

// Runway lighting failure → CX135 (MEL) and CX260 (AMS)
export const link_cx135_runway = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx135_runway"],
  data: { flight: FLIGHT.cx135, incident: INC.runway_lights, impact_level: "critical" }
});

export const link_cx260_runway = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx260_runway"],
  data: { flight: FLIGHT.cx260, incident: INC.runway_lights, impact_level: "high" }
});

// ATM datalink outage → CX888 (YVR) and CX619 (BKK)
export const link_cx888_atm = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx888_atm"],
  data: { flight: FLIGHT.cx888, incident: INC.atm_datalink, impact_level: "critical" }
});

export const link_cx619_atm = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx619_atm"],
  data: { flight: FLIGHT.cx619, incident: INC.atm_datalink, impact_level: "high" }
});

// PAX reconciliation crash → CX531 (NRT), CX450 (ICN), CX173 (SYD)
export const link_cx531_pax = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx531_pax"],
  data: { flight: FLIGHT.cx531, incident: INC.pax_recon, impact_level: "critical" }
});

export const link_cx450_pax = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx450_pax"],
  data: { flight: FLIGHT.cx450, incident: INC.pax_recon, impact_level: "high" }
});

export const link_cx173_pax = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx173_pax"],
  data: { flight: FLIGHT.cx173, incident: INC.pax_recon, impact_level: "high" }
});
