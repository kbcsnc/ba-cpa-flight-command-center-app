import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

/**
 * DEMO DATA: Cathay Pacific Flight Operations — June 20, 2024
 * Story: A core network switch failure at HKG airport impacts the Departure Control System (DCS),
 * causing cascading delays across multiple flights. The mobile check-in outage is the primary driver.
 * Secondary impact from SITA ground ops link failure affecting BKK arrivals.
 */

// === ON-TIME FLIGHTS (unaffected) ===
export const flight_cx251 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx251"],
  data: {
    flight_number: "CX251",
    departure_airport: "HKG",
    arrival_airport: "LHR",
    flight_date: "2024-06-20",
    departure_time: "10:10",
    arrival_time: "16:25",
    terminal: "1",
    gate: "24",
    passenger_count: 288,
    delay_minutes: 0,
    status: "on_time",
    ai_summary: "No disruptions. Flight departed on schedule. All systems nominal.",
    financial_exposure_hkd: 0
  }
});

export const flight_cx905 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx905"],
  data: {
    flight_number: "CX905",
    departure_airport: "HKG",
    arrival_airport: "SIN",
    flight_date: "2024-06-20",
    departure_time: "08:30",
    arrival_time: "12:35",
    terminal: "1",
    gate: "15",
    passenger_count: 210,
    delay_minutes: 0,
    status: "on_time",
    ai_summary: "Operating normally. Departed before DCS outage window.",
    financial_exposure_hkd: 0
  }
});

// === DELAYED FLIGHTS (primary impact — DCS/check-in outage) ===
export const flight_cx888 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx888"],
  data: {
    flight_number: "CX888",
    departure_airport: "HKG",
    arrival_airport: "YVR",
    flight_date: "2024-06-20",
    departure_time: "16:00",
    arrival_time: "12:45",
    terminal: "1",
    gate: "65",
    passenger_count: 320,
    delay_minutes: 135,
    delay_reason: "Departure Control System outage",
    status: "delayed",
    ai_summary: "CRITICAL: DCS outage prevented boarding for 135 min. 320 pax affected. Manual check-in activated at T+45min. Crew duty time at risk. Compensation claims expected for EU-ticketed connecting passengers.",
    financial_exposure_hkd: 1250000
  }
});

export const flight_cx531 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx531"],
  data: {
    flight_number: "CX531",
    departure_airport: "HKG",
    arrival_airport: "NRT",
    flight_date: "2024-06-20",
    departure_time: "14:20",
    arrival_time: "19:45",
    terminal: "1",
    gate: "35",
    passenger_count: 245,
    delay_minutes: 85,
    delay_reason: "Departure Control System outage",
    status: "delayed",
    ai_summary: "DCS outage caused 85-min delay. Boarding started with manual process. 23 connecting passengers missed NRT→domestic transfers. Rebooking in progress.",
    financial_exposure_hkd: 620000
  }
});

export const flight_cx173 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx173"],
  data: {
    flight_number: "CX173",
    departure_airport: "HKG",
    arrival_airport: "SYD",
    flight_date: "2024-06-20",
    departure_time: "17:15",
    arrival_time: "05:20",
    terminal: "1",
    gate: "71",
    passenger_count: 295,
    delay_minutes: 60,
    delay_reason: "Departure Control System outage",
    status: "delayed",
    ai_summary: "DCS restored during boarding. 60-min delay but departure confirmed. Monitoring crew duty hours — still within limits. 12 premium passengers offered lounge credit.",
    financial_exposure_hkd: 450000
  }
});

// === AT-RISK FLIGHTS (secondary impact — SITA ground ops) ===
export const flight_cx756 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx756"],
  data: {
    flight_number: "CX756",
    departure_airport: "BKK",
    arrival_airport: "HKG",
    flight_date: "2024-06-20",
    departure_time: "21:50",
    arrival_time: "01:05",
    terminal: "2",
    gate: "G3",
    passenger_count: 190,
    delay_minutes: 15,
    delay_reason: "SITA ground ops link degradation",
    status: "at_risk",
    ai_summary: "SITA ground ops connection intermittent. Weight-and-balance calculation delayed. If link not restored in 20 min, manual loadsheet required — adding 30+ min delay. Gate hold active.",
    financial_exposure_hkd: 185000
  }
});

export const flight_cx382 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx382"],
  data: {
    flight_number: "CX382",
    departure_airport: "HKG",
    arrival_airport: "PVG",
    flight_date: "2024-06-20",
    departure_time: "18:00",
    arrival_time: "20:30",
    terminal: "1",
    gate: "42",
    passenger_count: 175,
    delay_minutes: 20,
    delay_reason: "Knock-on effect from DCS outage",
    status: "at_risk",
    ai_summary: "Gate congestion from delayed CX888 push-back. CX382 holding at stand. Expected departure delay 20-40 min depending on taxiway clearance.",
    financial_exposure_hkd: 95000
  }
});

// === RESOLVED FLIGHTS ===
export const flight_cx841 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx841"],
  data: {
    flight_number: "CX841",
    departure_airport: "JFK",
    arrival_airport: "HKG",
    flight_date: "2024-06-20",
    departure_time: "09:00",
    arrival_time: "14:30",
    terminal: "4",
    gate: "28",
    passenger_count: 250,
    delay_minutes: 10,
    delay_reason: "IT firewall policy update",
    status: "resolved",
    ai_summary: "Firewall policy update at JFK station briefly blocked DCS sync. Resolved within 10 min via emergency change. No material passenger impact.",
    financial_exposure_hkd: 2500
  }
});

export const flight_cx290 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx290"],
  data: {
    flight_number: "CX290",
    departure_airport: "HKG",
    arrival_airport: "FCO",
    flight_date: "2024-06-20",
    departure_time: "11:45",
    arrival_time: "18:30",
    terminal: "1",
    gate: "51",
    passenger_count: 260,
    delay_minutes: 5,
    delay_reason: "Brief network latency",
    status: "resolved",
    ai_summary: "Momentary network latency affected e-gate processing. Resolved in 5 min. No operational impact.",
    financial_exposure_hkd: 0
  }
});
