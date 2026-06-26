(function() {
  data.summaries = [];
  data.totalExposure = 0;

  try {
    var gr = new GlideRecord('x_snc_flight_comma_flight');
    gr.addQuery('status', 'IN', 'delayed,at_risk');
    gr.orderByDesc('delay_minutes');
    gr.setLimit(10);
    gr.query();
    while (gr.next()) {
      var exposure = parseFloat(gr.getValue('financial_exposure_hkd')) || 0;
      data.totalExposure += exposure;
      data.summaries.push({
        sys_id: gr.getUniqueValue(),
        flight_number: gr.getValue('flight_number'),
        status: gr.getValue('status'),
        delay_minutes: gr.getValue('delay_minutes') || '0',
        ai_summary: gr.getValue('ai_summary') || 'No summary available.',
        financial_exposure_hkd: exposure
      });
    }
  } catch (e) {
    gs.error('FCC AI Summary widget error: ' + e.message);
  }
})();
