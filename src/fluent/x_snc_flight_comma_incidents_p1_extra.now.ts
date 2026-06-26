import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

/**
 * DEMO DATA: Additional P1 Critical Incidents — June 20, 2024
 * High-severity IT failures directly causing flight delays.
 */

// INC13: Runway Lighting Control System Failure (P1)
export const inc_runway_lights = Record({
  $id: Now.ID["inc_runway_lights"],
  table: "incident",
  data: {
    number: "INC0040013",
    active: true,
    short_description: "Runway lighting control system SCADA failure — Runway 07L/25R",
    description: "SCADA controller for runway 07L/25R approach and edge lighting entered fault state at 17:30 HKT. All Category III lighting inoperative. Runway downgraded to CAT I operations only. Affects 4 departures in current queue. NOTAM issued. Electrical maintenance team en route. Redundant controller failed to switch — firmware mismatch between primary and backup detected.",
    impact: 1,
    urgency: 1,
    priority: 1,
    incident_state: 2,
    category: "hardware",
    subcategory: "switch",
    approval: "not requested"
  }
});

// INC14: Air Traffic Management Data Link Outage (P1)
export const inc_atm_datalink = Record({
  $id: Now.ID["inc_atm_datalink"],
  table: "incident",
  data: {
    number: "INC0040014",
    active: true,
    short_description: "ATM datalink interface down — ACARS/CPDLC message relay failure",
    description: "Air Traffic Management datalink relay server crashed at 16:45 HKT. ACARS position reports and CPDLC clearance messages not being relayed to ATC. Aircraft cannot receive digital departure clearances. All departures reverted to voice-only ATC communication — reducing runway throughput by 40%. Server team investigating heap memory exhaustion. Rollback to previous build initiated.",
    impact: 1,
    urgency: 1,
    priority: 1,
    incident_state: 2,
    category: "software",
    subcategory: "operating system",
    approval: "not requested"
  }
});

// INC15: Passenger Reconciliation System Crash (P1)
export const inc_pax_recon = Record({
  $id: Now.ID["inc_pax_recon"],
  table: "incident",
  data: {
    number: "INC0040015",
    active: true,
    short_description: "Passenger reconciliation system crash — cannot verify boarded PAX count",
    description: "Automated passenger reconciliation system (PAX-Recon) crashed at 15:20 HKT with database deadlock. System cannot match boarded passenger count against manifest. Security regulation requires 100% reconciliation before door closure. 3 aircraft holding at gate with doors open until manual headcount completed. Average manual count time: 25 minutes per aircraft.",
    impact: 1,
    urgency: 1,
    priority: 1,
    incident_state: 2,
    category: "software",
    subcategory: "database",
    approval: "not requested"
  }
});
