import "@servicenow/sdk/global";
import { SPPage } from "@servicenow/sdk/core";
import { fccDocsWidget } from "../sp-widget/fcc_docs/widget.now";

/**
 * Documentation page for Flight Command Center
 */
export const fccDocsPage = SPPage({
  pageId: "fcc2_docs",
  title: "Documentation",
  public: true,
  containers: [
    {
      $id: Now.ID["fcc_docs_container"],
      name: "Documentation",
      width: "container-fluid",
      order: 1,
      rows: [
        {
          $id: Now.ID["fcc_docs_row"],
          order: 1,
          columns: [
            {
              $id: Now.ID["fcc_docs_col"],
              size: 12,
              instances: [
                {
                  $id: Now.ID["fcc_docs_inst"],
                  widget: fccDocsWidget,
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
