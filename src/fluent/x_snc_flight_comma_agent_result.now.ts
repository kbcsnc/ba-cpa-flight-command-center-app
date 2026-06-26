import "@servicenow/sdk/global";
import { Table, StringColumn, ReferenceColumn, DateTimeColumn } from "@servicenow/sdk/core";

/**
 * Agent Result table — stores output from AI Agent invocations.
 * The widget creates a "pending" record, passes the request_id to the agent,
 * and the agent's "Store Response" tool writes the result back here.
 * The widget then polls this table for the completed response.
 */
export const x_snc_flight_comma_agent_result = Table({
  name: "x_snc_flight_comma_agent_result",
  label: "Agent Result",
  display: "request_id",
  accessible_from: "public",
  actions: ["create", "read", "update", "delete"],
  allow_web_service_access: true,
  schema: {
    request_id: StringColumn({
      label: "Request ID",
      maxLength: 40,
      mandatory: true
    }),
    flight_number: StringColumn({
      label: "Flight Number",
      maxLength: 10
    }),
    status: StringColumn({
      label: "Status",
      maxLength: 20,
      default: "pending",
      choices: {
        pending: { label: "Pending", sequence: 0 },
        complete: { label: "Complete", sequence: 1 },
        error: { label: "Error", sequence: 2 }
      },
      dropdown: "dropdown_with_none"
    }),
    response_text: StringColumn({
      label: "Response Text",
      maxLength: 8000
    }),
    requested_by: ReferenceColumn({
      label: "Requested By",
      referenceTable: "sys_user"
    }),
    completed_at: DateTimeColumn({
      label: "Completed At"
    })
  }
});
