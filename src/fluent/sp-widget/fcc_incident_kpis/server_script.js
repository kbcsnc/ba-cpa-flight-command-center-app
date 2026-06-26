(function() {
  data.p1Active = 0;
  data.p2Active = 0;
  data.totalActive = 0;
  data.mttr = '0';
  data.byPriority = [];
  data.byCategory = [];

  try {
    // Get incident sys_ids that are linked to our flights
    var linkedIncidents = [];
    var linkGr = new GlideRecord('x_snc_flight_comma_flight_incident');
    linkGr.query();
    while (linkGr.next()) {
      var incId = linkGr.getValue('incident');
      if (incId && linkedIncidents.indexOf(incId) === -1) {
        linkedIncidents.push(incId);
      }
    }

    if (linkedIncidents.length === 0) {
      return;
    }

    // Query only flight-linked incidents
    var incGr = new GlideRecord('incident');
    incGr.addQuery('sys_id', 'IN', linkedIncidents.join(','));
    incGr.query();

    var priorityCounts = {};
    var categoryCounts = {};
    var activeCount = 0;
    var resolvedCount = 0;

    while (incGr.next()) {
      var isActive = incGr.getValue('active') === '1' || incGr.getValue('active') === 'true';
      var pri = incGr.getValue('priority');
      var priDisplay = incGr.getDisplayValue('priority') || ('Priority ' + pri);
      var cat = incGr.getDisplayValue('category') || 'Other';

      if (isActive) {
        activeCount++;
        if (pri === '1') data.p1Active++;
        if (pri === '2') data.p2Active++;
      } else {
        resolvedCount++;
      }

      // Count by priority (all linked)
      if (!priorityCounts[priDisplay]) priorityCounts[priDisplay] = 0;
      priorityCounts[priDisplay]++;

      // Count by category (all linked)
      if (!categoryCounts[cat]) categoryCounts[cat] = 0;
      categoryCounts[cat]++;
    }

    data.totalActive = activeCount;

    // Build byPriority array
    var priKeys = Object.keys(priorityCounts);
    priKeys.sort();
    for (var i = 0; i < priKeys.length; i++) {
      data.byPriority.push({
        priority: priKeys[i],
        count: priorityCounts[priKeys[i]]
      });
    }

    // Build byCategory array (top 5)
    var catKeys = Object.keys(categoryCounts);
    catKeys.sort(function(a, b) { return categoryCounts[b] - categoryCounts[a]; });
    for (var j = 0; j < Math.min(catKeys.length, 5); j++) {
      data.byCategory.push({
        category: catKeys[j],
        count: categoryCounts[catKeys[j]]
      });
    }

    // MTTR: Calculate from resolved flights' delay_minutes as "Mean Time to Recovery"
    var resolvedFlights = new GlideRecord('x_snc_flight_comma_flight');
    resolvedFlights.addQuery('status', 'resolved');
    resolvedFlights.addQuery('delay_minutes', '>', '0');
    resolvedFlights.query();
    var totalDelayMin = 0;
    var flightCount = 0;
    while (resolvedFlights.next()) {
      var delayMin = parseInt(resolvedFlights.getValue('delay_minutes'), 10) || 0;
      if (delayMin > 0) {
        totalDelayMin += delayMin;
        flightCount++;
      }
    }
    if (flightCount > 0) {
      var avgMin = Math.round(totalDelayMin / flightCount);
      data.mttr = avgMin + ' min';
    } else {
      data.mttr = '< 30 min';
    }
  } catch (e) {
    gs.error('FCC Incident KPIs error: ' + e.message);
  }
})();
