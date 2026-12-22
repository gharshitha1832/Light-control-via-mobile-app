import React from 'react';
import { ClipboardList, CheckCircle2, Circle, Target, ArrowRight } from 'lucide-react';
import { EXPERIMENT_STEPS } from '../data/labData';

export default function ExperimentGuide({
  completedSteps,
  onToggleStep,
  onMarkAllComplete,
  onNavigate,
}) {
  const doneCount = completedSteps.length;
  const totalCount = EXPERIMENT_STEPS.length;
  const pct = Math.round((doneCount / totalCount) * 100);

  const stepTargetSection = (stepId) => {
    if (stepId <= 5) return 'virtual-lab';
    if (stepId === 6) return 'wifi';
    if (stepId <= 11) return 'mobile-app';
    if (stepId === 12) return 'automation';
    if (stepId === 13) return 'live-monitor';
    if (stepId === 14) return 'energy';
    return 'report';
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Experiment Guide</h1>
          <p className="section-desc">
            IoT-Based Smart Lighting System Using ESP32 with Mobile Application Control
          </p>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={onMarkAllComplete}>
          Mark All Steps Complete
        </button>
      </div>

      {/* Aim & Progress Card */}
      <div className="card" style={{ marginBottom: '1rem' }}>
        <div className="card-header">
          <div className="card-title">
            <Target size={18} color="#22d3ee" />
            Aim of the Experiment
          </div>
          <span className="pill pill-cyan">
            {doneCount} / {totalCount} Completed ({pct}%)
          </span>
        </div>

        <p style={{ fontSize: '0.88rem', color: '#e2e8f0', marginBottom: '0.9rem' }}>
          To design and demonstrate an IoT-based smart lighting system that allows users to control multiple lights remotely through a mobile application using ESP32 and Wi-Fi communication.
        </p>

        {/* Progress Bar */}
        <div
          style={{
            height: '12px',
            borderRadius: '999px',
            background: '#0f172a',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #2563eb, #22d3ee, #10b981)',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* 15 Steps List */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <ClipboardList size={17} color="#22d3ee" />
            Step-by-Step Laboratory Procedure
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          {EXPERIMENT_STEPS.map((step) => {
            const isDone = completedSteps.includes(step.id);
            return (
              <div
                key={step.id}
                style={{
                  padding: '0.72rem 0.85rem',
                  borderRadius: '11px',
                  background: isDone ? 'rgba(16, 185, 129, 0.1)' : 'rgba(9, 15, 31, 0.85)',
                  border: isDone
                    ? '1px solid rgba(16, 185, 129, 0.4)'
                    : '1px solid rgba(51, 65, 85, 0.55)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <div
                  onClick={() => onToggleStep(step.id)}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', cursor: 'pointer', flex: 1 }}
                >
                  {isDone ? (
                    <CheckCircle2 size={19} color="#34d399" style={{ flexShrink: 0, marginTop: '2px' }} />
                  ) : (
                    <Circle size={19} color="#64748b" style={{ flexShrink: 0, marginTop: '2px' }} />
                  )}
                  <div>
                    <div
                      style={{
                        fontSize: '0.86rem',
                        fontWeight: 700,
                        color: isDone ? '#a7f3d0' : '#f1f5f9',
                      }}
                    >
                      Step {step.id}: {step.title}
                    </div>
                    <div style={{ fontSize: '0.77rem', color: '#94a3b8' }}>{step.detail}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => onNavigate(stepTargetSection(step.id))}
                  >
                    Go <ArrowRight size={12} />
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${isDone ? 'btn-success' : 'btn-outline'}`}
                    onClick={() => onToggleStep(step.id)}
                  >
                    {isDone ? 'Done' : 'Check'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
