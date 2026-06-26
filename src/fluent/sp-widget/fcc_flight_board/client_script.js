api.controller = function() {
  var c = this;
  c.loading = false;
  c.activeFilter = 'all';
  c.filteredFlights = c.data.flights || [];

  c.getStatusClass = function(status) {
    if (status === 'on_time') return 'fcc-status-ontime';
    if (status === 'delayed') return 'fcc-status-delayed';
    if (status === 'at_risk') return 'fcc-status-atrisk';
    if (status === 'resolved') return 'fcc-status-resolved';
    return '';
  };

  c.getStatusLabel = function(status) {
    if (status === 'on_time') return 'On Time';
    if (status === 'delayed') return 'Delayed';
    if (status === 'at_risk') return 'At Risk';
    if (status === 'resolved') return 'Resolved';
    return status;
  };

  c.getIncidentDots = function(count) {
    return new Array(Math.min(count, 5));
  };

  c.filterByStatus = function(status) {
    c.activeFilter = status;
    if (status === 'all') {
      c.filteredFlights = c.data.flights;
    } else {
      c.filteredFlights = c.data.flights.filter(function(f) {
        return f.status === status;
      });
    }
  };

  c.toggleExpand = function(flight) {
    flight._expanded = !flight._expanded;
  };

  c.expandAll = function() {
    c.filteredFlights.forEach(function(f) { f._expanded = true; });
  };

  c.collapseAll = function() {
    c.filteredFlights.forEach(function(f) { f._expanded = false; });
  };

  c.viewFlight = function(flight, $event) {
    $event.stopPropagation();
    window.location.href = '?id=fcc2_flight_detail&flight_id=' + flight.sys_id;
  };

  c.refresh = function() {
    c.loading = true;
    c.server.get({ action: 'refresh' }).then(function(r) {
      c.data = r.data;
      c.filterByStatus(c.activeFilter);
      c.loading = false;
    }, function() {
      c.loading = false;
    });
  };
};
