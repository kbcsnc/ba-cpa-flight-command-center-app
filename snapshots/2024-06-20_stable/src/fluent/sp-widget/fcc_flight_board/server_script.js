(function() {
  data.flights = [];
  data.summary = { total: 0, on_time: 0, delayed: 0, at_risk: 0, resolved: 0 };

  try {
    if (input && input.action === 'refresh') {
      // Same logic — just re-query
    }

    var gr = new GlideRecord('x_snc_flight_comma_flight');
    gr.orderBy('flight_date');
    gr.setLimit(50);
    gr.query();
    while (gr.next()) {
      var status = gr.getValue('status') || 'on_time';
      data.summary.total++;
      if (status === 'on_time') data.summary.on_time++;
      else if (status === 'delayed') data.summary.delayed++;
      else if (status === 'at_risk') data.summary.at_risk++;
      else if (status === 'resolved') data.summary.resolved++;

      data.flights.push({
        sys_id: gr.getUniqueValue(),
        flight_number: gr.getValue('flight_number'),
        departure_airport: gr.getValue('departure_airport'),
        arrival_airport: gr.getValue('arrival_airport'),
        flight_date: gr.getValue('flight_date'),
        departure_time: gr.getValue('departure_time'),
        terminal: gr.getValue('terminal'),
        gate: gr.getValue('gate'),
        passenger_count: gr.getValue('passenger_count'),
        delay_minutes: gr.getValue('delay_minutes') || '0',
        delay_reason: gr.getValue('delay_reason') || '',
        status: status,
        ai_summary: gr.getValue('ai_summary') || '',
        financial_exposure_hkd: gr.getValue('financial_exposure_hkd') || '0'
      });
    }
  } catch (e) {
    gs.error('FCC Flight Board widget error: ' + e.message);
  }
})();
