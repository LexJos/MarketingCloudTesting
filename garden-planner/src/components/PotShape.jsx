import React, { useState } from 'react';
import { POT_TYPES, PLANTS } from '../data/gardenData';
import PlantIcon from './PlantIcon';
import PlantTooltip from './PlantTooltip';

const PotShape = ({
  pot,
  highlighted,
  highlightedPlant,
  onPlantClick,
  onDragStart,
  onDragOver,
  onDrop,
  isDragOver,
  showWater,
  showSafety,
  animated,
}) => {
  const [hoveredPlant, setHoveredPlant] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const isHighlighted = highlighted || pot.plants.some(p => p === highlightedPlant);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - rect.left + 12,
      y: e.clientY - rect.top - 10,
    });
  };

  const getPotStyle = () => {
    const base = {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'transform 0.2s, box-shadow 0.2s',
      animation: animated ? 'potAppear 0.5s ease-out' : 'none',
    };
    if (isHighlighted) {
      return { ...base, transform: 'scale(1.04)', filter: 'drop-shadow(0 0 8px #f9c74f)' };
    }
    if (isDragOver) {
      return { ...base, transform: 'scale(1.06)', filter: 'drop-shadow(0 0 12px #4361ee)' };
    }
    return base;
  };

  const getPotSVG = () => {
    const size = pot.size === 'large' ? 120 : pot.size === 'medium' ? 90 : 60;

    switch (pot.type) {
      case POT_TYPES.TERRACOTTA:
        return (
          <svg width={size} height={size * 1.1} viewBox="0 0 100 110" className="pot-svg">
            {/* Rim */}
            <ellipse cx="50" cy="20" rx="40" ry="8" fill={darken(pot.color, 20)} />
            {/* Body */}
            <path d={`M10 22 Q8 80 20 95 Q50 108 80 95 Q92 80 90 22 Z`} fill={pot.color} />
            {/* Highlight */}
            <path d={`M10 22 Q8 50 15 70 Q18 55 18 35 Z`} fill="white" opacity="0.15" />
            {/* Rim detail */}
            <ellipse cx="50" cy="20" rx="40" ry="8" fill="none" stroke={darken(pot.color, 40)} strokeWidth="2" />
          </svg>
        );
      case POT_TYPES.PLASTIC:
        return (
          <svg width={size * 1.3} height={size * 0.8} viewBox="0 0 130 80" className="pot-svg">
            {/* Plastic container - rectangular */}
            <rect x="5" y="10" width="120" height="65" rx="8" fill={pot.color} />
            <rect x="5" y="10" width="120" height="10" rx="4" fill={darken(pot.color, 15)} />
            <rect x="8" y="15" width="8" height="55" rx="4" fill="white" opacity="0.12" />
            <rect x="10" y="10" width="110" height="4" rx="2" fill="white" opacity="0.2" />
          </svg>
        );
      case POT_TYPES.BUCKET:
        return (
          <svg width={size} height={size * 1.15} viewBox="0 0 100 115" className="pot-svg">
            {/* Handle */}
            <path d="M20 15 Q50 -5 80 15" stroke={darken(pot.color, 30)} strokeWidth="5" fill="none" strokeLinecap="round" />
            {/* Bucket trapezoid body */}
            <path d="M15 25 L85 25 L75 100 L25 100 Z" fill={pot.color} />
            {/* Highlight stripe */}
            <path d="M15 25 L19 25 L12 90 L10 90 Z" fill="white" opacity="0.12" />
            {/* Top rim */}
            <rect x="12" y="20" width="76" height="10" rx="3" fill={darken(pot.color, 20)} />
            {/* Bottom */}
            <ellipse cx="50" cy="100" rx="25" ry="5" fill={darken(pot.color, 30)} />
          </svg>
        );
      case POT_TYPES.FENCE_POT:
        return (
          <svg width={size} height={size * 1.1} viewBox="0 0 60 66" className="pot-svg">
            {/* Small terracotta pot */}
            <ellipse cx="30" cy="14" rx="22" ry="5" fill={darken(pot.color, 15)} />
            <path d="M8 15 Q7 50 15 58 Q30 65 45 58 Q53 50 52 15 Z" fill={pot.color} />
            <path d="M8 15 Q7 30 10 45 Q11 35 11 22 Z" fill="white" opacity="0.15" />
            <ellipse cx="30" cy="14" rx="22" ry="5" fill="none" stroke={darken(pot.color, 30)} strokeWidth="1.5" />
          </svg>
        );
      case POT_TYPES.WOODEN_BOX:
        return (
          <svg width={size * 1.4} height={size * 0.85} viewBox="0 0 140 85" className="pot-svg">
            {/* Wood planks */}
            <rect x="5" y="8" width="130" height="72" rx="4" fill={pot.color} />
            {/* Plank lines */}
            <line x1="5" y1="35" x2="135" y2="35" stroke={darken(pot.color, 25)} strokeWidth="2" />
            <line x1="5" y1="62" x2="135" y2="62" stroke={darken(pot.color, 25)} strokeWidth="2" />
            {/* Wood grain */}
            <line x1="30" y1="8" x2="30" y2="80" stroke={darken(pot.color, 15)} strokeWidth="1" opacity="0.5" />
            <line x1="70" y1="8" x2="70" y2="80" stroke={darken(pot.color, 15)} strokeWidth="1" opacity="0.5" />
            <line x1="110" y1="8" x2="110" y2="80" stroke={darken(pot.color, 15)} strokeWidth="1" opacity="0.5" />
            {/* Top rim */}
            <rect x="3" y="5" width="134" height="8" rx="3" fill={darken(pot.color, 20)} />
            {/* Corner brackets */}
            <rect x="5" y="8" width="8" height="72" rx="2" fill={darken(pot.color, 30)} />
            <rect x="127" y="8" width="8" height="72" rx="2" fill={darken(pot.color, 30)} />
          </svg>
        );
      default:
        return (
          <svg width={size} height={size} viewBox="0 0 100 100">
            <ellipse cx="50" cy="50" rx="45" ry="45" fill={pot.color} />
          </svg>
        );
    }
  };

  const plantIconSize = pot.size === 'large' ? 28 : pot.size === 'medium' ? 24 : 18;
  const waterNeedTotal = pot.plants.reduce((acc, pId) => {
    const p = PLANTS[pId];
    if (!p) return acc;
    const w = { weinig: 1, matig: 2, veel: 3 }[p.water] || 1;
    return Math.max(acc, w);
  }, 0);

  return (
    <div
      className={`pot-wrapper ${pot.size} ${isDragOver ? 'drag-over' : ''}`}
      style={getPotStyle()}
      onDragOver={(e) => { e.preventDefault(); onDragOver(pot.id); }}
      onDrop={(e) => onDrop(e, pot.id)}
      onMouseMove={handleMouseMove}
    >
      {/* Safety indicator */}
      {showSafety && pot.plants.some(pId => PLANTS[pId]?.toxic) && (
        <div className="safety-warning">⚠️ Giftig</div>
      )}

      {/* Water indicator */}
      {showWater && (
        <div className="water-indicator">
          {Array.from({ length: 3 }, (_, i) => (
            <span key={i} style={{ opacity: i < waterNeedTotal ? 1 : 0.2, fontSize: 12 }}>💧</span>
          ))}
        </div>
      )}

      {/* Pot SVG */}
      <div className="pot-svg-container">{getPotSVG()}</div>

      {/* Plant icons layer */}
      <div className="plant-icons-layer">
        {pot.plants.map((plantId, idx) => {
          const plant = PLANTS[plantId];
          if (!plant) return null;
          return (
            <div
              key={plantId}
              className={`plant-chip ${hoveredPlant === plantId ? 'hovered' : ''} ${plantId === highlightedPlant ? 'highlighted' : ''}`}
              draggable
              onDragStart={(e) => onDragStart(e, plantId, pot.id)}
              onClick={(e) => { e.stopPropagation(); onPlantClick(plantId); }}
              onMouseEnter={() => setHoveredPlant(plantId)}
              onMouseLeave={() => setHoveredPlant(null)}
              style={{ '--plant-color': plant.color }}
            >
              <PlantIcon plantId={plantId} size={plantIconSize} animated={animated} />
              {pot.size !== 'small' && (
                <span className="plant-chip-name">{plant.name}</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Pot label */}
      <div className="pot-label">
        <strong>{pot.label}</strong>
        <small>{pot.liters}L</small>
      </div>

      {/* Tooltip */}
      <PlantTooltip plantId={hoveredPlant} visible={!!hoveredPlant} />
    </div>
  );
};

// Utility: darken a hex color
function darken(hex, amount) {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, (num >> 16) - amount);
  const g = Math.max(0, ((num >> 8) & 0xff) - amount);
  const b = Math.max(0, (num & 0xff) - amount);
  return `rgb(${r},${g},${b})`;
}

export default PotShape;
