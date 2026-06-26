(function() {
  data.summary = '';
  data.totalExposure = 0;
  data.totalPax = 0;
  data.incidentCount = 0;
  data.highestRisk = 'None';

  try {
    var gr = new GlideRecord('x_snc_flight_comma_flight');
    gr.addQuery('status', 'IN', 'delayed,at_risk');
    gr.orderByDesc('financial_exposure_hkd');
    gr.setLimit(20);
    gr.query();
    var flightCount = 0;
    var highestFlight = '';
    while (gr.next()) {
      var exposure = parseFloat(gr.getValue('financial_exposure_hkd')) || 0;
      var pax = parseInt(gr.getValue('passenger_count'), 10) || 0;
      data.totalExposure += exposure;
      data.totalPax += pax;
      flightCount++;
      if (!highestFlight && exposure > 0) {
        highestFlight = gr.getValue('flight_number') + ' (HKD $' + Math.round(exposure).toLocaleString() + ')';
      }
    }
    data.highestRisk = highestFlight || 'None';

    // Count linked incidents
    var incGa = new GlideAggregate('x_snc_flight_comma_flight_incident');
    incGa.addAggregate('COUNT');
    incGa.query();
    if (incGa.next()) {
      data.incidentCount = parseInt(incGa.getAggregate('COUNT'), 10) || 0;
    }

    // Build narrative summary
    if (flightCount > 0) {
      data.summary = flightCount + ' flight' + (flightCount > 1 ? 's' : '') + ' currently impacted by IT incidents. Total exposure HKD $' + Math.round(data.totalExposure).toLocaleString() + ' across ' + data.totalPax + ' affected passengers. Primary cause: Departure Control System outage at HKG.';
    } else {
      data.summary = 'All flights operating normally. No active disruptions detected.';
    }
  } catch (e) {
    data.summary = 'Unable to generate summary.';
    gs.error('FCC AI Summary widget error: ' + e.message);
  }
})();
