api.controller = function($scope, $sce, $timeout, $interval) {
  var c = this;
  c.flightNumber = '';
  c.loading = false;
  c.pollCount = 0;
  c.maxPolls = 30; // 30 polls x 3s = 90 seconds max wait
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

  c.onKeyPress = function(event) {
    if (event.which === 13 && c.flightNumber && !c.loading) {
      c.retrieveStatus();
    }
  };

  c.retrieveStatus = function() {
    if (!c.flightNumber || c.loading) return;
    c.loading = true;
    c.pollCount = 0;
    c.data.response = '';
    c.data.responseHtml = '';
    c.data.error = '';
    c.data.responseTime = '';
    c.data.status = 'idle';
    _startTimer();

    c.server.get({
      action: 'query_agent',
      flightNumber: c.flightNumber.toUpperCase().trim()
    }).then(function(r) {
      if (r.data.error) {
        c.loading = false;
        _stopTimer();
        c.data.error = r.data.error;
      } else if (r.data.status === 'processing') {
        c.data.requestId = r.data.requestId;
        _pollForResponse();
      } else {
        c.loading = false;
        _stopTimer();
        c.data.error = r.data.error || 'Unexpected response from server.';
      }
    }, function() {
      c.loading = false;
      _stopTimer();
      c.data.error = 'Failed to communicate with server. Please try again.';
    });
  };

  function _pollForResponse() {
    c.pollCount++;
    if (c.pollCount > c.maxPolls) {
      c.loading = false;
      _stopTimer();
      c.data.error = 'Agent is taking longer than expected. The response will appear shortly — try refreshing in a moment.';
      return;
    }

    $timeout(function() {
      c.server.get({
        action: 'poll_response',
        requestId: c.data.requestId
      }).then(function(r) {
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
        } else {
          // Still processing — poll again
          _pollForResponse();
        }
      }, function() {
        c.loading = false;
        _stopTimer();
        c.data.error = 'Lost connection while waiting for agent response.';
      });
    }, 3000); // Poll every 3 seconds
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
