import "@servicenow/sdk/global";
import { SPWidget } from "@servicenow/sdk/core";

export const fccDocsWidget = SPWidget({
  $id: Now.ID["fcc_docs_widget"],
  id: "fcc2_docs",
  name: "FCC Documentation",
  htmlTemplate: Now.include("./template.html"),
  clientScript: Now.include("./client_script.js"),
  serverScript: Now.include("./server_script.js"),
  customCss: Now.include("./styles.css"),
});
