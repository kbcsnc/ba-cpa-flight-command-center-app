api.controller = function() {
  var c = this;

  c.drillP1 = function() {
    window.open('/incident_list.do?sysparm_query=priority=1^active=true', '_blank');
  };
  c.drillP2 = function() {
    window.open('/incident_list.do?sysparm_query=priority=2^active=true', '_blank');
  };
  c.drillAll = function() {
    window.open('/incident_list.do?sysparm_query=active=true', '_blank');
  };

  // Calculate max for bar widths
  c.getBarWidth = function(count) {
    var max = 0;
    c.data.byPriority.forEach(function(p) { if (p.count > max) max = p.count; });
    return max > 0 ? Math.round((count / max) * 100) : 0;
  };
};
