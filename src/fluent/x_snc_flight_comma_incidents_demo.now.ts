import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

/**
 * DEMO DATA: Aviation IT Incidents — June 20, 2024
 * These incidents represent the IT infrastructure failures that caused the flight disruptions.
 * Story: Core network switch failure triggers DCS outage, cascading to multiple flights.
 *
 * INC1: Core network switch failure (root cause)
 * INC2: Departure Control System (DCS) outage (consequence of INC1)
 * INC3: Mobile check-in app unavailable (consequence of INC2)
 * INC4: SITA ground ops link degradation (separate issue)
 * INC5: Gate management system latency (knock-on from congestion)
 */

// INC1: Core Network Switch Failure — ROOT CAUSE (P1)
export const inc_core_switch = Record({
  $id: Now.ID["inc_core_switch"],
  table: "incident",
  data: {
    number: "INC0040001",
    active: true,
    short_description: "Core network switch failure — HKG Terminal 1 MDF Room B",
    description: "Critical: Core Cisco Nexus 9000 switch in Terminal 1 Main Distribution Frame Room B experienced a cascading port failure at 13:42 HKT. All downstream services including DCS, CUTE workstations, and BRS affected. Redundant path failed to activate due to spanning-tree misconfiguration. Network team on-site. ETA for restoration: 2-3 hours.",
    impact: 1,
    urgency: 1,
    priority: 1,
    incident_state: 2,
    category: "network",
    subcategory: "switch",
    approval: "not requested"
  }
});

// INC2: Departure Control System Outage (P1)
export const inc_dcs_outage = Record({
  $id: Now.ID["inc_dcs_outage"],
  table: "incident",
  data: {
    number: "INC0040002",
    active: true,
    short_description: "Departure Control System (DCS) complete outage — all check-in counters down",
    description: "SITA DCS application is unreachable from all 48 check-in counters and 12 self-service kiosks in Terminal 1. Root cause traced to core switch failure (see parent INC). Manual check-in procedures activated at T+45 min. Passenger processing rate reduced to 30% of normal capacity. Boarding passes being issued manually.",
    impact: 1,
    urgency: 1,
    priority: 1,
    incident_state: 2,
    category: "software",
    subcategory: "operating system",
    approval: "not requested"
  }
});

// INC3: Mobile Check-in App Unavailable (P2)
export const inc_mobile_checkin = Record({
  $id: Now.ID["inc_mobile_checkin"],
  table: "incident",
  data: {
    number: "INC0040003",
    active: true,
    short_description: "Mobile check-in and e-boarding pass service unavailable for HKG departures",
    description: "Cathay Pacific mobile app check-in returns HTTP 503 for all HKG departing flights. Backend API gateway cannot reach DCS integration layer. Passengers receiving 'Service temporarily unavailable' error. Social media complaints escalating. Workaround: directing passengers to physical counters (which are also degraded due to DCS outage).",
    impact: 2,
    urgency: 1,
    priority: 2,
    incident_state: 2,
    category: "software",
    subcategory: "application",
    approval: "not requested"
  }
});

// INC4: SITA Ground Ops Link Degradation (P2)
export const inc_sita_link = Record({
  $id: Now.ID["inc_sita_link"],
  table: "incident",
  data: {
    number: "INC0040004",
    active: true,
    short_description: "SITA Type-B ground operations messaging link degraded — BKK station",
    description: "SITA AFTN/CIDIN messaging link to Bangkok Suvarnabhumi station experiencing 40% packet loss since 20:15 HKT. Weight-and-balance loadsheet transmission failing intermittently. Affects CX756 BKK-HKG departure. SITA NOC investigating — suspected fiber cut on Thailand domestic backbone. Manual loadsheet calculation being prepared as contingency.",
    impact: 2,
    urgency: 2,
    priority: 2,
    incident_state: 2,
    category: "network",
    subcategory: "connection",
    approval: "not requested"
  }
});

// INC5: Gate Management System Latency (P3)
export const inc_gate_mgmt = Record({
  $id: Now.ID["inc_gate_mgmt"],
  table: "incident",
  data: {
    number: "INC0040005",
    active: true,
    short_description: "Gate management system high latency — stand allocation delays at Terminal 1",
    description: "AODB gate management module responding with 8-12 second latency (normal: <500ms). Stand reallocation requests timing out. Likely caused by database connection pool exhaustion due to abnormal query volume from delayed flight replanning. Affects downstream push-back sequencing. Operations team using manual radio coordination as workaround.",
    impact: 2,
    urgency: 2,
    priority: 3,
    incident_state: 2,
    category: "software",
    subcategory: "database",
    approval: "not requested"
  }
});
