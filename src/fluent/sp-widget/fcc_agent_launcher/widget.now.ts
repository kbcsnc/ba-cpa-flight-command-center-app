import "@servicenow/sdk/global";
import { SPWidget } from "@servicenow/sdk/core";

/**
 * AI Agent Launcher Widget — provides direct access to the Flight Command Center Agent
 * via Agent Playground. Replaces the non-functional VA widget with a proper agent link.
 * Custom widget required: agent-specific launch logic, sample prompts, branded experience.
 */
export const fccAgentLauncherWidget = SPWidget({
  $id: Now.ID["fcc_agent_launcher_widget"],
  id: "fcc2_agent_launcher",
  name: "FCC AI Agent Launcher",
  htmlTemplate: Now.include("./template.html"),
  clientScript: Now.include("./client_script.js"),
  serverScript: Now.include("./server_script.js"),
  customCss: Now.include("./styles.css")
});
