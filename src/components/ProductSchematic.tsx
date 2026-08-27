import React, { useState } from 'react';
import { ProductSchematicData } from '../types';
import {
  FaMicrochip as Cpu,
  FaChartLine as Activity,
  FaBolt as Zap,
  FaPlay as Play,
} from 'react-icons/fa6';

interface ProductSchematicProps {
  data: ProductSchematicData;
  productName: string;
}

export const ProductSchematic: React.FC<ProductSchematicProps> = ({ data, productName }) => {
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

          {/* Schematic Diagram Blueprint Overlay Illustration */}
          <div className="schematic-canvas-footer">
            <span>ENCHILL NIGERIA SCHEMATIC CODE: ENV-{productName.substring(0, 3).toUpperCase()}-2026</span>
            <span className="status-active">
              {isFlowActive ? 'SYSTEM DYNAMICS: ACTIVE' : 'SYSTEM DYNAMICS: STANDBY'}
            </span>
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
