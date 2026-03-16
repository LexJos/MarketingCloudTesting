import React from 'react';

// SVG plant illustrations as small icons
const PlantIcon = ({ plantId, size = 24, animated = false }) => {
  const baseProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    style: animated ? { animation: 'growIn 0.6s ease-out' } : {},
  };

  switch (plantId) {
    case 'cherry_tomato':
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="14" r="7" fill="#e63946" />
          <ellipse cx="12" cy="7" rx="1.5" ry="3" fill="#2d6a4f" transform="rotate(-10 12 7)" />
          <ellipse cx="12" cy="7" rx="1.5" ry="3" fill="#2d6a4f" transform="rotate(15 12 7)" />
          <circle cx="9" cy="13" r="1.5" fill="#ff6b6b" opacity="0.5" />
        </svg>
      );
    case 'pepper':
      return (
        <svg {...baseProps}>
          <path d="M12 4 C12 4 10 6 10 10 L10 18 C10 19 11 20 12 20 C13 20 14 19 14 18 L14 10 C14 6 12 4 12 4Z" fill="#f4a261" />
          <path d="M12 4 C14 3 16 5 15 7" stroke="#2d6a4f" strokeWidth="1.5" fill="none" />
          <ellipse cx="9.5" cy="13" rx="1" ry="2.5" fill="#f9c74f" opacity="0.4" />
        </svg>
      );
    case 'zucchini':
      return (
        <svg {...baseProps}>
          <rect x="3" y="10" width="18" height="6" rx="3" fill="#40916c" />
          <rect x="3" y="11" width="18" height="2" rx="1" fill="#52b788" opacity="0.5" />
          <path d="M18 8 C20 9 21 11 21 13" stroke="#2d6a4f" strokeWidth="1.5" fill="none" />
          <circle cx="4" cy="13" r="2" fill="#74c69d" />
        </svg>
      );
    case 'sage':
      return (
        <svg {...baseProps}>
          <ellipse cx="8" cy="14" rx="4" ry="6" fill="#74c69d" transform="rotate(-20 8 14)" />
          <ellipse cx="16" cy="14" rx="4" ry="6" fill="#52b788" transform="rotate(20 16 14)" />
          <line x1="12" y1="20" x2="12" y2="10" stroke="#2d6a4f" strokeWidth="1.5" />
          <circle cx="12" cy="7" r="2" fill="#9d4edd" />
          <circle cx="10" cy="5" r="1.5" fill="#7b2d8b" />
          <circle cx="14" cy="5" r="1.5" fill="#c77dff" />
        </svg>
      );
    case 'lavender':
      return (
        <svg {...baseProps}>
          <line x1="12" y1="22" x2="12" y2="10" stroke="#52b788" strokeWidth="1.5" />
          <ellipse cx="12" cy="8" rx="3" ry="5" fill="#9d4edd" />
          <ellipse cx="12" cy="7" rx="2" ry="3.5" fill="#c77dff" opacity="0.6" />
          <ellipse cx="8" cy="12" rx="2" ry="1" fill="#74c69d" transform="rotate(-30 8 12)" />
          <ellipse cx="16" cy="12" rx="2" ry="1" fill="#74c69d" transform="rotate(30 16 12)" />
        </svg>
      );
    case 'zinnia':
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="3" fill="#f9c74f" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={i}
              cx="12"
              cy="5"
              rx="2.5"
              ry="4"
              fill={['#e63946', '#f4a261', '#f9c74f', '#e63946', '#c77dff', '#f4a261', '#e63946', '#f9c74f'][i]}
              transform={`rotate(${angle} 12 12)`}
              opacity="0.9"
            />
          ))}
          <line x1="12" y1="15" x2="12" y2="22" stroke="#40916c" strokeWidth="1.5" />
        </svg>
      );
    case 'bidens':
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="10" r="2.5" fill="#f9c74f" />
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse
              key={i}
              cx="12"
              cy="5"
              rx="1.5"
              ry="3.5"
              fill="#ffd60a"
              transform={`rotate(${angle} 12 10)`}
            />
          ))}
          <path d="M12 13 C10 16 8 18 6 20" stroke="#40916c" strokeWidth="1.5" fill="none" />
          <ellipse cx="7" cy="18" rx="2" ry="1" fill="#52b788" transform="rotate(-30 7 18)" />
        </svg>
      );
    case 'borage':
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="11" r="2" fill="#eeefff" />
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <ellipse
              key={i}
              cx="12"
              cy="5.5"
              rx="2.5"
              ry="4"
              fill="#4361ee"
              transform={`rotate(${angle} 12 11)`}
              opacity="0.85"
            />
          ))}
          <line x1="12" y1="14" x2="12" y2="22" stroke="#40916c" strokeWidth="1.5" />
          <ellipse cx="8" cy="18" rx="2.5" ry="1.2" fill="#52b788" transform="rotate(-25 8 18)" />
        </svg>
      );
    case 'cosmos':
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="11" r="2" fill="#ffe066" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={i}
              cx="12"
              cy="5"
              rx="2"
              ry="4.5"
              fill={i % 2 === 0 ? '#f72585' : '#ff85c2'}
              transform={`rotate(${angle} 12 11)`}
              opacity="0.85"
            />
          ))}
          <line x1="12" y1="14" x2="12" y2="22" stroke="#40916c" strokeWidth="1.5" />
        </svg>
      );
    case 'alyssum':
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="8" fill="#e9ecef" opacity="0.3" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
            <circle
              key={i}
              cx={12 + 6 * Math.cos((angle * Math.PI) / 180)}
              cy={12 + 6 * Math.sin((angle * Math.PI) / 180)}
              r="2"
              fill="white"
              stroke="#dee2e6"
              strokeWidth="0.5"
            />
          ))}
          <circle cx="12" cy="12" r="2.5" fill="#ffd700" />
        </svg>
      );
    case 'marigold':
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="11" r="2.5" fill="#f9a825" />
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((angle, i) => (
            <ellipse
              key={i}
              cx="12"
              cy="5"
              rx="2"
              ry="4"
              fill={i % 2 === 0 ? '#fb8500' : '#ffd166'}
              transform={`rotate(${angle} 12 11)`}
              opacity="0.9"
            />
          ))}
          <line x1="12" y1="14" x2="12" y2="22" stroke="#40916c" strokeWidth="1.5" />
        </svg>
      );
    case 'basil':
      return (
        <svg {...baseProps}>
          <ellipse cx="12" cy="15" rx="5" ry="6" fill="#40916c" />
          <ellipse cx="8" cy="11" rx="4" ry="5" fill="#52b788" transform="rotate(-15 8 11)" />
          <ellipse cx="16" cy="11" rx="4" ry="5" fill="#74c69d" transform="rotate(15 16 11)" />
          <line x1="12" y1="20" x2="12" y2="22" stroke="#2d6a4f" strokeWidth="1.5" />
        </svg>
      );
    case 'petunia':
      return (
        <svg {...baseProps}>
          <ellipse cx="12" cy="13" rx="8" ry="6" fill="#c77dff" />
          <ellipse cx="12" cy="13" rx="5" ry="3.5" fill="#9d4edd" opacity="0.5" />
          <circle cx="12" cy="11" r="1.5" fill="#ffe066" />
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <line
              key={i}
              x1="12"
              y1="11"
              x2={12 + 3 * Math.cos((angle * Math.PI) / 180)}
              y2={11 + 3 * Math.sin((angle * Math.PI) / 180)}
              stroke="#ffd166"
              strokeWidth="0.8"
            />
          ))}
          <line x1="12" y1="19" x2="12" y2="22" stroke="#40916c" strokeWidth="1.5" />
        </svg>
      );
    case 'nasturtium':
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="7" fill="#ff7c43" opacity="0.9" />
          <circle cx="12" cy="12" r="4" fill="#ffa500" opacity="0.6" />
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <line
              key={i}
              x1="12"
              y1="12"
              x2={12 + 6 * Math.cos((angle * Math.PI) / 180)}
              y2={12 + 6 * Math.sin((angle * Math.PI) / 180)}
              stroke="#cc5500"
              strokeWidth="0.8"
            />
          ))}
          <line x1="12" y1="19" x2="12" y2="22" stroke="#40916c" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="8" fill="#adb5bd" />
          <text x="12" y="16" textAnchor="middle" fontSize="10" fill="white">?</text>
        </svg>
      );
  }
};

export default PlantIcon;
