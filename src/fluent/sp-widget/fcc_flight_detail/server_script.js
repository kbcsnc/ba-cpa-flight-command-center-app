(function() {
  var flightId = $sp.getParameter('flight_id');
  data.flight = null;
  data.incidents = [];

  if (!flightId) return;

  try {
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
        passenger_count: parseInt(gr.getValue('passenger_count'), 10) || 0,
        delay_minutes: parseInt(gr.getValue('delay_minutes'), 10) || 0,
        delay_reason: gr.getValue('delay_reason') || '',
        status: gr.getValue('status') || 'on_time',
        ai_summary: gr.getValue('ai_summary') || '',
        financial_exposure_hkd: parseInt(gr.getValue('financial_exposure_hkd'), 10) || 0
      };

      // Get linked incidents for this flight
      var linkGr = new GlideRecord('x_snc_flight_comma_flight_incident');
      linkGr.addQuery('flight', flightId);
      linkGr.setLimit(20);
      linkGr.query();

      // If no links found, try finding another copy of same flight that has links
      if (!linkGr.hasNext()) {
        var flightNum = gr.getValue('flight_number');
        var altGr = new GlideRecord('x_snc_flight_comma_flight');
        altGr.addQuery('flight_number', flightNum);
        altGr.addQuery('sys_id', '!=', flightId);
        altGr.setLimit(5);
        altGr.query();
        while (altGr.next()) {
          var altId = altGr.getUniqueValue();
          var testLink = new GlideRecord('x_snc_flight_comma_flight_incident');
          testLink.addQuery('flight', altId);
          testLink.setLimit(1);
          testLink.query();
          if (testLink.hasNext()) {
            // Found the copy with links — use it
            linkGr = new GlideRecord('x_snc_flight_comma_flight_incident');
            linkGr.addQuery('flight', altId);
            linkGr.setLimit(20);
            linkGr.query();
            break;
          }
        }
      }

      while (linkGr.next()) {
        var incidentId = linkGr.getValue('incident');
        if (!incidentId) continue;
        var incGr = new GlideRecord('incident');
        if (incGr.get(incidentId)) {
          data.incidents.push({
            sys_id: incGr.getUniqueValue(),
            number: incGr.getValue('number') || '',
            short_description: incGr.getValue('short_description') || '',
            priority: incGr.getDisplayValue('priority') || '4 - Low',
            state: incGr.getDisplayValue('state') || '',
            assigned_to: incGr.getDisplayValue('assigned_to') || 'Unassigned',
            impact_level: linkGr.getValue('impact_level') || 'medium',
            opened_at: incGr.getDisplayValue('opened_at') || ''
          });
        }
      }
    }
  } catch (e) {
    gs.error('FCC Flight Detail widget error: ' + e.message);
  }
})();
