import { SPTheme } from "@servicenow/sdk/core";

/**
 * Custom Theme for Flight Command Center — Cathay Pacific color tones
 * Uses ServiceNow CSS tokens; hexes fallback to Cathay teal/navy
 */
export const x_snc_flight_comma_cathay_theme = SPTheme({
  $id: Now.ID["cathay_theme"],
  name: "Cathay Pacific Command Center Theme",
  header: "bf5ec2f2cb10120000f8d856634c9c0c", // Stock Header
  fixedHeader: true,
  customCss: `
    // Brand/Cathay Teal & Navy
    $brand-primary: sp-rgb(--now-card_sidebar--primary_teal--background-color, #00828F) !default;
    $brand-primary-dark: sp-rgb(--now-Brand, #003A4D) !default;
    $brand-primary-darker: sp-rgb(--now-color_brand--primary, #0A4D57) !default;
    $brand-primary-light: sp-rgb(--now-highlighted-value--primary_teal--background-color, #81C2C2) !default;
    $brand-primary-lighter: sp-rgb(--now-card_sidebar--tertiary_teal--background-color, #D4F0F0) !default;
    $body-bg: sp-rgb(--now-color_background--primary, #F5F6F7) !default;
    $brand-success: sp-rgb(--now-color_alert--positive-3, #3E8600) !default;
    $brand-warning: sp-rgb(--now-color_alert--warning-3, #B29800) !default;
    $brand-danger: sp-rgb(--now-color_alert--critical-3, #E52239) !default;
    $brand-info: sp-rgb(--now-color_alert--info-3, #007AC9) !default;

    // Navbar Alignment (for Stock Header)
    $navbar-inverse-bg: sp-rgb(--now-card_sidebar--primary_teal--background-color, #00828F) !default;
    $navbar-inverse-link-color: sp-rgb(--now-color_text--primary, #FFFFFF) !default;
    $navbar-inverse-link-hover-color: sp-rgb(--now-color_text--primary, #FFFFFF) !default;
    $navbar-inverse-link-active-color: sp-rgb(--now-color_text--primary, #FFFFFF) !default;
    $navbar-inverse-link-hover-bg: sp-rgb(--now-card_sidebar--tertiary_teal--background-color, #D4F0F0) !default;
    $navbar-inverse-link-active-bg: sp-rgb(--now-color_background--secondary, #F5F6F7);

    // Text
    $text-color: sp-rgb(--now-color_text--primary, #10171A) !default;
    $text-muted: sp-rgb(--now-color_text--tertiary, #37444A) !default;
    $text-primary: sp-rgb(--now-color_text--primary, #10171A);
    $text-secondary: sp-rgb(--now-color_text--secondary, #232E33) !default;
    $link-color: sp-rgb(--now-color--brand-1, #00828F);
    $link-hover-color: sp-rgb(--now-color--brand-2, #00566E);

    // Backgrounds / Borders
    $background-primary: sp-rgb(--now-color_background--primary, #F5F6F7);
    $background-secondary: sp-rgb(--now-color_background--secondary, #FFFFFF);
    $background-tertiary: sp-rgb(--now-card_sidebar--tertiary_teal--background-color, #D4F0F0);
    $border-primary: sp-rgb(--now-color_border--primary, #737F84);
    $border-secondary: sp-rgb(--now-color_border--secondary, #AAB2B6);
    $border-tertiary: sp-rgb(--now-color_border--tertiary, #CFD5D7);

    // Buttons
    $btn-primary-color: sp-rgb(--now-color_text--primary-actionable, #FFFFFF) !default;
    $btn-primary-bg: $brand-primary-dark;
    $btn-primary-border: $brand-primary-dark;
    $btn-default-bg: $background-primary;
    $btn-default-border: $border-tertiary !default;

    // States
    $state-success-bg: sp-rgb(--now-color_alert--positive-0, #C7DCB5) !default;
    $state-warning-bg: sp-rgb(--now-color_alert--warning-0, #ECE5BF) !default;
    $state-danger-bg: sp-rgb(--now-color_alert--critical-0, #F9C8CE) !default;
    $state-info-bg: sp-rgb(--now-color_alert--info-0, #BDDCF1) !default;

    // Panels / Tables / Forms
    $panel-primary-text: $btn-primary-color;
    $panel-border-color: $border-tertiary !default;
    $component-active-bg: $background-secondary;
    $input-border: $border-primary !default;
    $input-border-focus: sp-rgb(--now-color--focus-ring, #359325) !default;
  `
});
