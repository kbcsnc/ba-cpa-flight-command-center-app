(function() {
  data.flights = [];
  data.summary = { total: 0, on_time: 0, delayed: 0, at_risk: 0, resolved: 0 };

  try {
    if (input && input.action === 'refresh') {
      // Same logic — just re-query
    }

    var seen = {}; // Track flight_numbers to deduplicate
    var gr = new GlideRecord('x_snc_flight_comma_flight');
    gr.orderBy('departure_time');
    gr.setLimit(50);
    gr.query();
    while (gr.next()) {
      var flightNum = gr.getValue('flight_number') || '';
      // Skip duplicate flight_numbers (from repeated installs)
      if (seen[flightNum]) continue;
      seen[flightNum] = true;

      var status = gr.getValue('status') || 'on_time';
      var flightId = gr.getUniqueValue();
      data.summary.total++;
      if (status === 'on_time') data.summary.on_time++;
      else if (status === 'delayed') data.summary.delayed++;
      else if (status === 'at_risk') data.summary.at_risk++;
      else if (status === 'resolved') data.summary.resolved++;

      // Count linked incidents
      var incCount = 0;
      var incGa = new GlideAggregate('x_snc_flight_comma_flight_incident');
      incGa.addQuery('flight', flightId);
      incGa.addAggregate('COUNT');
      incGa.query();
      if (incGa.next()) {
        incCount = parseInt(incGa.getAggregate('COUNT'), 10) || 0;
      }

      // If this copy has no incidents, check if another copy does
      if (incCount === 0) {
        var altGr = new GlideRecord('x_snc_flight_comma_flight');
        altGr.addQuery('flight_number', flightNum);
        altGr.addQuery('sys_id', '!=', flightId);
        altGr.setLimit(5);
        altGr.query();
        while (altGr.next()) {
          var altId = altGr.getUniqueValue();
          var altGa = new GlideAggregate('x_snc_flight_comma_flight_incident');
          altGa.addQuery('flight', altId);
          altGa.addAggregate('COUNT');
          altGa.query();
          if (altGa.next()) {
            var altCount = parseInt(altGa.getAggregate('COUNT'), 10) || 0;
            if (altCount > 0) {
              flightId = altId; // Use the copy that has incident links
              incCount = altCount;
              break;
            }
          }
        }
      }

      data.flights.push({
        sys_id: flightId,
        flight_number: flightNum,
        departure_airport: gr.getValue('departure_airport'),
        arrival_airport: gr.getValue('arrival_airport'),
        flight_date: gr.getValue('flight_date'),
        departure_time: gr.getValue('departure_time'),
        arrival_time: gr.getValue('arrival_time') || '',
        terminal: gr.getValue('terminal'),
        gate: gr.getValue('gate'),
        passenger_count: gr.getValue('passenger_count'),
        delay_minutes: gr.getValue('delay_minutes') || '0',
        delay_reason: gr.getValue('delay_reason') || '',
        status: status,
        ai_summary: gr.getValue('ai_summary') || '',
        financial_exposure_hkd: gr.getValue('financial_exposure_hkd') || '0',
        incident_count: incCount
      });
    }
  } catch (e) {
    gs.error('FCC Flight Board widget error: ' + e.message);
  }
})();
