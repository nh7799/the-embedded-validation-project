import { useMemo, useState } from "react";
import "./App.css";

const validationRuns = [
  {
    id: "RUN-1027",
    device: "MTK-LAB-PC-04",
    firmware: "FW-5G-R2.1.0",
    testSuite: "Boot Validation",
    status: "Passed",
    duration: "2m 14s",
    logs: 128,
    failures: 0,
    timestamp: "2026-05-28 09:42",
  },
  {
    id: "RUN-1028",
    device: "MTK-LAB-PC-02",
    firmware: "FW-5G-R2.1.0",
    testSuite: "Radio Stack Smoke Test",
    status: "Failed",
    duration: "4m 51s",
    logs: 342,
    failures: 3,
    timestamp: "2026-05-28 10:05",
  },
  {
    id: "RUN-1029",
    device: "MTK-LAB-PC-06",
    firmware: "FW-IOT-R1.4.2",
    testSuite: "Sensor Driver Regression",
    status: "Passed",
    duration: "3m 09s",
    logs: 219,
    failures: 0,
    timestamp: "2026-05-28 10:21",
  },
  {
    id: "RUN-1030",
    device: "MTK-LAB-PC-01",
    firmware: "FW-ANDROID-R3.0.8",
    testSuite: "Power Management Test",
    status: "Warning",
    duration: "5m 33s",
    logs: 511,
    failures: 1,
    timestamp: "2026-05-28 10:40",
  },
  {
    id: "RUN-1031",
    device: "MTK-LAB-PC-03",
    firmware: "FW-IOT-R1.4.2",
    testSuite: "Memory Stability Test",
    status: "Failed",
    duration: "6m 12s",
    logs: 640,
    failures: 5,
    timestamp: "2026-05-28 11:02",
  },
];

function App() {
  const [filter, setFilter] = useState("All");

  const filteredRuns = useMemo(() => {
    if (filter === "All") return validationRuns;
    return validationRuns.filter((run) => run.status === filter);
  }, [filter]);

  const totalRuns = validationRuns.length;
  const passedRuns = validationRuns.filter((run) => run.status === "Passed").length;
  const failedRuns = validationRuns.filter((run) => run.status === "Failed").length;
  const warningRuns = validationRuns.filter((run) => run.status === "Warning").length;
  const totalLogs = validationRuns.reduce((sum, run) => sum + run.logs, 0);

  return (
    <main className="app">
      <section className="hero">
        <div>
          <p className="eyebrow">Embedded Software Validation Platform</p>
          <h1>Validation Dashboard</h1>
          <p className="hero-text">
            A production-style dashboard for monitoring simulated embedded
            firmware validation runs, device usage, logs, failures, and test
            outcomes.
          </p>
        </div>

        <div className="hero-card">
          <span>System Status</span>
          <strong>Operational</strong>
          <small>5 lab devices connected</small>
        </div>
      </section>

      <section className="stats-grid">
        <StatCard label="Total Runs" value={totalRuns} />
        <StatCard label="Passed" value={passedRuns} status="success" />
        <StatCard label="Failed" value={failedRuns} status="danger" />
        <StatCard label="Warnings" value={warningRuns} status="warning" />
        <StatCard label="Logs Processed" value={totalLogs} />
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Firmware Validation Runs</h2>
            <p>
              Filter and inspect validation jobs across simulated lab machines.
            </p>
          </div>

          <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option value="All">All Runs</option>
            <option value="Passed">Passed</option>
            <option value="Failed">Failed</option>
            <option value="Warning">Warning</option>
          </select>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Run ID</th>
                <th>Device</th>
                <th>Firmware</th>
                <th>Test Suite</th>
                <th>Status</th>
                <th>Duration</th>
                <th>Logs</th>
                <th>Failures</th>
                <th>Time</th>
              </tr>
            </thead>

            <tbody>
              {filteredRuns.map((run) => (
                <tr key={run.id}>
                  <td>{run.id}</td>
                  <td>{run.device}</td>
                  <td>{run.firmware}</td>
                  <td>{run.testSuite}</td>
                  <td>
                    <span className={`badge ${run.status.toLowerCase()}`}>
                      {run.status}
                    </span>
                  </td>
                  <td>{run.duration}</td>
                  <td>{run.logs}</td>
                  <td>{run.failures}</td>
                  <td>{run.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bottom-grid">
        <div className="panel">
          <h2>AI Overview</h2>
          <div className="insight danger-border">
            <strong>Radio Stack Smoke Test</strong>
            <p>
              3 failures detected. Most common issue: simulated timeout while
              waiting for modem response.
            </p>
          </div>

          <div className="insight warning-border">
            <strong>Power Management Test</strong>
            <p>
              1 warning detected. Voltage stability remained within tolerance,
              but response time increased.
            </p>
          </div>
        </div>

        <div className="panel">
          <h2>Device Pool</h2>
          <DeviceRow name="MTK-LAB-PC-01" status="Busy" />
          <DeviceRow name="MTK-LAB-PC-02" status="Needs Review" />
          <DeviceRow name="MTK-LAB-PC-03" status="Busy" />
          <DeviceRow name="MTK-LAB-PC-04" status="Available" />
          <DeviceRow name="MTK-LAB-PC-06" status="Available" />
        </div>
      </section>
    </main>
  );
}

function StatCard({ label, value, status }) {
  return (
    <article className={`stat-card ${status || ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

function DeviceRow({ name, status }) {
  return (
    <div className="device-row">
      <span>{name}</span>
      <strong>{status}</strong>
    </div>
  );
}

export default App;