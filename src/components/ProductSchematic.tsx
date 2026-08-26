import React, { useState } from 'react';
import { ProductSchematicData, SchematicNode } from '../types';
import {
  FaMicrochip as Cpu,
  FaChartLine as Activity,
  FaBolt as Zap,
  FaPlay as Play,
  FaRotate as RotateCcw,
  FaCircleInfo as Info,
  FaCircleCheck as CheckCircle2
} from 'react-icons/fa6';

interface ProductSchematicProps {
  data: ProductSchematicData;
  productName: string;
}

export const ProductSchematic: React.FC<ProductSchematicProps> = ({ data, productName }) => {
  const [selectedNode, setSelectedNode] = useState<SchematicNode | null>(data.nodes[0] || null);
  const [isFlowActive, setIsFlowActive] = useState<boolean>(true);

  return (
    <div className="schematic-wrapper">
      {/* Blueprint Grid Background Pattern */}
      <div className="schematic-bg-grid" />

      {/* Schematic Header */}
      <div className="schematic-header">
        <div className="schematic-title-group">
          <div className="schematic-eyebrow">
            <Cpu size={15} />
            <span>Interactive Engineering Blueprint</span>
          </div>
          <h3 className="schematic-title">
            {data.title}
          </h3>
          <p className="schematic-subtitle">
            {data.subtitle}
          </p>
        </div>

        {/* Live Simulation Controls */}
        <div className="schematic-controls">
          <button
            type="button"
            onClick={() => setIsFlowActive(!isFlowActive)}
            className={`schematic-toggle-btn ${isFlowActive ? 'active' : 'paused'}`}
          >
            {isFlowActive ? <Activity size={14} className="spin-slow" /> : <Play size={14} />}
            <span>{isFlowActive ? 'Live Telemetry Active' : 'Simulation Paused'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedNode(data.nodes[0] || null)}
            className="schematic-reset-btn"
            title="Reset telemetry view"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Main Interactive Diagram Stage */}
      <div className="schematic-stage-grid">
        {/* Interactive Schematic Diagram Stage (Canvas / Nodes) */}
        <div className="schematic-canvas-box">
          {/* Schematic Vector Connecting Circuit Lines */}
          <svg className="schematic-svg-lines">
            <line
              x1="18%"
              y1="35%"
              x2="45%"
              y2="25%"
              strokeDasharray={isFlowActive ? '6,6' : '0'}
            />
            <line
              x1="45%"
              y1="25%"
              x2="75%"
              y2="40%"
              strokeDasharray={isFlowActive ? '6,6' : '0'}
            />
            <line
              x1="75%"
              y1="40%"
              x2="50%"
              y2="70%"
              strokeDasharray={isFlowActive ? '6,6' : '0'}
            />
            <line
              x1="50%"
              y1="70%"
              x2="18%"
              y2="35%"
              strokeDasharray={isFlowActive ? '6,6' : '0'}
            />
          </svg>

          {/* Interactive Schematic Callout Hotspots */}
          {data.nodes.map(node => {
            const isSelected = selectedNode?.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNode(node)}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={`schematic-node-btn ${isSelected ? 'selected' : ''}`}
              >
                {/* Pulse Ring */}
                <div className="schematic-node-ring" />

                {/* Hotspot Button Icon */}
                <div className="schematic-node-icon">
                  {node.id}
                </div>

                {/* Node Label */}
                <span className="schematic-node-label">
                  {node.title}
                </span>
              </button>
            );
          })}

          {/* Schematic Diagram Blueprint Overlay Illustration */}
          <div className="schematic-canvas-footer">
            <span>ENVAC SCHEMATIC CODE: ENV-{productName.substring(0, 3).toUpperCase()}-2026</span>
            <span className="status-active">
              {isFlowActive ? 'SYSTEM DYNAMICS: ACTIVE' : 'SYSTEM DYNAMICS: STANDBY'}
            </span>
          </div>
        </div>

        {/* Selected Node Telemetry & Component Inspection Card */}
        <div className="schematic-inspector-card">
          <div>
            <div className="schematic-inspector-header">
              <span className="inspector-label">
                <Info size={15} /> NODE TELEMETRY INSPECTOR
              </span>
              <span className="node-badge">
                ID #{selectedNode?.id || '0'}
              </span>
            </div>

            {selectedNode ? (
              <div className="schematic-inspector-body">
                <div>
                  <h4 className="inspector-node-title">
                    {selectedNode.title}
                  </h4>
                  {selectedNode.metric && (
                    <div className="schematic-inspector-metric">
                      <Zap size={14} />
                      <span>{selectedNode.metric}</span>
                    </div>
                  )}
                </div>

                <p className="schematic-inspector-desc">
                  {selectedNode.description}
                </p>

                <div className="inspector-specs-rows">
                  <div className="spec-item">
                    <span>Component Health:</span>
                    <span className="status-val">
                      <CheckCircle2 size={13} /> 100% Optimal
                    </span>
                  </div>
                  <div className="spec-item">
                    <span>Safety Margin:</span>
                    <span className="cert-val">Class-A Certified</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="schematic-inspector-desc" style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                Click any numbered node on the blueprint to view telemetry details.
              </div>
            )}
          </div>

          <div className="schematic-inspector-footer">
            <span>Envac Local Patent Spec</span>
            <span className="verified-tag">Verified Safe</span>
          </div>
        </div>
      </div>

      {/* Energy Flow Banner */}
      <div className="schematic-flow-banner">
        <div className="flow-icon-box">
          <Zap size={16} />
        </div>
        <div className="flow-text-group">
          <span className="flow-title">Thermodynamic & Electrical Sequence:</span>
          <span className="flow-sequence">{data.energyFlowText}</span>
        </div>
      </div>
    </div>
  );
};
