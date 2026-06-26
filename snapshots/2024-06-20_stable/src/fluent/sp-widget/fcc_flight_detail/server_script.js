(function() {
  var flightId = $sp.getParameter('flight_id');
  data.flight = null;
  data.incidents = [];

  if (!flightId) return;

  var gr = new GlideRecord('x_snc_flight_comma_flight');
  if (gr.get(flightId)) {
    data.flight = {
      sys_id: gr.getUniqueValue(),
      flight_number: gr.getValue('flight_number') || '',
      departure_airport: gr.getValue('departure_airport') || '',
      arrival_airport: gr.getValue('arrival_airport') || '',
      flight_date: gr.getValue('flight_date') || '',
      departure_time: gr.getValue('departure_time') || '',
      arrival_time: gr.getValue('arrival_time') || '',
      terminal: gr.getValue('terminal') || '',
      gate: gr.getValue('gate') || '',
      passenger_count: gr.getValue('passenger_count') || '0',
      delay_minutes: gr.getValue('delay_minutes') || '0',
      delay_reason: gr.getValue('delay_reason') || '',
      status: gr.getValue('status') || 'on_time',
      ai_summary: gr.getValue('ai_summary') || '',
      financial_exposure_hkd: gr.getValue('financial_exposure_hkd') || '0'
    };
  }

  // Get linked incidents safely
  var linkGr = new GlideRecord('x_snc_flight_comma_flight_incident_link');
  linkGr.addQuery('flight', flightId);
  linkGr.query();
  while (linkGr.next()) {
    var incidentId = linkGr.getValue('incident');
    if (!incidentId) continue;

    var incGr = new GlideRecord('incident');
    if (incGr.get(incidentId)) {
      data.incidents.push({
        sys_id: incGr.getUniqueValue(),
        number: incGr.getValue('number') || '',
        short_description: incGr.getValue('short_description') || '',
        priority: incGr.getValue('priority') || '4',
        state: incGr.getDisplayValue('state') || '',
        assigned_to: incGr.getDisplayValue('assigned_to') || 'Unassigned',
        impact_level: linkGr.getValue('impact_level') || 'medium'
      });
    }
  }
})();
