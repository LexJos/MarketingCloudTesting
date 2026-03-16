import React from 'react';
import { PLANTS, WATER_NEEDS } from '../data/gardenData';

const WaterSchedule = ({ pots, onClose }) => {
  const potList = Object.values(pots);

  const getMaxWater = (plantIds) => {
    let max = 0;
    plantIds.forEach(id => {
      const p = PLANTS[id];
      if (!p) return;
      const w = { weinig: 1, matig: 2, veel: 3 }[p.water] || 0;
      if (w > max) max = w;
    });
    return max;
  };

  const groups = [
    { level: 3, label: 'Dagelijks water geven', icon: '💧💧💧', pots: potList.filter(p => getMaxWater(p.plants) === 3), color: '#0096c7' },
    { level: 2, label: 'Elke 2 dagen', icon: '💧💧', pots: potList.filter(p => getMaxWater(p.plants) === 2), color: '#48cae4' },
    { level: 1, label: 'Tweemaal per week', icon: '💧', pots: potList.filter(p => getMaxWater(p.plants) === 1), color: '#90e0ef' },
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box water-schedule" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>💧 Waterschema</h2>
          <button onClick={onClose} className="close-btn">✕</button>
        </div>

        <p className="modal-subtitle">Gebaseerd op de droogste periode (zomers)</p>

        {groups.map(group => (
          <div key={group.level} className="water-group">
            <div className="water-group-header" style={{ borderLeft: `4px solid ${group.color}` }}>
              <span className="water-drops">{group.icon}</span>
              <strong>{group.label}</strong>
              <span className="pot-count">{group.pots.length} pot(ten)</span>
            </div>
            <div className="water-pot-list">
              {group.pots.map(pot => (
                <div key={pot.id} className="water-pot-item">
                  <span className="water-pot-name">{pot.label}</span>
                  <div className="water-pot-plants">
                    {pot.plants.map(pId => {
                      const plant = PLANTS[pId];
                      return plant ? (
                        <span key={pId} className="mini-plant-tag">{plant.emoji} {plant.name}</span>
                      ) : null;
                    })}
                  </div>
                  <span className="water-liters">🪣 {pot.liters}L</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="water-tip">
          <span>💡 Tip:</span> Geef water vroeg in de ochtend of laat in de avond voor beste resultaat.
          Bij warme dagen controleer je potten 2x per dag.
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Sluiten</button>
        </div>
      </div>
    </div>
  );
};

export default WaterSchedule;
