import "@servicenow/sdk/global";
import { SPWidget } from "@servicenow/sdk/core";

export const fccIncidentKpisWidget = SPWidget({
  $id: Now.ID["fcc_incident_kpis_widget"],
  id: "fcc2_incident_kpis",
  name: "FCC IT Incident KPIs",
  htmlTemplate: Now.include("./template.html"),
  clientScript: Now.include("./client_script.js"),
  serverScript: Now.include("./server_script.js"),
  customCss: Now.include("./styles.css")
});
