import "@servicenow/sdk/global";
import { SPPage } from "@servicenow/sdk/core";
import { fccFlightDetailWidget } from "../sp-widget/fcc_flight_detail/widget.now";

/**
 * Flight Detail Page — shows single flight info + linked incidents
 * Navigated to from the flight board by clicking a row
 */
export const fccFlightDetailPage = SPPage({
  pageId: "fcc2_flight_detail",
  title: "Flight Detail",
  public: true,
  containers: [
    {
      $id: Now.ID["fcc_detail_container"],
      name: "Flight Detail",
      width: "container-fluid",
      order: 1,
      rows: [
        {
          $id: Now.ID["fcc_detail_row"],
          order: 1,
          columns: [
            {
              $id: Now.ID["fcc_detail_col"],
              size: 12,
              instances: [
                {
                  $id: Now.ID["fcc_flight_detail_inst"],
                  widget: fccFlightDetailWidget,
                  order: 1
                }
              ]
            }
          ]
        }
      ]
    }
  ]
});
