import "@servicenow/sdk/global";
import { SPPage } from "@servicenow/sdk/core";
import { fccFlightBoardWidget } from "../sp-widget/fcc_flight_board/widget.now";
import { fccAiSummaryWidget } from "../sp-widget/fcc_ai_summary/widget.now";
import { fccAgentLauncherWidget } from "../sp-widget/fcc_agent_launcher/widget.now";

/**
 * Flight Command Center Dashboard Page
 * Layout: Flight board (8 cols) + AI summary + Agent launcher sidebar (4 cols)
 * Virtual Agent SP Widget provides floating chatbot for AI Agent access
 */
export const fccDashboardPage = SPPage({
  pageId: "fcc_dashboard",
  title: "Flight Command Center",
  public: true,
  containers: [
    {
      $id: Now.ID["fcc_dash_container"],
      name: "Dashboard",
      width: "container",
      order: 1,
      rows: [
        {
          $id: Now.ID["fcc_dash_row"],
          order: 1,
          columns: [
            {
              $id: Now.ID["fcc_dash_col_main"],
              size: 8,
              sizeSm: 12,
              instances: [
                {
                  $id: Now.ID["fcc_flight_board_inst"],
                  widget: fccFlightBoardWidget,
                  order: 1
                }
              ]
            },
            {
              $id: Now.ID["fcc_dash_col_side"],
              size: 4,
              sizeSm: 12,
              instances: [
                {
                  $id: Now.ID["fcc_agent_launcher_inst"],
                  widget: fccAgentLauncherWidget,
                  order: 1
                },
                {
                  $id: Now.ID["fcc_ai_summary_inst"],
                  widget: fccAiSummaryWidget,
                  order: 2
                }
              ]
            }
          ]
        }
      ]
    },
    {
      $id: Now.ID["fcc_na_container"],
      name: "Virtual Agent Chat",
      width: "container-fluid",
      order: 2,
      rows: [
        {
          $id: Now.ID["fcc_na_row"],
          order: 1,
          columns: [
            {
              $id: Now.ID["fcc_na_col"],
              size: 12,
              instances: [
                {
                  $id: Now.ID["fcc_na_dialog_inst"],
                  widget: "20c6031e733013004ab2369f2ef6a7c7",
                  widgetParameters: {
                    button_color: "#006564"
                  },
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
