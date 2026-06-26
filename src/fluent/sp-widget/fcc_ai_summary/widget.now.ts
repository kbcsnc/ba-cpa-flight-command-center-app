import "@servicenow/sdk/global";
import { SPWidget } from "@servicenow/sdk/core";

/**
 * AI Impact Summary Widget — shows delayed/at-risk flights with AI-generated summaries
 * Custom widget required: cross-table aggregation, AI summary display, financial exposure rollup
 */
export const fccAiSummaryWidget = SPWidget({
  $id: Now.ID["fcc_ai_summary_widget"],
  id: "fcc2_ai_summary",
  name: "FCC AI Impact Summary",
  htmlTemplate: Now.include("./template.html"),
  clientScript: Now.include("./client_script.js"),
  serverScript: Now.include("./server_script.js"),
  customCss: Now.include("./styles.css")
});
