import "@servicenow/sdk/global";
import { SPPage } from "@servicenow/sdk/core";
import { fccAgentQueryWidget } from "../sp-widget/fcc_agent_query/widget.now";
import { fccFlightBoardWidget } from "../sp-widget/fcc_flight_board/widget.now";
import { fccAiSummaryWidget } from "../sp-widget/fcc_ai_summary/widget.now";
import { fccAgentLauncherWidget } from "../sp-widget/fcc_agent_launcher/widget.now";
import { fccWelcomeWidget } from "../sp-widget/fcc_welcome/widget.now";
import { fccIncidentKpisWidget } from "../sp-widget/fcc_incident_kpis/widget.now";
import { fccDisruptionCostWidget } from "../sp-widget/fcc_disruption_cost/widget.now";

/**
 * Flight Command Center Dashboard Page
 * Layout: Welcome + KPIs + Flight board in main col (8) + AI sidebar (4)
 * Agent Query widget moved to right side above AI Summary
 */
export const fccDashboardPage = SPPage({
  pageId: "fcc2_dashboard",
  title: "Flight Command Center",
  public: true,
  containers: [
    {
      $id: Now.ID["fcc_dash_container"],
      name: "Dashboard",
      width: "container-fluid",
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
                  $id: Now.ID["fcc_welcome_inst"],
                  widget: fccWelcomeWidget,
                  order: 1
                },
                {
                  $id: Now.ID["fcc_incident_kpis_inst"],
                  widget: fccIncidentKpisWidget,
                  order: 2
                },
                {
                  $id: Now.ID["fcc_flight_board_inst"],
                  widget: fccFlightBoardWidget,
                  order: 3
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
                  $id: Now.ID["fcc_agent_query_inst"],
                  widget: fccAgentQueryWidget,
                  order: 2
                },
                {
                  $id: Now.ID["fcc_disruption_cost_inst"],
                  widget: fccDisruptionCostWidget,
                  order: 3
                },
                {
                  $id: Now.ID["fcc_ai_summary_inst"],
                  widget: fccAiSummaryWidget,
                  order: 4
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
