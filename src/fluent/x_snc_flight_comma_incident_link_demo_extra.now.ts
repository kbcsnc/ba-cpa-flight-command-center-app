import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

/**
 * DEMO DATA: Additional Flight ↔ Incident Links
 * Uses hardcoded sys_ids (Now.ID doesn't resolve inside data fields)
 */

const FLIGHT = {
  cx450: "6f0a934d710647e1aea2e63e01ccd098",
  cx110: "c5f4bce8050348f487e957a66c4165bc",
  cx135: "4bebccbaab474b8b9898cbcf373dc2c1",
  cx619: "f724e35905954c41b2b5d4fd88025e39",
  cx260: "fdaca5f0083e4d60ad98e0a8ceed73ba",
  cx416: "522b3d3241ef48d3b2e8f80524ba92f0",
  cx872: "14a4cd23aa414c309abe5c302b66fcf6"
};

const INC = {
  bhs_crash: "4ec2f16df0c74181a0c4d57bfbc308cb",
  gate_reader: "e1725f18010b4391b001be30c4afea6d",
  crew_system: "6cd6f4c567a8491aa7fe24e29a0c8a51",
  printer_network: "b17d7f226535449db0cd6573ea4b769e",
  dcs_outage: "f0af902b47a843c8be5529fb15f12317",
  fuel_interface: "e151eee598ff46909d0e00f4f05dfaea",
  wifi_ap: "6e7f5e5413794f0dbc003d4b9a752519",
  fids_display: "663595ad66204886be2cccbb837e743c"
};

// CX450 (delayed — BHS crash)
export const link_cx450_inc1 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx450_inc1"],
  data: { flight: FLIGHT.cx450, incident: INC.bhs_crash, impact_level: "critical" }
});

// CX110 (delayed — gate reader malfunction)
export const link_cx110_inc1 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx110_inc1"],
  data: { flight: FLIGHT.cx110, incident: INC.gate_reader, impact_level: "high" }
});

// CX135 (delayed — printer network + DCS cascade)
export const link_cx135_inc1 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx135_inc1"],
  data: { flight: FLIGHT.cx135, incident: INC.printer_network, impact_level: "high" }
});

export const link_cx135_inc2 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx135_inc2"],
  data: { flight: FLIGHT.cx135, incident: INC.dcs_outage, impact_level: "medium" }
});

// CX619 (at_risk — crew scheduling system)
export const link_cx619_inc1 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx619_inc1"],
  data: { flight: FLIGHT.cx619, incident: INC.crew_system, impact_level: "high" }
});

// CX260 (at_risk — fuel interface)
export const link_cx260_inc1 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx260_inc1"],
  data: { flight: FLIGHT.cx260, incident: INC.fuel_interface, impact_level: "medium" }
});

// CX416 (resolved — WiFi AP failure)
export const link_cx416_inc1 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx416_inc1"],
  data: { flight: FLIGHT.cx416, incident: INC.wifi_ap, impact_level: "low" }
});

// CX872 (resolved — FIDS display)
export const link_cx872_inc1 = Record({
  table: "x_snc_flight_comma_flight_incident",
  $id: Now.ID["link_cx872_inc1"],
  data: { flight: FLIGHT.cx872, incident: INC.fids_display, impact_level: "medium" }
});
