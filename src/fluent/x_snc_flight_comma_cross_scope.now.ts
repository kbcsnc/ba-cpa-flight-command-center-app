import "@servicenow/sdk/global";
import { CrossScopePrivilege } from "@servicenow/sdk/core";

/**
 * Cross-scope privilege to allow reading from the incident table (global scope).
 * Required by the AI Agent tools and flight-incident link queries.
 */
export const incidentReadPrivilege = CrossScopePrivilege({
  $id: Now.ID["incident_read_privilege"],
  status: "allowed",
  operation: "read",
  targetName: "incident",
  targetScope: "global",
  targetType: "sys_db_object"
});

/**
 * Cross-scope privilege to allow creating incident records (global scope).
 * Required for demo data — creating aviation-themed IT incidents.
 */
export const incidentCreatePrivilege = CrossScopePrivilege({
  $id: Now.ID["incident_create_privilege"],
  status: "allowed",
  operation: "create",
  targetName: "incident",
  targetScope: "global",
  targetType: "sys_db_object"
});
