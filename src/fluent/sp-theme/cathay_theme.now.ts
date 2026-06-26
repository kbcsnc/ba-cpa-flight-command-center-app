import "@servicenow/sdk/global";
import { SPTheme } from "@servicenow/sdk/core";

export const x_snc_flight_comma_cathay_theme = SPTheme({
  $id: Now.ID["cathay_theme"],
  name: "Cathay Pacific Command Center Theme",
  header: "bf5ec2f2cb10120000f8d856634c9c0c",
  fixedHeader: true,
  customCss: `
    // Command Center Dark Theme — enlarged fonts + full-width
    $font-size-base: 16px !default;
    $font-size-large: 20px !default;
    $font-size-small: 14px !default;

    $brand-primary: #e6b800 !default;
    $brand-primary-dark: #1a1a2e !default;
    $brand-primary-darker: #0f1629 !default;
    $brand-primary-light: #e6b800 !default;
    $brand-primary-lighter: #16213e !default;
    $body-bg: #0f1629 !default;
    $brand-success: #4ade80 !default;
    $brand-warning: #f59e0b !default;
    $brand-danger: #ef4444 !default;
    $brand-info: #60a5fa !default;

    // Navbar
    $navbar-inverse-bg: #1a1a2e !default;
    $navbar-inverse-link-color: rgba(255,255,255,0.85) !default;
    $navbar-inverse-link-hover-color: #e6b800 !default;
    $navbar-inverse-link-active-color: #e6b800 !default;
    $navbar-inverse-link-hover-bg: rgba(230,184,0,0.1) !default;
    $navbar-inverse-link-active-bg: rgba(230,184,0,0.05);
    $navbar-inverse-brand-color: #e6b800 !default;

    // Text
    $text-color: rgba(255,255,255,0.85) !default;
    $text-muted: rgba(255,255,255,0.5) !default;
    $text-primary: #ffffff;
    $text-secondary: rgba(255,255,255,0.7) !default;
    $link-color: #e6b800;
    $link-hover-color: #d4a800;

    // Backgrounds / Borders
    $background-primary: #0f1629;
    $background-secondary: #1a1a2e;
    $background-tertiary: #16213e;
    $border-primary: rgba(255,255,255,0.1);
    $border-secondary: rgba(255,255,255,0.08);
    $border-tertiary: rgba(255,255,255,0.05);

    // Panels
    $panel-bg: #1a1a2e !default;
    $panel-default-heading-bg: #16213e !default;
    $panel-default-border: rgba(255,255,255,0.08) !default;
    $panel-default-text: rgba(255,255,255,0.85) !default;

    // Buttons
    $btn-primary-color: #1a1a2e !default;
    $btn-primary-bg: #e6b800;
    $btn-primary-border: #e6b800;
    $btn-default-bg: #16213e;
    $btn-default-color: rgba(255,255,255,0.85) !default;
    $btn-default-border: rgba(255,255,255,0.1) !default;

    // Full-width page background + fluid layout
    body { background: #0f1629 !important; font-size: 16px; }
    .sp-page-root { background: #0f1629 !important; }
    .container-fluid { padding-left: 32px; padding-right: 32px; }
    .container { max-width: 100%; padding-left: 32px; padding-right: 32px; }

    // Navbar logo + title text — hide logo, style portal name directly
    .navbar-brand img { display: none !important; width: 0 !important; height: 0 !important; margin: 0 !important; padding: 0 !important; }
    .navbar-brand { font-size: 18px !important; font-weight: 700 !important; color: #e6b800 !important; padding: 15px !important; line-height: 20px !important; white-space: nowrap !important; max-width: none !important; overflow: visible !important; text-overflow: unset !important; width: auto !important; }
    .navbar-header { max-width: none !important; width: auto !important; overflow: visible !important; }
    .navbar-brand:hover { color: #d4a800 !important; text-decoration: none !important; }

    // Footer bar
    .footer-content { background: #0a0f1d; border-top: 1px solid rgba(230,184,0,0.15); padding: 14px 32px; display: flex; align-items: center; justify-content: space-between; font-size: 13px; color: rgba(255,255,255,0.4); }
    .footer-content .footer-left { display: flex; align-items: center; gap: 12px; }
    .footer-content .footer-right { font-size: 12px; color: rgba(255,255,255,0.3); }

    // Rendered footer via ::after on page wrapper
    .sp-page-root::after {
      content: 'Flight IT Command Center  •  Powered by ServiceNow Build Agent  •  Crazy hard-work prompting by KB';
      display: block;
      background: #0a0f1d;
      border-top: 1px solid rgba(230,184,0,0.15);
      padding: 16px 32px;
      font-size: 13px;
      color: rgba(255,255,255,0.35);
      text-align: center;
      letter-spacing: 0.5px;
    }
  `
});
