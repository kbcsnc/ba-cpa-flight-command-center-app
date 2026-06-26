api.controller = function() {
  var c = this;
  c.loading = false;

  c.refresh = function() {
    c.loading = true;
    c.server.get({ action: 'refresh' }).then(function(r) {
      c.data = r.data;
      c.loading = false;
    }, function() {
      c.loading = false;
    });
  };
};
