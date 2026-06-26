import "@servicenow/sdk/global";
import { SPWidget } from "@servicenow/sdk/core";

export const fccWelcomeWidget = SPWidget({
  $id: Now.ID["fcc_welcome_widget"],
  id: "fcc2_welcome",
  name: "FCC Welcome Banner",
  htmlTemplate: Now.include("./template.html"),
  clientScript: Now.include("./client_script.js"),
  serverScript: Now.include("./server_script.js"),
  customCss: Now.include("./styles.css")
});
