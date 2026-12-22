import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { BarChart3, Zap, AlertCircle, DollarSign } from 'lucide-react';

export default function EnergyMonitor({
  rooms,
  metrics,
  energyTimeline,
  tariffPerKwh,
}) {
  const timelineCanvasRef = useRef(null);
  const roomEnergyCanvasRef = useRef(null);
  const durationCanvasRef = useRef(null);

  const timelineChartRef = useRef(null);
  const roomEnergyChartRef = useRef(null);
  const durationChartRef = useRef(null);

  // Chart 1: Real-time simulated power/energy usage over time
  useEffect(() => {
    if (!timelineCanvasRef.current) return undefined;
    if (timelineChartRef.current) timelineChartRef.current.destroy();

    timelineChartRef.current = new Chart(timelineCanvasRef.current, {
      type: 'line',
      data: {
        labels: energyTimeline.map((p) => p.label),
        datasets: [
          {
            label: 'Estimated Load Power (W)',
            data: energyTimeline.map((p) => p.watts),
            borderColor: '#22d3ee',
            backgroundColor: 'rgba(34, 211, 238, 0.16)',
            fill: true,
            tension: 0.35,
            pointRadius: 3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { labels: { color: '#cbd5e1' } },
        },
        scales: {
          x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(51,65,85,0.3)' } },
          y: {
            beginAtZero: true,
            ticks: { color: '#94a3b8' },
            grid: { color: 'rgba(51,65,85,0.3)' },
          },
        },
      },
    });

    return () => {
      timelineChartRef.current?.destroy();
    };
  }, [energyTimeline]);

  // Chart 2: Room-wise live power & accumulated energy comparison
  useEffect(() => {
    if (!roomEnergyCanvasRef.current) return undefined;
    if (roomEnergyChartRef.current) roomEnergyChartRef.current.destroy();

    roomEnergyChartRef.current = new Chart(roomEnergyCanvasRef.current, {
      type: 'bar',
      data: {
        labels: rooms.map((r) => r.name),
        datasets: [
          {
            label: 'Current Power (W)',
            data: rooms.map((r) =>
              r.isOn ? Number(((r.wattage * r.brightness) / 100).toFixed(2)) : 0
            ),
            backgroundColor: rooms.map((r) => r.colorHex),
            borderRadius: 6,
          },
          {
            label: 'Accumulated Energy (Wh)',
            data: rooms.map((r) => Number(r.energyWh.toFixed(2))),
            backgroundColor: 'rgba(59, 130, 246, 0.55)',
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: { legend: { labels: { color: '#cbd5e1' } } },
        scales: {
          x: { ticks: { color: '#94a3b8' }, grid: { display: false } },
          y: { beginAtZero: true, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(51,65,85,0.3)' } },
        },
      },
    });

    return () => {
      roomEnergyChartRef.current?.destroy();
    };
  }, [rooms]);

  // Chart 3: Operating duration per room (seconds)
  useEffect(() => {
    if (!durationCanvasRef.current) return undefined;
    if (durationChartRef.current) durationChartRef.current.destroy();

    durationChartRef.current = new Chart(durationCanvasRef.current, {
      type: 'doughnut',
      data: {
        labels: rooms.map((r) => `${r.name} (${r.activeSeconds}s)`),
        datasets: [
          {
            data: rooms.map((r) => (r.activeSeconds > 0 ? r.activeSeconds : 0.1)),
            backgroundColor: rooms.map((r) => r.colorHex),
            borderColor: '#070d1a',
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { position: 'bottom', labels: { color: '#cbd5e1', boxWidth: 12 } },
        },
      },
    });

    return () => {
      durationChartRef.current?.destroy();
    };
  }, [rooms]);

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Energy Monitoring & Analytics</h1>
          <p className="section-desc">
            Dynamic power and energy estimation computed directly from active lights, configurable room wattage, and PWM brightness.
          </p>
        </div>
        <span className="badge badge-sim">SIMULATED ESTIMATES (NOT PHYSICAL METER)</span>
      </div>

      <div className="banner-notice" style={{ marginBottom: '1rem' }}>
        <AlertCircle size={18} color="#22d3ee" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>Simulation Disclaimer:</strong> All wattage, Wh/kWh totals, and electricity costs below are calculated mathematically from your current room switches, PWM brightness %, and sample wattage ratings (tariff: ${tariffPerKwh.toFixed(2)}/kWh). They are virtual lab estimates, not actual electricity-meter measurements.
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid-4" style={{ marginBottom: '1rem' }}>
        <div className="card">
          <div className="stat-label">Active Lights</div>
          <div className="stat-value">
            {metrics.activeLights} / {metrics.totalLights}
          </div>
          <div style={{ fontSize: '0.73rem', color: '#94a3b8' }}>Live channels ON</div>
        </div>

        <div className="card">
          <div className="stat-label">Est. Instant Power</div>
          <div className="stat-value" style={{ color: '#22d3ee' }}>
            {metrics.currentPowerWatts} W
          </div>
          <div style={{ fontSize: '0.73rem', color: '#94a3b8' }}>Scaled by PWM %</div>
        </div>

        <div className="card">
          <div className="stat-label">Est. Daily / Weekly</div>
          <div className="stat-value" style={{ fontSize: '1.25rem' }}>
            {metrics.dailyEstimatedKwh} / {metrics.weeklyEstimatedKwh} kWh
          </div>
          <div style={{ fontSize: '0.73rem', color: '#94a3b8' }}>Projected @ 6 hrs/day</div>
        </div>

        <div className="card">
          <div className="stat-label">Session Energy & Cost</div>
          <div className="stat-value" style={{ fontSize: '1.25rem', color: '#34d399' }}>
            {metrics.totalEnergyWh} Wh (${metrics.estimatedCost})
          </div>
          <div style={{ fontSize: '0.73rem', color: '#94a3b8' }}>
            Proj. Monthly: ${metrics.projectedMonthlyCost}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid-2" style={{ marginBottom: '1rem' }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Zap size={17} color="#22d3ee" />
              Energy Usage Over Time (Simulated Watts)
            </div>
          </div>
          <div style={{ height: '250px' }}>
            <canvas ref={timelineCanvasRef} />
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <BarChart3 size={17} color="#22d3ee" />
              Room-Wise Power & Energy Comparison
            </div>
          </div>
          <div style={{ height: '250px' }}>
            <canvas ref={roomEnergyCanvasRef} />
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Light Operating Duration Share</div>
          </div>
          <div style={{ height: '240px' }}>
            <canvas ref={durationCanvasRef} />
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <DollarSign size={17} color="#34d399" />
              Room-Wise Estimated Consumption Breakdown
            </div>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Room</th>
                  <th>Rated</th>
                  <th>Live Draw</th>
                  <th>On-Time</th>
                  <th>Est. Energy</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((r) => {
                  const liveW = r.isOn ? ((r.wattage * r.brightness) / 100).toFixed(1) : '0.0';
                  return (
                    <tr key={r.id}>
                      <td style={{ fontWeight: 600 }}>{r.name}</td>
                      <td>{r.wattage}W</td>
                      <td style={{ color: r.isOn ? '#22d3ee' : '#64748b', fontFamily: 'var(--font-mono)' }}>
                        {liveW}W
                      </td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>{r.activeSeconds}s</td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>{r.energyWh.toFixed(2)} Wh</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
