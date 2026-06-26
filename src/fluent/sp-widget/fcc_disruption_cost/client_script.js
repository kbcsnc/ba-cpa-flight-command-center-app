api.controller = function($scope, $sce, $timeout, $interval) {
  var c = this;
  c.mode = 'single';
  c.flightNumber = '';
  c.flight1 = '';
  c.flight2 = '';
  c.loading = false;
  c.pollCount = 0;
  c.maxPolls = 60;
  c._requestId2 = '';
  c._requestId3 = '';
  c._queryMode = 'single';
  c.elapsedMs = 0;
  var _timerInterval = null;

  function _startTimer() {
    c.elapsedMs = 0;
    _stopTimer();
    _timerInterval = $interval(function() {
      c.elapsedMs += 100;
    }, 100);
  }

  function _stopTimer() {
    if (_timerInterval) {
      $interval.cancel(_timerInterval);
      _timerInterval = null;
    }
  }

  c.setMode = function(mode) {
    if (c.loading) return;
    c.mode = mode;
    c.data.response = '';
    c.data.responseHtml = '';
    c.data.error = '';
    c.data.responseTime = '';
  };

  c.onKeyPress = function(event) {
    if (event.which === 13 && !c.loading) {
      if (c.mode === 'single' && c.flightNumber) {
        c.calculateCost();
      } else if (c.mode === 'compare' && c.flight1 && c.flight2) {
        c.compareCosts();
      }
    }
  };

  c.calculateCost = function() {
    if (!c.flightNumber || c.loading) return;
    _startQuery('single', c.flightNumber.toUpperCase().trim(), '');
  };

  c.compareCosts = function() {
    if (!c.flight1 || !c.flight2 || c.loading) return;
    _startQuery('compare', c.flight1.toUpperCase().trim(), c.flight2.toUpperCase().trim());
  };

  function _startQuery(mode, flight1, flight2) {
    c.loading = true;
    c.pollCount = 0;
    c._queryMode = mode;
    c._requestId2 = '';
    c._requestId3 = '';
    c.data.response = '';
    c.data.responseHtml = '';
    c.data.error = '';
    c.data.responseTime = '';
    c.data.status = 'idle';
    _startTimer();

    var params = {
      action: 'query_agent',
      queryMode: mode,
      flight1: flight1,
      flight2: flight2
    };

    c.server.get(params).then(function(r) {
      if (r.data.error) {
        c.loading = false;
        _stopTimer();
        c.data.error = r.data.error;
      } else if (r.data.status === 'processing') {
        c.data.requestId = r.data.requestId;
        c._requestId2 = r.data.requestId2 || '';
        _pollForResponse();
      } else {
        c.loading = false;
        _stopTimer();
        c.data.error = r.data.error || 'Unexpected response.';
      }
    }, function() {
      c.loading = false;
      _stopTimer();
      c.data.error = 'Failed to communicate with server.';
    });
  }

  function _pollForResponse() {
    c.pollCount++;
    if (c.pollCount > c.maxPolls) {
      c.loading = false;
      _stopTimer();
      c.data.error = 'Agent is taking longer than expected. Please try again.';
      return;
    }
    $timeout(function() {
      var pollParams = {
        action: 'poll_response',
        requestId: c.data.requestId,
        requestId2: c._requestId2,
        requestId3: c._requestId3,
        queryMode: c._queryMode
      };
      c.server.get(pollParams).then(function(r) {
        if (r.data.status === 'complete') {
          c.loading = false;
          _stopTimer();
          c.data.response = r.data.response;
          c.data.responseHtml = $sce.trustAsHtml(r.data.responseHtml);
          c.data.responseTime = r.data.responseTime;
        } else if (r.data.status === 'error') {
          c.loading = false;
          _stopTimer();
          c.data.error = r.data.error || 'Agent execution failed.';
        } else if (r.data.status === 'awaiting_recommendation') {
          // Third agent call fired — store requestId3 and keep polling
          c._requestId3 = r.data.requestId3 || c._requestId3;
          _pollForResponse();
        } else {
          _pollForResponse();
        }
      }, function() {
        c.loading = false;
        _stopTimer();
        c.data.error = 'Lost connection while polling for results.';
      });
    }, 3000);
  }

  c.formatTimer = function() {
    var totalSec = c.elapsedMs / 1000;
    if (totalSec < 60) {
      return totalSec.toFixed(1) + 's';
    }
    var mins = Math.floor(totalSec / 60);
    var secs = (totalSec % 60).toFixed(1);
    if (parseFloat(secs) < 10) secs = '0' + secs;
    return mins + 'm ' + secs + 's';
  };

  $scope.$on('$destroy', function() {
    _stopTimer();
  });
};
