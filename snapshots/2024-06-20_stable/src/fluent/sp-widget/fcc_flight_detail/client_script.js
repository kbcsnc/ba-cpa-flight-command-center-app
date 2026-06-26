api.controller = function() {
  var c = this;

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

  c.getImpactClass = function(level) {
    if (level === 'critical') return 'label-danger';
    if (level === 'high') return 'label-warning';
    if (level === 'medium') return 'label-info';
    return 'label-default';
  };

  c.getPriorityLabel = function(p) {
    var map = { '1': 'Critical', '2': 'High', '3': 'Moderate', '4': 'Low', '5': 'Planning' };
    return map[p] || p;
  };

  c.goBack = function() {
    window.location.href = '?id=fcc_dashboard';
  };

  c.viewIncident = function(inc) {
    window.open('/nav_to.do?uri=incident.do?sys_id=' + inc.sys_id, '_blank');
  };
};
