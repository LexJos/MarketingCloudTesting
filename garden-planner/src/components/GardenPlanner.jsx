import React, { useState, useCallback, useRef } from 'react';
import { INITIAL_POTS, PLANTS } from '../data/gardenData';
import PotShape from './PotShape';
import ShoppingList from './ShoppingList';
import WaterSchedule from './WaterSchedule';

const FencePost = () => (
  <svg width="20" height="400" viewBox="0 0 20 400" style={{ position: 'absolute', right: 0, top: 0 }}>
    <rect x="2" y="0" width="16" height="400" fill="#8B5E3C" rx="2" />
    <rect x="4" y="0" width="4" height="400" fill="#A0714F" opacity="0.4" rx="1" />
    {[0, 60, 120, 180, 240, 300, 360].map(y => (
      <rect key={y} x="0" y={y} width="20" height="8" fill="#6B4226" rx="1" />
    ))}
  </svg>
);

const GardenPlanner = () => {
  const [pots, setPots] = useState(INITIAL_POTS);
  const [highlightedPlant, setHighlightedPlant] = useState(null);
  const [dragOver, setDragOver] = useState(null);
  const [showSafety, setShowSafety] = useState(false);
  const [showWater, setShowWater] = useState(false);
  const [showShopping, setShowShopping] = useState(false);
  const [showWaterSchedule, setShowWaterSchedule] = useState(false);
  const [animated, setAnimated] = useState(true);
  const gardenRef = useRef(null);

  const dragData = useRef(null);

  const handlePlantClick = useCallback((plantId) => {
    setHighlightedPlant(prev => prev === plantId ? null : plantId);
  }, []);

  const handleDragStart = useCallback((e, plantId, fromPotId) => {
    dragData.current = { plantId, fromPotId };
    e.dataTransfer.effectAllowed = 'move';
    // Set drag image
    const el = e.currentTarget;
    e.dataTransfer.setDragImage(el, 20, 20);
  }, []);

  const handleDragOver = useCallback((potId) => {
    setDragOver(potId);
  }, []);

  const handleDrop = useCallback((e, toPotId) => {
    e.preventDefault();
    if (!dragData.current) return;
    const { plantId, fromPotId } = dragData.current;
    if (fromPotId === toPotId) { setDragOver(null); return; }

    setPots(prev => {
      const newPots = { ...prev };
      const fromPot = { ...newPots[fromPotId], plants: [...newPots[fromPotId].plants] };
      const toPot = { ...newPots[toPotId], plants: [...newPots[toPotId].plants] };

      // Remove from source, add to target (if not already there)
      fromPot.plants = fromPot.plants.filter(p => p !== plantId);
      if (!toPot.plants.includes(plantId)) {
        toPot.plants.push(plantId);
      }

      newPots[fromPotId] = fromPot;
      newPots[toPotId] = toPot;
      return newPots;
    });

    dragData.current = null;
    setDragOver(null);
  }, []);

  const handleExportSVG = () => {
    if (!gardenRef.current) return;
    const svgContent = gardenRef.current.innerHTML;
    const blob = new Blob(
      [`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800">${svgContent}</svg>`],
      { type: 'image/svg+xml' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tuinplan-lex.svg';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPNG = () => {
    alert('Tip: Gebruik de browseroptie "Afdrukken → Opslaan als PDF" of maak een screenshot met Ctrl+Shift+S om de tuinplanner op te slaan.');
  };

  const largePots = Object.values(pots).filter(p => p.section === 'large');
  const mediumPots = Object.values(pots).filter(p => p.section === 'medium');
  const fencePots = Object.values(pots).filter(p => p.section === 'fence');

  // Determine which pots to highlight
  const highlightedPotIds = highlightedPlant
    ? Object.values(pots).filter(p => p.plants.includes(highlightedPlant)).map(p => p.id)
    : [];

  const triggerReAnimation = () => {
    setAnimated(false);
    setTimeout(() => setAnimated(true), 50);
  };

  return (
    <div className="garden-planner">
      {/* Header */}
      <header className="garden-header">
        <div className="header-title">
          <span className="header-icon">🌱</span>
          <div>
            <h1>Lex's Tuinplanner</h1>
            <p>Interactief pottenplan – sleep planten, klik voor info</p>
          </div>
        </div>
        <div className="header-controls">
          <button
            className={`tool-btn ${showSafety ? 'active' : ''}`}
            onClick={() => setShowSafety(s => !s)}
            title="Veiligheidscheck (giftige planten)"
          >
            ⚠️ Veiligheid
          </button>
          <button
            className={`tool-btn ${showWater ? 'active' : ''}`}
            onClick={() => setShowWater(s => !s)}
            title="Waterbehoefte per pot"
          >
            💧 Water
          </button>
          <button className="tool-btn" onClick={() => setShowWaterSchedule(true)}>
            🗓️ Schema
          </button>
          <button className="tool-btn" onClick={() => setShowShopping(true)}>
            🛒 Lijst
          </button>
          <button className="tool-btn" onClick={triggerReAnimation} title="Herstart groeanimatie">
            🌱 Animatie
          </button>
          <button className="tool-btn export-btn" onClick={handleExportPNG}>
            📷 Export
          </button>
        </div>
      </header>

      {/* Legend */}
      <div className="legend-bar">
        <div className="legend-item"><span className="legend-dot" style={{ background: '#40916c' }} />Groente</div>
        <div className="legend-item"><span className="legend-dot" style={{ background: '#f72585' }} />Bloem</div>
        <div className="legend-item"><span className="legend-dot" style={{ background: '#7209b7' }} />Kruid</div>
        <div className="legend-sep" />
        {highlightedPlant && (
          <div className="legend-active">
            <span>Gemarkeerd: </span>
            <strong style={{ color: PLANTS[highlightedPlant]?.color }}>
              {PLANTS[highlightedPlant]?.name}
            </strong>
            <button onClick={() => setHighlightedPlant(null)} className="clear-btn">✕</button>
          </div>
        )}
      </div>

      {/* Main garden area */}
      <div className="garden-canvas" ref={gardenRef}>
        {/* Large pots - LEFT */}
        <section className="pots-section large-section">
          <div className="section-label">
            <span className="section-icon">🏺</span>
            <span>Grote potten (A–F)</span>
          </div>
          <div className="pots-grid large-grid">
            {largePots.map(pot => (
              <PotShape
                key={pot.id}
                pot={pot}
                highlighted={highlightedPotIds.includes(pot.id)}
                highlightedPlant={highlightedPlant}
                onPlantClick={handlePlantClick}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                isDragOver={dragOver === pot.id}
                showWater={showWater}
                showSafety={showSafety}
                animated={animated}
              />
            ))}
          </div>
        </section>

        {/* Medium pots - MIDDLE */}
        <section className="pots-section medium-section">
          <div className="section-label">
            <span className="section-icon">🪴</span>
            <span>Medium potten (G–I)</span>
          </div>
          <div className="pots-grid medium-grid">
            {mediumPots.map(pot => (
              <PotShape
                key={pot.id}
                pot={pot}
                highlighted={highlightedPotIds.includes(pot.id)}
                highlightedPlant={highlightedPlant}
                onPlantClick={handlePlantClick}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                isDragOver={dragOver === pot.id}
                showWater={showWater}
                showSafety={showSafety}
                animated={animated}
              />
            ))}
          </div>
        </section>

        {/* Small fence pots - RIGHT */}
        <section className="pots-section fence-section">
          <div className="section-label">
            <span className="section-icon">🌼</span>
            <span>Schutting (1–5)</span>
          </div>
          <div className="fence-column">
            <div className="fence-rail top-rail" />
            <div className="fence-pots-row">
              {fencePots.map(pot => (
                <PotShape
                  key={pot.id}
                  pot={pot}
                  highlighted={highlightedPotIds.includes(pot.id)}
                  highlightedPlant={highlightedPlant}
                  onPlantClick={handlePlantClick}
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  isDragOver={dragOver === pot.id}
                  showWater={showWater}
                  showSafety={showSafety}
                  animated={animated}
                />
              ))}
            </div>
            <div className="fence-wall">
              <div className="fence-plank-pattern">
                {Array.from({ length: 8 }, (_, i) => (
                  <div key={i} className="fence-plank" />
                ))}
              </div>
            </div>
            <div className="fence-rail bottom-rail" />
          </div>
        </section>
      </div>

      {/* Drag hint */}
      <div className="drag-hint">
        ↔ Sleep planten tussen potten om combinaties aan te passen &nbsp;·&nbsp;
        Klik op een plant om alle potten met die plant te markeren
      </div>

      {/* Modals */}
      {showShopping && (
        <ShoppingList pots={pots} onClose={() => setShowShopping(false)} />
      )}
      {showWaterSchedule && (
        <WaterSchedule pots={pots} onClose={() => setShowWaterSchedule(false)} />
      )}
    </div>
  );
};

export default GardenPlanner;
