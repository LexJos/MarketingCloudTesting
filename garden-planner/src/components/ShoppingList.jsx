import React, { useState } from 'react';
import { PLANTS } from '../data/gardenData';
import PlantIcon from './PlantIcon';

const ShoppingList = ({ pots, onClose }) => {
  const [checked, setChecked] = useState({});

  // Collect all unique plants across all pots
  const allPlants = {};
  Object.values(pots).forEach(pot => {
    pot.plants.forEach(plantId => {
      if (!allPlants[plantId]) allPlants[plantId] = { count: 0, pots: [] };
      allPlants[plantId].count += 1;
      allPlants[plantId].pots.push(pot.label);
    });
  });

  const toggleCheck = (id) => setChecked(prev => ({ ...prev, [id]: !prev[id] }));

  const total = Object.keys(allPlants).length;
  const done = Object.values(checked).filter(Boolean).length;

  const handlePrint = () => {
    const items = Object.entries(allPlants)
      .map(([id, { count, pots }]) => {
        const plant = PLANTS[id];
        return `${checked[id] ? '✓' : '○'} ${plant?.name} (${count}x) - ${pots.join(', ')}`;
      })
      .join('\n');
    const w = window.open('', '_blank');
    w.document.write(`<pre style="font-family:monospace;padding:20px">Boodschappenlijst Tuin\n${'='.repeat(40)}\n\n${items}\n\n${done}/${total} gekocht</pre>`);
    w.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box shopping-list" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🛒 Boodschappenlijst</h2>
          <div className="progress-bar-wrap">
            <div className="progress-bar" style={{ width: `${(done / total) * 100}%` }} />
          </div>
          <span className="progress-text">{done}/{total} gekocht</span>
          <button onClick={onClose} className="close-btn">✕</button>
        </div>

        <div className="shopping-items">
          {Object.entries(allPlants).map(([plantId, { count, pots: potList }]) => {
            const plant = PLANTS[plantId];
            if (!plant) return null;
            return (
              <div
                key={plantId}
                className={`shopping-item ${checked[plantId] ? 'checked' : ''}`}
                onClick={() => toggleCheck(plantId)}
              >
                <input
                  type="checkbox"
                  checked={!!checked[plantId]}
                  onChange={() => toggleCheck(plantId)}
                  onClick={e => e.stopPropagation()}
                />
                <PlantIcon plantId={plantId} size={28} />
                <div className="item-info">
                  <strong>{plant.name}</strong>
                  <small>{count}× &nbsp;|&nbsp; {potList.join(', ')}</small>
                </div>
                <span className="item-type" data-type={plant.type}>
                  {plant.type === 'vegetable' ? '🥗' : plant.type === 'herb' ? '🌿' : '🌸'}
                </span>
              </div>
            );
          })}
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={handlePrint}>🖨️ Afdrukken</button>
          <button className="btn btn-secondary" onClick={onClose}>Sluiten</button>
        </div>
      </div>
    </div>
  );
};

export default ShoppingList;
