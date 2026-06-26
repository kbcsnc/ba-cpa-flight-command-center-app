import "@servicenow/sdk/global";
import { SPWidget } from "@servicenow/sdk/core";

/**
 * FCC AI Agent Query Widget
 * Allows users to query the Flight Command Center AI Agent directly from the portal.
 * Demonstrates programmatic invocation of an AI Agent from a Service Portal widget.
 */
export const fccAgentQueryWidget = SPWidget({
  $id: Now.ID["fcc_agent_query_widget"],
  id: "fcc_agent_query",
  name: "FCC AI Agent Query",
  description: "Query the Flight Command Center AI Agent for flight status. Demonstrates direct AI Agent invocation from a portal widget via the sn_aia API and Knowledge Graph.",
  htmlTemplate: Now.include("./template.html"),
  clientScript: Now.include("./client_script.js"),
  serverScript: Now.include("./server_script.js"),
  customCss: Now.include("./styles.css")
});
