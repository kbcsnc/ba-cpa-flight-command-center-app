import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

/**
 * DEMO DATA: Additional Aviation IT Incidents — June 20, 2024
 * Extends the incident set with more variety and includes RESOLVED incidents (for MTTR calc).
 */

// INC6: Baggage Handling System Crash (P1)
export const inc_bhs_crash = Record({
  $id: Now.ID["inc_bhs_crash"],
  table: "incident",
  data: {
    number: "INC0040006",
    active: true,
    short_description: "Baggage handling system crash — Carousel 7 conveyor PLC failure",
    description: "Programmable Logic Controller for Carousel 7 outbound conveyor entered fault state at 14:55 HKT. All bags staged on belt stopped moving. Affects CX450 ICN departure. Maintenance dispatched with replacement controller board. Manual baggage handling via tug activated but at 40% throughput.",
    impact: 1,
    urgency: 1,
    priority: 1,
    incident_state: 2,
    category: "hardware",
    subcategory: "disk",
    approval: "not requested"
  }
});

// INC7: Gate Boarding Reader Malfunction (P2)
export const inc_gate_reader = Record({
  $id: Now.ID["inc_gate_reader"],
  table: "incident",
  data: {
    number: "INC0040007",
    active: true,
    short_description: "Gate 18 boarding reader firmware corruption — e-pass rejection",
    description: "Gate 18 automated boarding reader rejecting all QR and barcode boarding passes since 13:20 HKT. Firmware checksum mismatch detected. Device requires full firmware reflash. Portable backup scanner deployed. Boarding rate reduced from 25 pax/min to 3 pax/min.",
    impact: 2,
    urgency: 1,
    priority: 2,
    incident_state: 2,
    category: "hardware",
    subcategory: "peripheral",
    approval: "not requested"
  }
});

// INC8: Crew Scheduling System Timeout (P2)
export const inc_crew_system = Record({
  $id: Now.ID["inc_crew_system"],
  table: "incident",
  data: {
    number: "INC0040008",
    active: true,
    short_description: "Jeppesen crew management system — duty hour validation timeout",
    description: "Crew scheduling system (Jeppesen FliteDeck) returning HTTP 504 timeout on duty-hour validation API calls since 19:45 HKT. Cannot confirm standby crew availability for evening flights. Vendor contacted. Database connection pool suspected exhausted due to re-planning queries from earlier disruptions.",
    impact: 2,
    urgency: 2,
    priority: 2,
    incident_state: 2,
    category: "software",
    subcategory: "application",
    approval: "not requested"
  }
});

// INC9: Thermal Printer Network Failure (P3)
export const inc_printer_network = Record({
  $id: Now.ID["inc_printer_network"],
  table: "incident",
  data: {
    number: "INC0040009",
    active: true,
    short_description: "Thermal boarding pass printers offline — counters 22-30 DHCP failure",
    description: "9 thermal boarding pass printers at check-in counters 22-30 lost network connectivity at 18:50 HKT. DHCP lease renewal failed — traced to DCS network segment congestion. Printers need manual IP configuration or DHCP server restart. Passengers redirected to self-service kiosks (which are also degraded).",
    impact: 2,
    urgency: 2,
    priority: 3,
    incident_state: 2,
    category: "network",
    subcategory: "connection",
    approval: "not requested"
  }
});

// INC10: Fuel Management Interface Error (P3)
export const inc_fuel_interface = Record({
  $id: Now.ID["inc_fuel_interface"],
  table: "incident",
  data: {
    number: "INC0040010",
    active: true,
    short_description: "Electronic fuel order interface — planned vs dispatched mismatch",
    description: "Fuel management system showing discrepancy between flight plan fuel order (78,500 kg) and bowser dispatch confirmation (72,100 kg) for CX260 AMS. API integration between fuel planning and dispatch systems returning stale cached values. Manual reconciliation in progress with fueling supervisor.",
    impact: 2,
    urgency: 2,
    priority: 3,
    incident_state: 2,
    category: "software",
    subcategory: "application",
    approval: "not requested"
  }
});

// INC11: WiFi Access Point Failure — RESOLVED (P3)
export const inc_wifi_ap = Record({
  $id: Now.ID["inc_wifi_ap"],
  table: "incident",
  data: {
    number: "INC0040011",
    active: false,
    short_description: "Airport WiFi access points failed at Gate 68 lounge area",
    description: "Three Cisco Meraki access points at Gate 68 premium lounge went offline at 11:50 HKT. Affected lounge entertainment system and passenger connectivity. Root cause: PoE switch port flapping. Resolved by hard reset of PoE switch at 12:15 HKT. Service restored in 25 minutes.",
    impact: 3,
    urgency: 3,
    priority: 3,
    incident_state: 6,
    category: "network",
    subcategory: "wireless",
    opened_at: "2024-06-20 11:50:00",
    resolved_at: "2024-06-20 12:15:00",
    approval: "not requested"
  }
});

// INC12: FIDS Display Controller Reboot — RESOLVED (P2)
export const inc_fids_display = Record({
  $id: Now.ID["inc_fids_display"],
  table: "incident",
  data: {
    number: "INC0040012",
    active: false,
    short_description: "Flight Information Display System blank — gates 40-46 display controller crash",
    description: "FIDS display controller serving gates 40-46 crashed with memory overflow at 10:20 HKT. All 14 screens went blank. Controller auto-rebooted but required manual service restart. Restored at 10:35 HKT. Passengers temporarily unable to view gate/status information. Ground staff used PA announcements.",
    impact: 2,
    urgency: 2,
    priority: 2,
    incident_state: 6,
    category: "hardware",
    subcategory: "monitor",
    opened_at: "2024-06-20 10:20:00",
    resolved_at: "2024-06-20 10:35:00",
    approval: "not requested"
  }
});
