import { Table, ReferenceColumn, StringColumn } from "@servicenow/sdk/core";

/**
 * Many-to-many relationship table for Flights and IT Incidents
 * Links Flight records to out-of-box Incident records
*/
export const x_snc_flight_comma_flight_incident = Table({
  name: "x_snc_flight_comma_flight_incident",
  label: "Flight Incident Link",
  schema: {
    flight: ReferenceColumn({ label: "Flight", referenceTable: "x_snc_flight_comma_flight", mandatory: true }),
    incident: ReferenceColumn({ label: "Incident", referenceTable: "incident", mandatory: true }),
    impact_level: StringColumn({ label: "Impact Level", maxLength: 20, defaultValue: "medium" })
  },
  actions: ["create", "read", "update", "delete"],
  accessible_from: "public",
  allow_web_service_access: true,
  audit: true
});
