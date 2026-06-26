(function() {
  var AGENT_ID = '2bef3b1957a347f8963ee63723189629';
  data.response = '';
  data.responseHtml = '';
  data.error = '';
  data.responseTime = '';
  data.status = 'idle';
  data.requestId = '';
  data.requestId2 = '';
  data.requestId3 = '';
  data.queryMode = '';

  if (input && input.action === 'query_agent') {
    var queryMode = input.queryMode || 'single';
    var flight1 = input.flight1 || '';
    var flight2 = input.flight2 || '';
    data.queryMode = queryMode;

    if (!flight1) { data.error = 'Please enter a flight number.'; return; }
    if (queryMode === 'compare' && !flight2) { data.error = 'Please enter both flight numbers for comparison.'; return; }

    try {
      var runtimeUtil = new sn_aia.AiAgentRuntimeUtil();
      var hasLicense = false;
      try { hasLicense = runtimeUtil.hasValidLicense(); } catch (licErr) {}
      if (!hasLicense) { data.status = 'error'; data.error = 'Now Assist license check failed.'; return; }
    } catch (e) { data.status = 'error'; data.error = 'Error initializing AI Agent: ' + e.message; return; }

    var formulaInstructions = 'For EACH cost category in the breakdown, show the multiplication formula. Examples:\n' +
      '• Passenger Compensation: 340 pax × $300/pax = $102,000\n' +
      '• Ground Handling Overtime: 2.0 hrs × $450/hr = $900\n' +
      '• Gate / Airport Holding Fee: 8 × $275/15min = $2,200\n' +
      '• Crew Meal Allowance: 14 crew × $25/crew = $350\n' +
      '• APU Fuel Burn: flat = $960\n' +
      'Always show: [quantity] [unit] × $[rate]/[unit] = $[result] or flat = $[amount] for flat charges.\n';

    var multiInstanceNote = '\nIMPORTANT: A flight number may have MULTIPLE instances in the Knowledge Graph (same flight on different dates — some On Time, some Delayed). You MUST calculate disruption cost for the DELAYED or CANCELLED instance(s) only. Ignore any On Time instances. If ALL instances are On Time, report no disruption cost.';

    // Build flight analysis prompt (reused for single and each compare flight)
    function buildFlightPrompt(flightNum, requestId) {
      return 'First, use the Get Flight Status tool to retrieve the full flight details for ' + flightNum + ' from the Knowledge Graph (including delay_minutes, delay_reason, aircraft_type, and passenger_count). ' +
        'If the flight is On Time, report: \'' + flightNum + ' - Status: On Time - No disruption cost applicable.\' and stop. ' +
        'If the flight is Delayed or Cancelled, use those exact retrieved values to call the Analyze Flight Impact tool. ' +
        'Present results in this exact format:\n' +
        flightNum + ' [DEP]-[ARR] | [Status] ([reason], [mins] min) | Pax: [count] | Crew: [crew]\n' +
        'TOTAL: $[total_cost]\n' +
        'Cost Breakdown:\n' +
        formulaInstructions +
        'Notes: [delay reason controllability and liability note]\n' +
        multiInstanceNote + ' [request_id: ' + requestId + ']';
    }

    // FLIGHT 1 — always fire
    var requestId1 = 'REQ' + gs.generateGUID().substring(0, 16);
    var resultSysId1 = _createResultRecord(requestId1, flight1);
    if (!resultSysId1) { data.error = 'Failed to create agent result record.'; return; }

    var msg1 = buildFlightPrompt(flight1, requestId1);
    var ok1 = _invokeAgent(runtimeUtil, msg1, resultSysId1);
    if (!ok1) { data.status = 'error'; data.error = 'Failed to invoke agent for ' + flight1; return; }
    data.requestId = requestId1;

    // FLIGHT 2 — only in compare mode
    if (queryMode === 'compare') {
      var requestId2 = 'REQ' + gs.generateGUID().substring(0, 16);
      var resultSysId2 = _createResultRecord(requestId2, flight2);
      if (!resultSysId2) { data.error = 'Failed to create agent result record for ' + flight2; return; }

      var msg2 = buildFlightPrompt(flight2, requestId2);
      var ok2 = _invokeAgent(runtimeUtil, msg2, resultSysId2);
      if (!ok2) { data.status = 'error'; data.error = 'Failed to invoke agent for ' + flight2; return; }
      data.requestId2 = requestId2;
    }

    data.status = 'processing';
    return;
  }

  // Poll for response(s)
  if (input && input.action === 'poll_response') {
    var pollRequestId = input.requestId || '';
    var pollRequestId2 = input.requestId2 || '';
    var pollRequestId3 = input.requestId3 || '';
    var pollMode = input.queryMode || 'single';

    if (!pollRequestId) { data.error = 'No request ID to poll.'; return; }

    var result1 = _checkResult(pollRequestId);

    if (pollMode === 'single') {
      if (result1.status === 'complete') {
        data.status = 'complete';
        data.response = result1.text;
        data.responseHtml = _formatResponse(result1.text);
        data.responseTime = result1.time;
      } else if (result1.status === 'error') {
        data.status = 'error';
        data.error = result1.text || 'Agent execution failed.';
      } else {
        data.status = 'processing';
      }
      return;
    }

    // Compare mode — three phases
    var result2 = pollRequestId2 ? _checkResult(pollRequestId2) : { status: 'error', text: 'No second request ID' };

    // Phase 1: Wait for both flight analyses
    if (result1.status !== 'complete' || result2.status !== 'complete') {
      if (result1.status === 'error') { data.status = 'error'; data.error = result1.text; }
      else if (result2.status === 'error') { data.status = 'error'; data.error = result2.text; }
      else { data.status = 'processing'; }
      return;
    }

    // Phase 2: Both complete — check if recommendation is already fired
    if (!pollRequestId3) {
      // Fire the THIRD agent call for intelligent recommendation
      var requestId3 = 'REQ' + gs.generateGUID().substring(0, 16);
      var resultSysId3 = _createResultRecord(requestId3, 'RECOMMENDATION');
      if (!resultSysId3) { data.status = 'error'; data.error = 'Failed to create recommendation record.'; return; }

      var recPrompt = 'You are a senior airline operations analyst. Analyze these two flight disruption cost reports and provide an intelligent RECOVERY PRIORITY RECOMMENDATION.\n\n' +
        '--- FLIGHT A ---\n' + result1.text + '\n\n--- FLIGHT B ---\n' + result2.text + '\n\n' +
        'Produce a structured recommendation considering ALL of these factors:\n' +
        '1. FINANCIAL EXPOSURE: Compare total costs. Higher cost = greater urgency.\n' +
        '2. PASSENGER IMPACT: More affected passengers = more rebooking complexity, lounge capacity strain, and reputational risk.\n' +
        '3. DELAY CONTROLLABILITY: Technical/Operational/Ground/Crew = airline-controllable (full compensation liability). Weather/ATC = external (reduced liability). Controllable delays should be prioritized.\n' +
        '4. CASCADING RISK: Widebody long-haul (A359, B77W) delays create downstream crew legality issues, gate conflicts, and connecting passenger misconnects at greater scale than narrowbody short-haul (A321).\n' +
        '5. COST PER PASSENGER: Calculate cost/pax for each flight. Higher cost/pax indicates disproportionate exposure.\n\n' +
        'Format your response EXACTLY as:\n' +
        'PRIORITY: [Flight number] — Recover first\n' +
        'SEVERITY: [Critical/High/Medium/Low]\n' +
        'REASONING:\n' +
        '• [Financial comparison with numbers]\n' +
        '• [Passenger impact analysis]\n' +
        '• [Controllability assessment]\n' +
        '• [Cascading risk evaluation]\n' +
        '• [Cost efficiency comparison: $/pax for each]\n' +
        'ACTIONS:\n' +
        '• [Specific action 1]\n' +
        '• [Specific action 2]\n' +
        '• [Specific action 3]\n' +
        '[request_id: ' + requestId3 + ']';

      try {
        var runtimeUtil3 = new sn_aia.AiAgentRuntimeUtil();
        _invokeAgent(runtimeUtil3, recPrompt, resultSysId3);
      } catch (e) {}

      data.status = 'awaiting_recommendation';
      data.requestId3 = requestId3;
      return;
    }

    // Phase 3: Poll for recommendation
    var result3 = _checkResult(pollRequestId3);
    if (result3.status === 'complete') {
      var combined = '═══ FLIGHT 1 ═══\n' + result1.text + '\n\n═══ FLIGHT 2 ═══\n' + result2.text + '\n\n═══ AI RECOVERY ANALYSIS ═══\n' + result3.text;
      data.status = 'complete';
      data.response = combined;
      data.responseHtml = _formatResponse(combined);
      data.responseTime = result3.time;
    } else if (result3.status === 'error') {
      // Fallback: show flight results without recommendation
      var fallback = '═══ FLIGHT 1 ═══\n' + result1.text + '\n\n═══ FLIGHT 2 ═══\n' + result2.text + '\n\n═══ AI RECOVERY ANALYSIS ═══\nRecommendation generation failed. Review cost breakdowns above to determine recovery priority.';
      data.status = 'complete';
      data.response = fallback;
      data.responseHtml = _formatResponse(fallback);
      data.responseTime = result1.time;
    } else {
      data.status = 'awaiting_recommendation';
      data.requestId3 = pollRequestId3;
    }
    return;
  }

  function _createResultRecord(requestId, flightNumber) {
    try {
      var gr = new GlideRecord('x_snc_flight_comma_agent_result');
      gr.initialize();
      gr.setValue('request_id', requestId);
      gr.setValue('flight_number', flightNumber);
      gr.setValue('status', 'pending');
      gr.setValue('requested_by', gs.getUserID());
      return gr.insert();
    } catch (e) { return ''; }
  }

  function _invokeAgent(runtimeUtil, message, targetRecordId) {
    try {
      var request = {
        agentId: AGENT_ID,
        objective: message,
        targetRecordId: targetRecordId,
        targetTable: 'x_snc_flight_comma_agent_result',
        conversationUser: gs.getUserID()
      };
      var result = runtimeUtil.startAiAgentConversation(request);
      if (result && result.error && result.error.message) return false;
      return true;
    } catch (e) { return false; }
  }

  function _checkResult(requestId) {
    try {
      var gr = new GlideRecord('x_snc_flight_comma_agent_result');
      gr.addQuery('request_id', requestId);
      gr.setLimit(1);
      gr.query();
      if (gr.next()) {
        var s = gr.getValue('status') || 'pending';
        if (s === 'complete') {
          return { status: 'complete', text: gr.getValue('response_text') || 'No response.', time: gr.getDisplayValue('completed_at') || new GlideDateTime().getDisplayValue() };
        } else if (s === 'error') {
          return { status: 'error', text: gr.getValue('response_text') || 'Failed.' };
        }
      }
      return { status: 'pending', text: '' };
    } catch (e) { return { status: 'error', text: e.message }; }
  }

  function _formatResponse(text) {
    if (!text) return '';
    var html = String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n- /g, '<br/>• ')
      .replace(/\n\* /g, '<br/>• ')
      .replace(/\n• /g, '<br/>• ')
      .replace(/\n/g, '<br/>');
    return '<p>' + html + '</p>';
  }
})();
