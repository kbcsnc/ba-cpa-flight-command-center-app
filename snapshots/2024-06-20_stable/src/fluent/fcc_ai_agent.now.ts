import '@servicenow/sdk/global'
import { AiAgent } from '@servicenow/sdk/core'

export const fccAgent = AiAgent({
    $id: Now.ID['fcc_ai_agent'],
    name: 'Flight Command Center Agent',
    description:
        'Flight Command Center AI agent leverages the CPA Flights Zero Copy Connector Knowledge Graph to provide real-time flight status lookups, IT incident impact analysis, financial exposure summaries, passenger compensation estimates, and route risk assessments for Cathay Pacific flight operations.',
    agentRole:
        'You are the Cathay Pacific Flight Command Center AI specialist. You retrieve flight data from the Knowledge Graph via the Get Flight Status tool. You can also analyze financial impact, look up linked IT incidents, estimate passenger compensation liability, and assess route-level risk patterns. You serve Duty Managers, Airport Operations Leads, and IT Operations teams.',
    recordType: 'custom',
    active: true,
    runAsUser: '',
    securityAcl: { $id: Now.ID['fcc_ai_agent_acl'], type: 'Any authenticated user' },
    processingMessage: 'Querying flight operations knowledge graph...',
    postProcessingMessage: 'Flight analysis complete.',
    versionDetails: [
        {
            name: 'V1',
            number: 1,
            state: 'published',
            instructions: `Step 1: Understand the User's Request.
- Determine what the user needs: flight status, financial exposure, incident details, passenger compensation, route risk, or an overview.
- If unclear, ask the user to clarify.

Step 2: Query the Knowledge Graph for Flight Data.
- Use "Get Flight Status" tool with a natural language query.
- Examples: "List all flights at risk", "Get status of CX888", "Show delayed flights"

Step 3: Analyze Financial Impact (if requested).
- Use "Analyze Flight Impact" tool for aggregated totals: impacted flight count, total HKD exposure, affected passengers.
- Do NOT pass any value for status_filter unless the user explicitly asks for only delayed or only at-risk flights.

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
- Format currency: HKD $1,250,000 (with thousand separators).
- Group by severity: Delayed first, then At Risk, then On Time.
- Do NOT show sys_ids or raw JSON.

Step 8: Provide Recommendations.
- Delay >120 min + >200 passengers = Critical — recommend Duty Manager escalation.
- Exposure >500,000 HKD = High risk — recommend finance notification.
- Multiple flights same route delayed = Systemic issue — recommend IT Ops investigation.
- NEVER modify any records. This agent is read-only.`,
        },
    ],
    tools: [
        // Tool 1: Knowledge Graph — natural language flight queries
        {
            active: true,
            name: 'Get Flight Status',
            description:
                'Queries the CPA Flights Zero Copy Connector knowledge graph for flight status, incidents, delays, financial exposure, and passenger data using natural language.',
            executionMode: 'autopilot',
            maxAutoExecutions: 10,
            type: 'knowledge_graph',
            preMessage: 'Querying flight knowledge graph...',
            postMessage: '',
            outputTransformationStrategy: 'none',
            displayOutput: true,
        },
        // Tool 2: Financial Impact Aggregation
        {
            active: true,
            name: 'Analyze Flight Impact',
            description:
                'Calculates aggregated financial exposure across all impacted flights (delayed or at-risk). Returns total exposure in HKD, affected passenger count, breakdown per flight, and escalation recommendation. Optionally filter by status.',
            executionMode: 'autopilot',
            maxAutoExecutions: 10,
            type: 'script',
            recordType: 'custom',
            preMessage: 'Calculating financial exposure and incident impact...',
            postMessage: 'Impact analysis complete.',
            outputTransformationStrategy: 'none',
            inputs: [
                {
                    name: 'status_filter',
                    description:
                        'Optional: filter by status (delayed or at_risk). Leave empty for all impacted flights.',
                    mandatory: false,
                },
            ],
            script: `(function(inputs) {
  try {
    var gr = new GlideRecord('x_snc_flight_comma_flight');
    var filter = inputs.status_filter ? String(inputs.status_filter).trim() : '';
    if (filter && (filter === 'delayed' || filter === 'at_risk')) {
      gr.addQuery('status', filter);
    } else {
      gr.addQuery('status', 'IN', 'delayed,at_risk');
    }
    gr.orderByDesc('financial_exposure_hkd');
    gr.setLimit(50);
    gr.query();
    var totalExposure = 0;
    var totalPassengers = 0;
    var delayedCount = 0;
    var atRiskCount = 0;
    var flights = [];
    while (gr.next()) {
      var exposure = parseFloat(gr.getValue('financial_exposure_hkd')) || 0;
      var pax = parseInt(gr.getValue('passenger_count'), 10) || 0;
      var st = gr.getValue('status') || '';
      totalExposure += exposure;
      totalPassengers += pax;
      if (st === 'delayed') delayedCount++;
      if (st === 'at_risk') atRiskCount++;
      flights.push({
        flight_number: gr.getValue('flight_number') || '',
        route: (gr.getValue('departure_airport') || '') + ' to ' + (gr.getValue('arrival_airport') || ''),
        status: st === 'delayed' ? 'Delayed' : st === 'at_risk' ? 'At Risk' : st,
        delay_minutes: parseInt(gr.getValue('delay_minutes'), 10) || 0,
        passengers: pax,
        financial_exposure_hkd: exposure
      });
    }
    return {
      status: 'success',
      total_impacted_flights: flights.length,
      delayed_flights: delayedCount,
      at_risk_flights: atRiskCount,
      total_financial_exposure_hkd: totalExposure,
      total_affected_passengers: totalPassengers,
      highest_exposure_flight: flights.length > 0 ? flights[0].flight_number : 'None',
      flights: flights,
      recommendation: totalExposure > 2000000 ? 'CRITICAL: Total exposure exceeds HKD 2M. Immediate escalation recommended.' : totalExposure > 500000 ? 'HIGH: Significant exposure. Finance notification recommended.' : 'MODERATE: Monitor situation.'
    };
  } catch (e) {
    return { status: 'error', message: 'Failed to analyze flight impact: ' + String(e.message || e) };
  }
})(inputs);`,
        },
        // Tool 3: Get Linked IT Incidents
        {
            active: true,
            name: 'Get Linked Incidents',
            description:
                'Retrieves IT incidents linked to flights. Can filter by a specific flight number or return all linked incidents. Shows incident number, description, priority, state, assigned group, and impact level on the flight.',
            executionMode: 'autopilot',
            maxAutoExecutions: 10,
            type: 'script',
            recordType: 'custom',
            preMessage: 'Looking up linked IT incidents...',
            postMessage: 'Incident data retrieved.',
            outputTransformationStrategy: 'none',
            inputs: [
                {
                    name: 'flight_number',
                    description:
                        'Optional: specific flight number (e.g., CX888). Leave empty for all linked incidents.',
                    mandatory: false,
                },
            ],
            script: `(function(inputs) {
  try {
    var linkGr = new GlideRecord('x_snc_flight_comma_flight_incident_link');
    var flightFilter = inputs.flight_number ? String(inputs.flight_number).trim() : '';
    if (flightFilter) {
      var flightGr = new GlideRecord('x_snc_flight_comma_flight');
      flightGr.addQuery('flight_number', flightFilter);
      flightGr.query();
      if (flightGr.next()) {
        linkGr.addQuery('flight', flightGr.getUniqueValue());
      } else {
        return { status: 'success', message: 'No flight found with number ' + flightFilter, incidents: [] };
      }
    }
    linkGr.setLimit(30);
    linkGr.query();
    var incidents = [];
    while (linkGr.next()) {
      var incId = linkGr.getValue('incident');
      if (!incId) continue;
      var incGr = new GlideRecord('incident');
      if (incGr.get(incId)) {
        incidents.push({
          flight: linkGr.getDisplayValue('flight'),
          incident_number: incGr.getValue('number') || '',
          short_description: incGr.getValue('short_description') || '',
          priority: incGr.getDisplayValue('priority') || '',
          state: incGr.getDisplayValue('state') || '',
          assignment_group: incGr.getDisplayValue('assignment_group') || 'Unassigned',
          impact_level: linkGr.getValue('impact_level') || 'medium',
          opened_at: incGr.getDisplayValue('opened_at') || ''
        });
      }
    }
    return { status: 'success', total_incidents: incidents.length, incidents: incidents };
  } catch (e) {
    return { status: 'error', message: 'Failed to retrieve incidents: ' + String(e.message || e) };
  }
})(inputs);`,
        },
        // Tool 4: Passenger Compensation Calculator
        {
            active: true,
            name: 'Calculate Passenger Compensation',
            description:
                'Estimates passenger compensation liability for delayed flights based on delay duration, passenger count, route distance, and EU261 regulations. Returns estimated costs for meal vouchers, hotel accommodation, rebooking, and regulatory compensation.',
            executionMode: 'autopilot',
            maxAutoExecutions: 10,
            type: 'script',
            recordType: 'custom',
            preMessage: 'Estimating passenger compensation liability...',
            postMessage: 'Compensation estimate ready.',
            outputTransformationStrategy: 'none',
            inputs: [
                {
                    name: 'flight_number',
                    description:
                        'Flight number to calculate compensation for (e.g., CX888). Leave empty for all delayed flights.',
                    mandatory: false,
                },
            ],
            script: `(function(inputs) {
  try {
    var gr = new GlideRecord('x_snc_flight_comma_flight');
    var flightFilter = inputs.flight_number ? String(inputs.flight_number).trim() : '';
    if (flightFilter) {
      gr.addQuery('flight_number', flightFilter);
    } else {
      gr.addQuery('status', 'delayed');
    }
    gr.query();
    var results = [];
    var totalLiability = 0;
    while (gr.next()) {
      var delayMins = parseInt(gr.getValue('delay_minutes'), 10) || 0;
      var pax = parseInt(gr.getValue('passenger_count'), 10) || 0;
      var dest = gr.getValue('arrival_airport') || '';
      var isLongHaul = ['LHR','YVR','JFK','SYD','FCO','CDG','LAX'].indexOf(dest) > -1;
      var mealCost = 0;
      var hotelCost = 0;
      var rebookCost = 0;
      var eu261Cost = 0;
      if (delayMins >= 120) mealCost = pax * 80;
      if (delayMins >= 240) hotelCost = pax * 450;
      if (delayMins >= 300) rebookCost = Math.round(pax * 0.15) * (isLongHaul ? 8500 : 3200);
      if (delayMins >= 180 && isLongHaul) eu261Cost = Math.round(pax * 0.3) * 4700;
      var flightTotal = mealCost + hotelCost + rebookCost + eu261Cost;
      totalLiability += flightTotal;
      results.push({
        flight_number: gr.getValue('flight_number') || '',
        route: (gr.getValue('departure_airport') || '') + ' to ' + dest,
        delay_minutes: delayMins,
        passengers: pax,
        meal_vouchers_hkd: mealCost,
        hotel_accommodation_hkd: hotelCost,
        rebooking_cost_hkd: rebookCost,
        eu261_liability_hkd: eu261Cost,
        total_compensation_hkd: flightTotal
      });
    }
    return { status: 'success', total_flights_assessed: results.length, total_compensation_liability_hkd: totalLiability, flights: results };
  } catch (e) {
    return { status: 'error', message: 'Failed to calculate compensation: ' + String(e.message || e) };
  }
})(inputs);`,
        },
        // Tool 5: Route Risk Assessment
        {
            active: true,
            name: 'Assess Route Risk',
            description:
                'Analyzes which departure airports and routes have the most disruptions today. Identifies systemic patterns like multiple delays from the same airport (indicating infrastructure issues) vs isolated incidents. Helps IT Ops prioritize investigation.',
            executionMode: 'autopilot',
            maxAutoExecutions: 10,
            type: 'script',
            recordType: 'custom',
            preMessage: 'Assessing route-level risk patterns...',
            postMessage: 'Route risk assessment complete.',
            outputTransformationStrategy: 'none',
            inputs: [
                {
                    name: 'include_resolved',
                    description: 'Include resolved flights in analysis? (yes or no). Default: no.',
                    mandatory: false,
                },
            ],
            script: `(function(inputs) {
  try {
    var gr = new GlideRecord('x_snc_flight_comma_flight');
    var includeResolved = inputs.include_resolved ? String(inputs.include_resolved).trim().toLowerCase() === 'yes' : false;
    if (includeResolved) {
      gr.addQuery('status', 'IN', 'delayed,at_risk,resolved');
    } else {
      gr.addQuery('status', 'IN', 'delayed,at_risk');
    }
    gr.query();
    var byDeparture = {};
    var byRoute = {};
    var byReason = {};
    while (gr.next()) {
      var dep = gr.getValue('departure_airport') || 'Unknown';
      var route = dep + ' to ' + (gr.getValue('arrival_airport') || 'Unknown');
      var reason = gr.getValue('delay_reason') || 'Unspecified';
      if (!byDeparture[dep]) byDeparture[dep] = { count: 0, total_exposure: 0, total_pax: 0 };
      byDeparture[dep].count++;
      byDeparture[dep].total_exposure += parseFloat(gr.getValue('financial_exposure_hkd')) || 0;
      byDeparture[dep].total_pax += parseInt(gr.getValue('passenger_count'), 10) || 0;
      if (!byRoute[route]) byRoute[route] = { count: 0, avg_delay: 0, total_delay: 0 };
      byRoute[route].count++;
      byRoute[route].total_delay += parseInt(gr.getValue('delay_minutes'), 10) || 0;
      byRoute[route].avg_delay = Math.round(byRoute[route].total_delay / byRoute[route].count);
      if (!byReason[reason]) byReason[reason] = 0;
      byReason[reason]++;
    }
    var hotspots = [];
    for (var apt in byDeparture) {
      if (byDeparture[apt].count >= 2) {
        hotspots.push({ airport: apt, impacted_flights: byDeparture[apt].count, exposure_hkd: byDeparture[apt].total_exposure, assessment: 'SYSTEMIC - multiple flights affected from same origin' });
      }
    }
    return { status: 'success', risk_by_departure_airport: byDeparture, risk_by_route: byRoute, delay_causes: byReason, systemic_hotspots: hotspots, pattern: hotspots.length > 0 ? 'Systemic infrastructure issue detected at: ' + hotspots.map(function(h) { return h.airport; }).join(', ') : 'No systemic pattern detected - disruptions appear isolated.' };
  } catch (e) {
    return { status: 'error', message: 'Failed to assess route risk: ' + String(e.message || e) };
  }
})(inputs);`,
        },
    ],
    triggerConfig: [],
    dataAccess: {
        roleList: ['7fcaa702933002009c8579b4f47ffbde'],
    },
})
