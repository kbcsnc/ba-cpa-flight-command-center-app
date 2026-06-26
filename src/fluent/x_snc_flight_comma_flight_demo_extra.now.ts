import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

/**
 * DEMO DATA: Additional Cathay Pacific Flights — June 20, 2024
 * Expands the disruption scenario with more realistic breadth across the departure board.
 */

// === DELAYED — Baggage handling system crash ===
export const flight_cx450 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx450"],
  data: {
    flight_number: "CX450",
    departure_airport: "HKG",
    arrival_airport: "ICN",
    flight_date: "2024-06-20",
    departure_time: "15:30",
    arrival_time: "20:00",
    terminal: "1",
    gate: "22",
    passenger_count: 215,
    delay_minutes: 70,
    delay_reason: "Baggage handling system crash",
    status: "delayed",
    ai_summary: "BHS conveyor belt control system crashed at Carousel 7. 215 bags staged but unloaded. Maintenance rebooting PLC controllers. ETA 30 min. Passengers boarded but aircraft hold empty.",
    financial_exposure_hkd: 380000
  }
});

// === DELAYED — Gate boarding reader malfunction ===
export const flight_cx110 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx110"],
  data: {
    flight_number: "CX110",
    departure_airport: "HKG",
    arrival_airport: "TPE",
    flight_date: "2024-06-20",
    departure_time: "13:45",
    arrival_time: "15:30",
    terminal: "1",
    gate: "18",
    passenger_count: 180,
    delay_minutes: 45,
    delay_reason: "Gate boarding reader malfunction",
    status: "delayed",
    ai_summary: "Boarding gate reader at Gate 18 rejected all e-boarding passes. Firmware corruption suspected. Portable backup reader deployed at T+20min. Manual verification slowed boarding to 3 pax/min.",
    financial_exposure_hkd: 145000
  }
});

// === DELAYED — Boarding pass printer failure ===
export const flight_cx135 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx135"],
  data: {
    flight_number: "CX135",
    departure_airport: "HKG",
    arrival_airport: "MEL",
    flight_date: "2024-06-20",
    departure_time: "19:30",
    arrival_time: "07:45",
    terminal: "1",
    gate: "60",
    passenger_count: 285,
    delay_minutes: 55,
    delay_reason: "Thermal printer network failure",
    status: "delayed",
    ai_summary: "Thermal boarding pass printers at counters 22-30 lost network connectivity. DHCP lease expiry caused by DCS outage cascade. 285 passengers queued at manual counters. Extra staff deployed.",
    financial_exposure_hkd: 520000
  }
});

// === AT RISK — Crew scheduling system timeout ===
export const flight_cx619 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx619"],
  data: {
    flight_number: "CX619",
    departure_airport: "HKG",
    arrival_airport: "BKK",
    flight_date: "2024-06-20",
    departure_time: "20:15",
    arrival_time: "22:20",
    terminal: "1",
    gate: "38",
    passenger_count: 195,
    delay_minutes: 25,
    delay_reason: "Crew scheduling system timeout",
    status: "at_risk",
    ai_summary: "Crew management system (Jeppesen) timing out when validating duty hours for relief crew. If standby crew cannot be confirmed in 15 min, flight will delay for fresh crew assignment. Currently holding at gate.",
    financial_exposure_hkd: 125000
  }
});

// === AT RISK — Fuel management interface error ===
export const flight_cx260 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx260"],
  data: {
    flight_number: "CX260",
    departure_airport: "HKG",
    arrival_airport: "AMS",
    flight_date: "2024-06-20",
    departure_time: "23:45",
    arrival_time: "06:30",
    terminal: "1",
    gate: "73",
    passenger_count: 310,
    delay_minutes: 10,
    delay_reason: "Fuel management interface error",
    status: "at_risk",
    ai_summary: "Electronic fuel order interface showing mismatch between planned uplift and bowser dispatch. Manual fuel verification in progress. If confirmed within 10 min, on-time departure still possible.",
    financial_exposure_hkd: 75000
  }
});

// === ON TIME — unaffected flights ===
export const flight_cx780 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx780"],
  data: {
    flight_number: "CX780",
    departure_airport: "HKG",
    arrival_airport: "DEL",
    flight_date: "2024-06-20",
    departure_time: "22:30",
    arrival_time: "02:15",
    terminal: "1",
    gate: "55",
    passenger_count: 265,
    delay_minutes: 0,
    status: "on_time",
    ai_summary: "Operating normally. Gate 55 clear of congestion. All systems nominal for departure.",
    financial_exposure_hkd: 0
  }
});

export const flight_cx503 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx503"],
  data: {
    flight_number: "CX503",
    departure_airport: "HKG",
    arrival_airport: "KIX",
    flight_date: "2024-06-20",
    departure_time: "09:15",
    arrival_time: "14:05",
    terminal: "1",
    gate: "12",
    passenger_count: 225,
    delay_minutes: 0,
    status: "on_time",
    ai_summary: "Departed before DCS outage window. All boarding and check-in completed normally.",
    financial_exposure_hkd: 0
  }
});

export const flight_cx920 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx920"],
  data: {
    flight_number: "CX920",
    departure_airport: "HKG",
    arrival_airport: "MNL",
    flight_date: "2024-06-20",
    departure_time: "07:00",
    arrival_time: "09:15",
    terminal: "1",
    gate: "8",
    passenger_count: 195,
    delay_minutes: 0,
    status: "on_time",
    ai_summary: "Early morning departure — unaffected by afternoon IT disruptions.",
    financial_exposure_hkd: 0
  }
});

export const flight_cx334 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx334"],
  data: {
    flight_number: "CX334",
    departure_airport: "HKG",
    arrival_airport: "HND",
    flight_date: "2024-06-20",
    departure_time: "11:00",
    arrival_time: "16:15",
    terminal: "1",
    gate: "30",
    passenger_count: 240,
    delay_minutes: 0,
    status: "on_time",
    ai_summary: "Departed on schedule. Boarding completed prior to DCS disruption onset.",
    financial_exposure_hkd: 0
  }
});

// === RESOLVED — issues fixed, flights departed ===
export const flight_cx416 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx416"],
  data: {
    flight_number: "CX416",
    departure_airport: "HKG",
    arrival_airport: "SFO",
    flight_date: "2024-06-20",
    departure_time: "12:30",
    arrival_time: "09:15",
    terminal: "1",
    gate: "68",
    passenger_count: 300,
    delay_minutes: 25,
    delay_reason: "WiFi access point failure — resolved",
    status: "resolved",
    ai_summary: "Airport WiFi access points at Gate 68 failed causing lounge entertainment system outage. Resolved by AP reboot. 25 min delay to boarding start. Flight departed.",
    financial_exposure_hkd: 15000
  }
});

export const flight_cx872 = Record({
  table: "x_snc_flight_comma_flight",
  $id: Now.ID["cx872"],
  data: {
    flight_number: "CX872",
    departure_airport: "HKG",
    arrival_airport: "PEK",
    flight_date: "2024-06-20",
    departure_time: "10:45",
    arrival_time: "14:15",
    terminal: "1",
    gate: "44",
    passenger_count: 230,
    delay_minutes: 15,
    delay_reason: "FIDS display outage — resolved",
    status: "resolved",
    ai_summary: "Flight Information Display System at gates 40-46 went blank. Display controller rebooted within 15 min. Minor confusion for passengers but no material delay to boarding.",
    financial_exposure_hkd: 5000
  }
});
