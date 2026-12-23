/* Replace DEMO_MODE with false when the Azure Functions endpoints are deployed. */
const AgroPulseAPI = (() => {
  const DEMO_MODE = true;
  const routes = {
    scan: "/api/ai-scan",
    leaf: "/api/leaf-vision",
    telemetry: "/api/telemetry",
  };

  async function post(url, payload) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error(`Request failed (${response.status})`);
    return response.json();
  }

  function localScan({ field }) {
    const reports = {
      wheat: { moisture: 31, temperature: 28, status: "Irrigate Block 4 in ~6 hours. Apply 18 mm to restore optimal root-zone moisture.", priority: "Irrigation recommended" },
      cotton: { moisture: 42, temperature: 31, status: "Hold irrigation until tomorrow morning. Current moisture is within the cotton target range.", priority: "Field is on track" },
      orchard: { moisture: 36, temperature: 26, status: "Check drip line 3 before the afternoon heat. Apply 12 L per tree if the line is clear.", priority: "Check one zone" },
    };
    return new Promise((resolve) => window.setTimeout(() => resolve(reports[field]), 1150));
  }

  function localLeaf({ fileName }) {
    const lower = fileName.toLowerCase();
    const likelyIssue = /spot|disease|rust|blight/.test(lower);
    return new Promise((resolve) => window.setTimeout(() => resolve({
      finding: likelyIssue ? "Possible leaf spot" : "No obvious stress pattern",
      confidence: likelyIssue ? "82%" : "94%",
      note: "Example result only. Confirm with an agronomist before taking action.",
    }), 950));
  }

  return {
    scan: (payload) => DEMO_MODE ? localScan(payload) : post(routes.scan, payload),
    leafVision: (payload) => DEMO_MODE ? localLeaf(payload) : post(routes.leaf, payload),
    telemetry: (payload) => DEMO_MODE
      ? Promise.resolve({ mode: "demo", fields: 12, updatedAt: new Date().toISOString(), ...payload })
      : fetch(routes.telemetry).then((response) => {
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        return response.json();
      }),
  };
})();
