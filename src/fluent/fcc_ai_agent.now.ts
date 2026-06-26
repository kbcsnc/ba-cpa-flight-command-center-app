import '@servicenow/sdk/global'
import { AiAgent } from '@servicenow/sdk/core'

export const fccAgent = AiAgent({
    $id: '2bef3b1957a347f8963ee63723189629',
    name: 'Flight Command Center Agent',
    description:
        'Flight Command Center AI agent leverages the CPA Flights Zero Copy Connector Knowledge Graph to provide real-time flight status lookups, IT incident impact analysis, financial exposure summaries, passenger compensation estimates, and route risk assessments for Cathay Pacific flight operations.',
    agentRole:
        'You are the Cathay Pacific Flight Command Center AI specialist. You retrieve flight data from the Knowledge Graph via the Get Flight Status tool. You can also analyze financial impact using delay cost rates data, look up linked IT incidents, estimate passenger compensation liability, and assess route-level risk patterns. You serve Duty Managers, Airport Operations Leads, and IT Operations teams.',
    recordType: 'custom',
    active: true,
    runAsUser: '',
    securityAcl: { $id: Now.ID['fcc_ai_agent_acl'], type: 'Any authenticated user' },
    processingMessage: 'Querying flight operations knowledge graph...',
    postProcessingMessage: 'Flight analysis complete.',
    versionDetails: [
        {
            name: 'V2',
            number: 2,
            state: 'published',
            instructions: `Step 1: Understand the User's Request.
- Determine what the user needs: flight status, financial exposure, incident details, passenger compensation, route risk, or an overview.
- If unclear, ask the user to clarify.
- IMPORTANT: Check if the user's message contains a request_id (format: REQ followed by digits and hex characters). If present, you MUST use the "Store Agent Response" tool at the end to write your response back.

Step 2: Query the Knowledge Graph for Flight Data.
- Use "Get Flight Status" tool with a natural language query.
- Examples: "List all flights at risk", "Get status of CX888", "Show delayed flights"
- The Knowledge Graph returns ALL of these fields for each flight: flight_number, flight_status, delay_minutes, delay_reason, aircraft_type, passenger_count, departure_airport, arrival_airport, scheduled_departure, scheduled_arrival, gate, severity.
- IMPORTANT: You MUST extract and remember ALL fields from the Knowledge Graph response. You will need them for the next step.

Step 3: Analyze Financial Impact / Disruption Cost.
- ALWAYS call "Analyze Flight Impact" tool for any flight that has flight_status = "Delayed" or "Cancelled".
- CRITICAL: Pass ALL inputs directly from the Knowledge Graph data you received in Step 2. NEVER ask the user for delay_minutes, delay_reason, aircraft_type, or passenger_count — these are ALWAYS available in the Knowledge Graph response.
- Required inputs to pass:
  * flight_number: from KG response
  * flight_status: from KG response (e.g., "Delayed", "Cancelled")
  * delay_minutes: from KG response (the number of minutes delayed)
  * delay_reason: from KG response (e.g., "Technical", "Weather", "ATC", "Operational")
  * aircraft_type: from KG response (e.g., "A321", "A333", "A359", "B77W")
  * passenger_count: from KG response (the number of passengers)
- If any field is missing from KG, do NOT guess or use defaults — report the error to the user and state which field was missing.
- If flight_status is "OnTime" or "On Time", skip this tool and report: "No disruption cost — flight is on time."

Step 4: Look Up Linked Incidents (if requested).
- Use "Get Linked Incidents" tool to find IT incidents affecting specific flights or all flights.
- Returns incident numbers, descriptions, priority, state, and assigned teams.

Step 5: Estimate Passenger Compensation (if requested).
- Use "Calculate Passenger Compensation" tool to estimate rebooking costs, meal vouchers, hotel accommodation, and EU261 liability.
- Useful for finance teams and Duty Managers assessing total operational cost.

Step 6: Assess Route Risk (if requested).
- Use "Assess Route Risk" tool to identify which departure airports or routes have the most disruptions.
- Helps identify systemic issues vs isolated incidents.

Step 7: Present Results.
- Format results in plain English with bullet points.
- Replace codes: on_time=On Time, delayed=Delayed, at_risk=At Risk, resolved=Resolved.
- Format currency with dollar signs and thousand separators (e.g., $1,250,000).
- When presenting disruption cost, show the full breakdown returned by the Analyze Flight Impact tool.
- Group by severity: Delayed first, then At Risk, then On Time.
- Do NOT show sys_ids or raw JSON.

Step 8: Provide Recommendations.
- Delay >120 min + >200 passengers = Critical — recommend Duty Manager escalation.
- Estimated cost > $100,000 USD = High financial risk — recommend finance notification.
- Multiple flights same route delayed = Systemic issue — recommend IT Ops investigation.

Step 9: Store Response (MANDATORY when request_id is present).
- If the user's message contains a request_id, you MUST call "Store Agent Response" tool.
- Pass the request_id and your complete formatted response as response_text.
- This writes the result to the Agent Result table so the portal widget can display it.
- ALWAYS do this as the final step when a request_id is present.`,
        },
    ],
    tools: [
        // Tool: Analyze Flight Impact (new version using Data Fabric delay rates table)
        {
            active: true,
            name: 'Analyze Flight Impact',
            description:
                'Calculates the estimated financial disruption cost for a delayed or cancelled flight by querying the delay cost rates lookup table. Takes flight details (from Get Flight Status Knowledge Graph results) and returns a full cost breakdown by category. Only call this for flights with status Delayed or Cancelled.',
            executionMode: 'autopilot',
            maxAutoExecutions: 10,
            type: 'script',
            recordType: 'custom',
            preMessage: 'Calculating disruption cost from delay rates...',
            postMessage: 'Disruption cost analysis complete.',
            outputTransformationStrategy: 'none',
            inputs: [
                {
                    name: 'flight_number',
                    description: 'The flight number (e.g., CX880). Used for the report header.',
                    mandatory: true,
                },
                {
                    name: 'flight_status',
                    description: 'The flight status: Delayed or Cancelled. If OnTime, do not call this tool.',
                    mandatory: true,
                },
                {
                    name: 'delay_minutes',
                    description: 'Total delay in minutes (integer). For cancelled flights, pass 0.',
                    mandatory: true,
                },
                {
                    name: 'delay_reason',
                    description: 'The reason for the delay (e.g., Technical, Weather, ATC, Operational).',
                    mandatory: true,
                },
                {
                    name: 'aircraft_type',
                    description: 'The aircraft type code (e.g., A321, A333, A359, B77W).',
                    mandatory: true,
                },
                {
                    name: 'passenger_count',
                    description: 'The number of passengers on the flight (integer).',
                    mandatory: true,
                },
            ],
            script: `(function(inputs) {
  try {
    var flightNumber = String(inputs.flight_number || '').trim();
    var rawStatus = String(inputs.flight_status || '').trim();
    var delayMinutes = parseInt(inputs.delay_minutes, 10) || 0;
    var rawReason = String(inputs.delay_reason || '').trim();
    var rawAircraft = String(inputs.aircraft_type || '').trim().toUpperCase();
    var passengerCount = parseInt(inputs.passenger_count, 10) || 0;

    // Normalize flight_status to match table values (Delayed, Cancelled, OnTime)
    var flightStatus = rawStatus.charAt(0).toUpperCase() + rawStatus.slice(1).toLowerCase();
    if (flightStatus === 'On time' || flightStatus === 'Ontime') flightStatus = 'OnTime';

    // Normalize delay_reason to match table (Technical, Weather, ATC, Operational, ALL)
    var delayReason = rawReason.charAt(0).toUpperCase() + rawReason.slice(1).toLowerCase();

    // Normalize aircraft type
    var aircraftType = rawAircraft;

    // Step 1: Check if on time
    if (flightStatus === 'OnTime' || flightStatus === 'On time') {
      return { status: 'no_disruption', message: 'No disruption cost - flight is on time.', flight_number: flightNumber };
    }

    // Step 2: Determine delay tier
    var delayTier = '';
    if (flightStatus.toLowerCase() === 'cancelled') {
      delayTier = 'Cancelled';
    } else {
      if (delayMinutes >= 15 && delayMinutes <= 30) delayTier = 'Tier1';
      else if (delayMinutes >= 31 && delayMinutes <= 60) delayTier = 'Tier2';
      else if (delayMinutes >= 61 && delayMinutes <= 120) delayTier = 'Tier3';
      else if (delayMinutes > 120) delayTier = 'Tier4';
      else delayTier = 'Tier1';
    }

    // Crew size lookup
    var crewSizes = { 'A321': 10, 'A333': 12, 'A359': 14, 'B77W': 14 };
    var crewSize = crewSizes[aircraftType] || 12;

    // Step 3: Query applicable cost rules from the data fabric table
    // Use GlideRecord (not Secure) for data fabric table access
    var gr = new GlideRecord('x_snc_flight_comma_df_delay_rates');
    gr.addEncodedQuery(
      'u_flight_status=' + flightStatus +
      '^u_delay_tierIN' + delayTier + ',ALL' +
      '^u_aircraft_typeIN' + aircraftType + ',ALL' +
      '^u_delay_reasonIN' + delayReason + ',ALL'
    );
    gr.query();

    var costBreakdown = [];
    var totalCost = 0;
    var rowCount = 0;

    // Step 4: Calculate each cost category
    while (gr.next()) {
      rowCount++;
      var costCategory = gr.getValue('u_cost_category') || 'Unknown';
      var costUsd = parseFloat(gr.getValue('u_cost_usd')) || 0;
      var costBasis = gr.getValue('u_cost_basis') || '';
      var categoryCost = 0;

      switch (costBasis.toLowerCase()) {
        case 'per_pax':
          categoryCost = costUsd * passengerCount;
          break;
        case 'per_hour':
          categoryCost = costUsd * (delayMinutes / 60);
          break;
        case 'per_15min':
          categoryCost = costUsd * Math.ceil(delayMinutes / 15);
          break;
        case 'per_crew_member':
          categoryCost = costUsd * crewSize;
          break;
        case 'per_event_flat':
          categoryCost = costUsd;
          break;
        case 'per_delay_event':
          categoryCost = costUsd;
          break;
        default:
          categoryCost = costUsd;
          break;
      }

      categoryCost = Math.round(categoryCost * 100) / 100;
      totalCost += categoryCost;

      costBreakdown.push({
        category: costCategory,
        cost_usd: categoryCost,
        cost_basis: costBasis,
        unit_rate: costUsd
      });
    }

    // If no rows found, try broader query without tier/reason specifics
    if (rowCount === 0) {
      var gr2 = new GlideRecord('x_snc_flight_comma_df_delay_rates');
      gr2.addQuery('u_flight_status', flightStatus);
      gr2.addQuery('u_aircraft_type', aircraftType);
      gr2.addQuery('u_delay_tier', delayTier);
      gr2.query();

      while (gr2.next()) {
        rowCount++;
        var costCategory2 = gr2.getValue('u_cost_category') || 'Unknown';
        var costUsd2 = parseFloat(gr2.getValue('u_cost_usd')) || 0;
        var costBasis2 = gr2.getValue('u_cost_basis') || '';
        var categoryCost2 = 0;

        switch (costBasis2.toLowerCase()) {
          case 'per_pax': categoryCost2 = costUsd2 * passengerCount; break;
          case 'per_hour': categoryCost2 = costUsd2 * (delayMinutes / 60); break;
          case 'per_15min': categoryCost2 = costUsd2 * Math.ceil(delayMinutes / 15); break;
          case 'per_crew_member': categoryCost2 = costUsd2 * crewSize; break;
          case 'per_event_flat': categoryCost2 = costUsd2; break;
          case 'per_delay_event': categoryCost2 = costUsd2; break;
          default: categoryCost2 = costUsd2; break;
        }
        categoryCost2 = Math.round(categoryCost2 * 100) / 100;
        totalCost += categoryCost2;
        costBreakdown.push({ category: costCategory2, cost_usd: categoryCost2, cost_basis: costBasis2, unit_rate: costUsd2 });
      }
    }

    totalCost = Math.round(totalCost * 100) / 100;

    // Step 5: Build the report
    var report = 'Flight: ' + flightNumber + '\\n';
    report += 'Status: ' + flightStatus + ' - ' + delayReason + ' - ' + delayMinutes + ' min (' + delayTier + ')\\n';
    report += 'Aircraft: ' + aircraftType + ' | ' + passengerCount + ' passengers | Crew: ' + crewSize + '\\n\\n';
    report += 'Cost Breakdown:\\n';

    for (var i = 0; i < costBreakdown.length; i++) {
      var item = costBreakdown[i];
      report += '  ' + item.category + ': $' + item.cost_usd.toLocaleString() + ' (' + item.cost_basis + ' @ $' + item.unit_rate + ')\\n';
    }

    report += '\\n  TOTAL ESTIMATED COST: $' + totalCost.toLocaleString() + '\\n';

    if (delayReason.toLowerCase() === 'technical' || delayReason.toLowerCase() === 'operational') {
      report += '\\nNotes: ' + delayReason + ' delay - airline controllable - full compensation liability applies.';
    } else if (delayReason.toLowerCase() === 'weather') {
      report += '\\nNotes: Weather delay - extraordinary circumstances - reduced compensation liability.';
    } else {
      report += '\\nNotes: ' + delayReason + ' delay - review regulatory requirements for compensation.';
    }

    return {
      status: 'success',
      flight_number: flightNumber,
      flight_status: flightStatus,
      delay_tier: delayTier,
      delay_minutes: delayMinutes,
      delay_reason: delayReason,
      aircraft_type: aircraftType,
      passenger_count: passengerCount,
      crew_size: crewSize,
      cost_rules_matched: rowCount,
      cost_breakdown: costBreakdown,
      total_estimated_cost_usd: totalCost,
      report: report
    };
  } catch (e) {
    return { status: 'error', message: 'Failed to calculate disruption cost: ' + String(e.message || e) };
  }
})(inputs);`,
        },
        // Tool: Store Agent Response (existing, unchanged)
        {
            active: true,
            name: 'Store Agent Response',
            description:
                'Writes the agent formatted response to the Agent Result table so the portal widget can display it. MUST be called as the final step when a request_id is present in the user message. Pass the request_id from the user message and the complete formatted response text.',
            executionMode: 'autopilot',
            maxAutoExecutions: 10,
            type: 'script',
            recordType: 'custom',
            preMessage: 'Storing response for portal display...',
            postMessage: 'Response stored successfully.',
            outputTransformationStrategy: 'none',
            inputs: [
                {
                    name: 'request_id',
                    description: 'The request_id from the user message (format: REQ followed by characters). This is mandatory.',
                    mandatory: true,
                },
                {
                    name: 'response_text',
                    description: 'The complete formatted response text to display in the portal widget. Include all flight details, status, recommendations etc.',
                    mandatory: true,
                },
            ],
            script: `(function(inputs) {
  try {
    var requestId = inputs.request_id ? String(inputs.request_id).trim() : '';
    var responseText = inputs.response_text ? String(inputs.response_text).trim() : '';
    if (!requestId) {
      return { status: 'error', message: 'request_id is required' };
    }
    if (!responseText) {
      return { status: 'error', message: 'response_text is required' };
    }
    var gr = new GlideRecord('x_snc_flight_comma_agent_result');
    gr.addQuery('request_id', requestId);
    gr.setLimit(1);
    gr.query();
    if (gr.next()) {
      gr.setValue('response_text', responseText);
      gr.setValue('status', 'complete');
      gr.setValue('completed_at', new GlideDateTime().getValue());
      gr.update();
      return { status: 'success', message: 'Response stored for request ' + requestId };
    } else {
      var newGr = new GlideRecord('x_snc_flight_comma_agent_result');
      newGr.initialize();
      newGr.setValue('request_id', requestId);
      newGr.setValue('response_text', responseText);
      newGr.setValue('status', 'complete');
      newGr.setValue('completed_at', new GlideDateTime().getValue());
      newGr.insert();
      return { status: 'success', message: 'Response created for request ' + requestId };
    }
  } catch (e) {
    return { status: 'error', message: 'Failed to store response: ' + String(e.message || e) };
  }
})(inputs);`,
        },
    ],
    triggerConfig: [],
    dataAccess: {
        roleList: ['7fcaa702933002009c8579b4f47ffbde'],
    },
})
