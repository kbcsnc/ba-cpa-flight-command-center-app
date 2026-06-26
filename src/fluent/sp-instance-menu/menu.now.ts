import "@servicenow/sdk/global";
import { SPMenu } from "@servicenow/sdk/core";
import { fccDashboardPage } from "../sp-page/dashboard.now";
import { fccDocsPage } from "../sp-page/docs.now";

/**
 * Navigation menu for Flight Command Center portal
 */
export const fccMenu = SPMenu({
  $id: Now.ID["fcc_menu"],
  title: "Flight Command Center Menu",
  widget: "5ef595c1cb12020000f8d856634c9c6e", // Header Menu widget
  items: [
    {
      $id: Now.ID["fcc_menu_dashboard"],
      type: "page",
      label: "Dashboard",
      page: fccDashboardPage,
      glyph: "dashboard",
      order: 100
    },
    {
      $id: Now.ID["fcc_menu_docs"],
      type: "page",
      label: "Documentation",
      page: fccDocsPage,
      glyph: "book-open",
      order: 200
    }
  ]
});
