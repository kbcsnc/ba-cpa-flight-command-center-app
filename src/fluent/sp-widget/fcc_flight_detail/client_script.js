api.controller = function() {
  var c = this;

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
    return status || '';
  };

  c.goBack = function() {
    window.location.href = '?id=fcc2_dashboard';
  };

  c.viewIncident = function(inc) {
    window.open('/incident.do?sys_id=' + inc.sys_id, '_blank');
  };
};
