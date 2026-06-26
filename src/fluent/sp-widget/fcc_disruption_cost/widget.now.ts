import "@servicenow/sdk/global";
import { SPWidget } from "@servicenow/sdk/core";

/**
 * FCC Disruption Impact Widget
 * Allows users to analyze disruption impact for single flights or compare impact between two flights.
 * Uses the same AI Agent invocation pattern as fcc_agent_query.
 */
export const fccDisruptionCostWidget = SPWidget({
  $id: Now.ID["fcc_disruption_cost_widget"],
  id: "fcc_disruption_cost",
  name: "FCC Disruption Impact",
  description: "Analyze disruption impact for flights or compare impact between two flights using the Flight Command Center AI Agent.",
  htmlTemplate: Now.include("./template.html"),
  clientScript: Now.include("./client_script.js"),
  serverScript: Now.include("./server_script.js"),
  customCss: Now.include("./styles.css")
});
