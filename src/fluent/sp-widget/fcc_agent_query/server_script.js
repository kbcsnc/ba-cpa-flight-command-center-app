(function() {
  var AGENT_ID = '2bef3b1957a347f8963ee63723189629';
  data.response = '';
  data.responseHtml = '';
  data.error = '';
  data.responseTime = '';
  data.status = 'idle';
  data.requestId = '';

  if (input && input.action === 'query_agent') {
    var flightNumber = input.flightNumber || '';
    if (!flightNumber) {
      data.error = 'Please enter a flight number.';
      return;
    }

    var requestId = 'REQ' + gs.generateGUID().substring(0, 16);
    var resultSysId = '';
    try {
      var resultGr = new GlideRecord('x_snc_flight_comma_agent_result');
      resultGr.initialize();
      resultGr.setValue('request_id', requestId);
      resultGr.setValue('flight_number', flightNumber);
      resultGr.setValue('status', 'pending');
      resultGr.setValue('requested_by', gs.getUserID());
      resultSysId = resultGr.insert();
    } catch (e) {
      data.error = 'Failed to create request record: ' + e.message;
      return;
    }
    if (!resultSysId) {
      data.error = 'Failed to create agent result record.';
      return;
    }

    var userMessage = 'Use the Get Flight Status tool to look up flight ' + flightNumber + '. For each flight instance found in the Knowledge Graph, provide a one-line summary on its own line. Here are two examples of the format I want:\nStatus: On Time, Dep: HKG 2026-03-21 22:35, Arr: LAX 2026-03-21 12:14, Aircraft: B77W, Pax: 302\nStatus: Delayed (Technical, 120 min), Dep: HKG 2026-03-23 15:30, Arr: LAX 2026-03-23 04:59, Aircraft: A359, Pax: 340\nUse the departure and arrival airport codes, dates, times, aircraft type, and passenger count from whatever the Knowledge Graph returns. Do NOT add any headers, commentary, recommendations, or extra text. Just output the flight summary lines. [request_id: ' + requestId + ']';

    try {
      var runtimeUtil = new sn_aia.AiAgentRuntimeUtil();
      var hasLicense = false;
      try { hasLicense = runtimeUtil.hasValidLicense(); } catch (licErr) {}
      if (!hasLicense) {
        data.status = 'error';
        data.error = 'Now Assist license check failed.';
        return;
      }

      var request = {
        agentId: AGENT_ID,
        objective: userMessage,
        targetRecordId: resultSysId,
        targetTable: 'x_snc_flight_comma_agent_result',
        conversationUser: gs.getUserID()
      };

      var result = runtimeUtil.startAiAgentConversation(request);
      if (result && result.error && result.error.message) {
        data.status = 'error';
        data.error = 'Agent error: ' + result.error.message;
      } else {
        data.status = 'processing';
        data.requestId = requestId;
      }
    } catch (e) {
      data.status = 'error';
      data.error = 'Error invoking AI Agent: ' + e.message;
    }
    return;
  }

  if (input && input.action === 'poll_response') {
    var pollRequestId = input.requestId || '';
    if (!pollRequestId) { data.error = 'No request ID to poll.'; return; }
    try {
      var gr = new GlideRecord('x_snc_flight_comma_agent_result');
      gr.addQuery('request_id', pollRequestId);
      gr.setLimit(1);
      gr.query();
      if (gr.next()) {
        var status = gr.getValue('status') || 'pending';
        if (status === 'complete') {
          data.status = 'complete';
          data.response = gr.getValue('response_text') || 'Agent completed with no response text.';
          data.responseHtml = _formatResponse(data.response);
          data.responseTime = gr.getDisplayValue('completed_at') || new GlideDateTime().getDisplayValue();
        } else if (status === 'error') {
          data.status = 'error';
          data.error = gr.getValue('response_text') || 'Agent execution failed.';
        } else {
          data.status = 'processing';
        }
      } else {
        data.status = 'processing';
      }
    } catch (e) { data.error = 'Error polling results: ' + e.message; }
    return;
  }

  function _formatResponse(text) {
    if (!text) return '';
    var escaped = String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    var lines = escaped.split('\n');
    var html = '';
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;
      if (i > 0 && line.indexOf('Status:') === 0) {
        html += '<br/><br/>';
      }
      html += line + '<br/>';
    }
    return html;
  }
})();
