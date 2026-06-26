import { Table, DecimalColumn, StringColumn } from "@servicenow/sdk/core";

/**
 * Configuration table for cost calculation settings in Flight Command Center
 */
export const x_snc_flight_comma_config = Table({
  name: "x_snc_flight_comma_config",
  label: "Flight Command Center Config",
  schema: {
    cost_per_passenger_minute_hkd: DecimalColumn({ label: "Cost Per Passenger-Minute (HKD$)", mandatory: true, default: 1.0 }),
    financial_formula: StringColumn({ label: "Financial Formula", maxLength: 200, default: "PassengerCount * DelayMinutes * CostPerPassengerMinute" }),
    currency_code: StringColumn({ label: "Currency Code", default: "HKD$", maxLength: 6 })
  },
  actions: ["create", "read", "update", "delete"],
  accessible_from: "public",
  allow_web_service_access: true,
  audit: true
});
