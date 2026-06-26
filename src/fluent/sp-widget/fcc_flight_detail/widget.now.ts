import "@servicenow/sdk/global";
import { SPWidget } from "@servicenow/sdk/core";

export const fccFlightDetailWidget = SPWidget({
  $id: Now.ID["fcc_flight_detail_widget"],
  id: "fcc2_flight_detail",
  name: "FCC Flight Detail",
  htmlTemplate: Now.include("./template.html"),
  clientScript: Now.include("./client_script.js"),
  serverScript: Now.include("./server_script.js"),
  customCss: Now.include("./styles.css")
});
