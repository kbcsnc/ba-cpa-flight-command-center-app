import { Table, StringColumn, IntegerColumn, DateColumn, MultiLineTextColumn, DecimalColumn } from "@servicenow/sdk/core";

/**
 * Flight Table Schema for Cathay Pacific Flight Command Center
 * Fields for operational status, scheduling, passenger count, financial exposure, summary, etc.
*/
export const x_snc_flight_comma_flight = Table({
  name: "x_snc_flight_comma_flight",
  label: "Flight",
  schema: {
    flight_number: StringColumn({ label: "Flight Number", mandatory: true, maxLength: 10 }),
    departure_airport: StringColumn({ label: "Departure Airport", mandatory: true, maxLength: 5 }),
    arrival_airport: StringColumn({ label: "Arrival Airport", mandatory: true, maxLength: 5 }),
    flight_date: DateColumn({ label: "Flight Date", mandatory: true }),
    departure_time: StringColumn({ label: "Departure Time", maxLength: 10 }),
    arrival_time: StringColumn({ label: "Arrival Time", maxLength: 10 }),
    terminal: StringColumn({ label: "Terminal", maxLength: 5 }),
    gate: StringColumn({ label: "Gate", maxLength: 5 }),
    passenger_count: IntegerColumn({ label: "Passenger Count", mandatory: true, min: 0 }),
    delay_minutes: IntegerColumn({ label: "Delay Minutes", min: 0 }),
    delay_reason: StringColumn({ label: "Delay Reason", maxLength: 80 }),
    status: StringColumn({ label: "Status", choices: {
        on_time: { label: "On Time", sequence: 0 },
        delayed: { label: "Delayed", sequence: 1 },
        at_risk: { label: "At Risk", sequence: 2 },
        departed: { label: "Departed", sequence: 3 },
        resolved: { label: "Resolved", sequence: 4 }
      }, dropdown: "dropdown_with_none" }),
    ai_summary: MultiLineTextColumn({ label: "AI Summary" }),
    financial_exposure_hkd: DecimalColumn({ label: "Financial Exposure (HKD$)", maxLength: 16, mandatory: false })
  },
  actions: ["create", "read", "update", "delete"],
  accessible_from: "public",
  allow_web_service_access: true,
  audit: true
});
