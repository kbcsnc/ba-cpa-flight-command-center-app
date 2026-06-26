api.controller = function() {
  var c = this;
  c.loading = false;
  c.activeFilter = 'all';
  c.filteredFlights = c.data.flights || [];

  c.getStatusClass = function(status) {
    if (status === 'on_time') return 'label-success';
    if (status === 'delayed') return 'label-danger';
    if (status === 'at_risk') return 'label-warning';
    if (status === 'resolved') return 'label-info';
    return 'label-default';
  };

  c.getStatusLabel = function(status) {
    if (status === 'on_time') return 'On Time';
    if (status === 'delayed') return 'Delayed';
    if (status === 'at_risk') return 'At Risk';
    if (status === 'resolved') return 'Resolved';
    return status;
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

  c.viewFlight = function(flight, $event) {
    $event.stopPropagation();
    window.location.href = '?id=fcc_flight_detail&flight_id=' + flight.sys_id;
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
