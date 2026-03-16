import React from 'react';
import { PLANTS, WATER_NEEDS } from '../data/gardenData';
import PlantIcon from './PlantIcon';

const PlantTooltip = ({ plantId, visible }) => {
  if (!visible || !plantId) return null;
  const plant = PLANTS[plantId];
  if (!plant) return null;

  const water = WATER_NEEDS[plant.water];
  const drops = Array.from({ length: 3 }, (_, i) => (
    <span key={i} style={{ opacity: i < water.drops ? 1 : 0.25, fontSize: 16 }}>💧</span>
  ));

  return (
    <div className="plant-tooltip">
      <div className="tooltip-header">
        <PlantIcon plantId={plantId} size={32} />
        <div>
          <strong>{plant.name}</strong>
          <span className="plant-type-badge" data-type={plant.type}>
            {plant.type === 'vegetable' ? '🥗 Groente' : plant.type === 'herb' ? '🌿 Kruid' : '🌸 Bloem'}
          </span>
        </div>
      </div>
      <div className="tooltip-details">
        <div className="tooltip-row">
          <span className="tooltip-icon">{plant.sun === 'vol zon' ? '☀️' : '⛅'}</span>
          <span>{plant.sun}</span>
        </div>
        <div className="tooltip-row">
          <span className="tooltip-icon">{drops}</span>
          <span>{plant.water} water</span>
        </div>
        <div className="tooltip-row">
          <span className="tooltip-icon">🍽️</span>
          <span>Voeding: {plant.food}</span>
        </div>
        {plant.attractsBees && (
          <div className="tooltip-row bee-row">
            <span className="tooltip-icon">🐝</span>
            <span>Trekt bijen aan!</span>
          </div>
        )}
        {plant.toxic && (
          <div className="tooltip-row toxic-row">
            <span className="tooltip-icon">⚠️</span>
            <span>Giftig voor dieren!</span>
          </div>
        )}
        <div className="tooltip-notes">{plant.notes}</div>
      </div>
    </div>
  );
};

export default PlantTooltip;
