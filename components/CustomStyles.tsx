import React from 'react';
import { BackgroundMode, SubjectTheme } from '../types';

interface CustomStylesProps {
  primaryColor: string;
  backgroundMode: BackgroundMode;
  subjectTheme: SubjectTheme;
}

const CustomStyles: React.FC<CustomStylesProps> = ({ primaryColor, backgroundMode, subjectTheme }) => {
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 255, g: 255, b: 255 };
  };

  const { r, g, b } = hexToRgb(primaryColor);
  
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  const btnTextColor = brightness > 128 ? '#09090b' : '#ffffff';

  let backgroundCss = '';

  switch (backgroundMode) {
    case 'grid':
      backgroundCss = `
        background-color: #09090b;
        background-image: 
          linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
        background-size: 30px 30px;
        background-position: center top;
      `;
      break;
    case 'dots':
      backgroundCss = `
        background-color: #050505;
        background-image: radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px);
        background-size: 20px 20px;
      `;
      break;
    case 'aurora':
      backgroundCss = `
        background: linear-gradient(-45deg, #0f0c29, #302b63, #24243e, #1a1a1a);
        background-size: 400% 400%;
        animation: gradientBG 15s ease infinite;
      `;
      break;
    case 'ocean':
      backgroundCss = `
        background: linear-gradient(270deg, #0f2027, #203a43, #2c5364);
        background-size: 600% 600%;
        animation: gradientBG 25s ease infinite;
      `;
      break;
    case 'sunset':
      backgroundCss = `
        background: linear-gradient(135deg, #2b1055, #7597de, #2b1055);
        background-size: 400% 400%;
        animation: gradientBG 20s ease infinite;
      `;
      break;
    case 'stars':
      backgroundCss = `
        background-color: #050505;
        background-image: 
          radial-gradient(white, rgba(255,255,255,.2) 2px, transparent 3px),
          radial-gradient(white, rgba(255,255,255,.15) 1px, transparent 2px),
          radial-gradient(white, rgba(255,255,255,.1) 2px, transparent 3px);
        background-size: 550px 550px, 350px 350px, 250px 250px;
        background-position: 0 0, 40px 60px, 130px 270px;
        animation: starsAnimation 100s linear infinite;
      `;
      break;
    case 'solid':
      backgroundCss = `
        background-color: #09090b;
      `;
      break;
    case 'default':
    default:
      backgroundCss = `
        background: radial-gradient(circle at top center, #27272a 0%, #09090b 60%, #000000 100%);
      `;
      break;
  }

  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@500;600;700&display=swap');
      
      :root {
        --bg-app: #09090b; /* Zinc 950 */
        --bg-card: rgba(24, 24, 27, 0.7); /* Zinc 900 semi-transparent */
        --bg-input: rgba(9, 9, 11, 0.6);
        
        /* Dynamic Primary Theme */
        --primary-color: ${primaryColor};
        --primary-glow: rgba(${r}, ${g}, ${b}, 0.25);
        --primary-glow-subtle: rgba(${r}, ${g}, ${b}, 0.1);
        
        --border-subtle: rgba(255, 255, 255, 0.1);
        --border-highlight: rgba(255, 255, 255, 0.5);
        
        --text-main: #f4f4f5;
        --text-muted: #a1a1aa;
        --success: #10b981; /* Emerald 500 */
        --warning: #f59e0b; /* Amber 500 */
        
        --btn-text: ${btnTextColor};
      }

      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        font-family: 'Rajdhani', sans-serif;
        background: var(--bg-app);
        color: var(--text-main);
      }

      @keyframes gradientBG {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      
      @keyframes starsAnimation {
        from { background-position: 0 0, 40px 60px, 130px 270px; }
        to { background-position: 550px 550px, 390px 410px, 380px 520px; }
      }

      .app {
        min-height: 100vh;
        width: 100%;
        ${backgroundCss}
        transition: background 0.5s ease;
      }

      .header {
        background: rgba(24, 24, 27, 0.8);
        backdrop-filter: blur(10px);
        border-bottom: 1px solid var(--border-highlight);
        padding: 1.5rem;
        box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
        position: relative;
        z-index: 50;
      }

      .header-content {
        max-width: 1400px;
        margin: 0 auto;
        display: flex;
        justify-content: center;
        align-items: center;
        position: relative;
      }

      .header h1 {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 3rem;
        color: var(--primary-color);
        text-transform: uppercase;
        letter-spacing: 6px;
        text-shadow: 0 0 30px var(--primary-glow);
      }
      
      .badges-container {
        position: absolute;
        right: 0;
        display: flex;
        gap: 1rem;
        align-items: center;
      }

      .streak-badge {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        background: rgba(10, 10, 10, 0.6);
        border: 1px solid rgba(245, 158, 11, 0.4); 
        padding: 0.5rem 1.2rem;
        border-radius: 50px;
        box-shadow: 0 0 15px rgba(245, 158, 11, 0.1);
        backdrop-filter: blur(5px);
        transition: all 0.3s ease;
      }

      .streak-badge:hover {
        transform: scale(1.02);
        background: rgba(20, 10, 10, 0.8);
        border-color: var(--warning);
        box-shadow: 0 0 25px rgba(245, 158, 11, 0.2);
      }

      .streak-count {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 2rem;
        color: #fff;
        line-height: 0.9;
      }

      .streak-label {
        font-size: 0.75rem;
        text-transform: uppercase;
        color: var(--warning);
        font-weight: 700;
        letter-spacing: 2px;
        display: flex;
        flex-direction: column;
        line-height: 1.1;
      }

      .fire-icon {
        color: var(--warning);
        filter: drop-shadow(0 0 5px rgba(245, 158, 11, 0.5));
        animation: pulse-fire 2.5s infinite ease-in-out;
      }
      
      .title-badge {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        background: rgba(10, 10, 10, 0.6);
        border: 1px solid var(--primary-color); 
        padding: 0.5rem 1.5rem;
        border-radius: 50px;
        box-shadow: 0 0 15px var(--primary-glow-subtle);
        backdrop-filter: blur(5px);
        transition: all 0.3s ease;
      }
      
      .title-badge:hover {
        transform: scale(1.02);
        background: rgba(20, 10, 10, 0.8);
        box-shadow: 0 0 25px var(--primary-glow);
      }
      
      .title-text {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.5rem;
        color: #fff;
        letter-spacing: 1px;
        white-space: nowrap;
      }
      
      .title-label {
        font-size: 0.75rem;
        text-transform: uppercase;
        color: var(--primary-color);
        font-weight: 700;
        letter-spacing: 2px;
        display: flex;
        flex-direction: column;
        line-height: 1.1;
        text-align: right;
      }
      
      .trophy-icon {
        color: var(--primary-color);
        filter: drop-shadow(0 0 5px var(--primary-glow));
      }

      @keyframes pulse-fire {
        0% { filter: drop-shadow(0 0 2px rgba(245, 158, 11, 0.3)); transform: scale(1); opacity: 0.9; }
        50% { filter: drop-shadow(0 0 10px rgba(245, 158, 11, 0.6)); transform: scale(1.1); opacity: 1; }
        100% { filter: drop-shadow(0 0 2px rgba(245, 158, 11, 0.3)); transform: scale(1); opacity: 0.9; }
      }

      .tabs {
        position: fixed;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1rem;
        z-index: 100;
        background: rgba(9, 9, 11, 0.8);
        backdrop-filter: blur(10px);
        border-right: 1px solid var(--border-subtle);
        border-radius: 0 12px 12px 0;
      }

      .tab {
        background: transparent;
        border: 1px solid var(--border-subtle);
        padding: 0.875rem;
        color: var(--text-muted);
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
        width: 48px;
        height: 48px;
        position: relative;
      }

      .tab:hover {
        color: #fff;
        background: rgba(255,255,255,0.05);
        border-color: rgba(255,255,255,0.2);
        transform: translateX(4px);
      }

      .tab.active {
        background: rgba(255, 255, 255, 0.1);
        color: var(--primary-color);
        border-color: var(--primary-color);
        box-shadow: 0 0 20px var(--primary-glow-subtle);
        transform: translateX(4px);
      }

      .tab::after {
        content: attr(title);
        position: absolute;
        left: 100%;
        margin-left: 12px;
        background: rgba(0, 0, 0, 0.95);
        color: #fff;
        padding: 0.5rem 0.75rem;
        border-radius: 6px;
        font-size: 0.875rem;
        white-space: nowrap;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s ease;
        font-family: 'Rajdhani', sans-serif;
        font-weight: 600;
        letter-spacing: 1px;
        border: 1px solid var(--border-subtle);
      }

      .tab:hover::after {
        opacity: 1;
      }

      .content {
        padding: 2rem 1.5rem 2rem 5.5rem;
        max-width: 1400px;
        margin: 0 auto;
      }

      /* MUSIC PLAYER STYLES */
      .music-toggle-btn {
        position: fixed;
        top: 1.5rem;
        left: 1.5rem;
        width: 50px;
        height: 50px;
        background: rgba(24, 24, 27, 0.9);
        backdrop-filter: blur(10px);
        border: 1px solid var(--border-subtle);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s ease;
        z-index: 1000;
        color: var(--text-muted);
      }

      .music-toggle-btn:hover {
        background: rgba(255, 255, 255, 0.1);
        border-color: var(--primary-color);
        color: var(--primary-color);
        transform: translateY(-2px);
        box-shadow: 0 4px 15px var(--primary-glow-subtle);
      }

      .music-player-panel {
        position: fixed;
        top: 5rem;
        left: 1.5rem;
        width: 280px;
        background: rgba(24, 24, 27, 0.95);
        backdrop-filter: blur(15px);
        border: 1px solid var(--border-subtle);
        border-radius: 12px;
        padding: 1rem;
        z-index: 999;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
        animation: slideDown 0.3s ease;
      }

      @keyframes slideDown {
        from {
          opacity: 0;
          transform: translateY(-10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .music-player-header {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        margin-bottom: 1rem;
      }

      .music-player-header h4 {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.3rem;
        letter-spacing: 2px;
        color: #fff;
        margin: 0;
      }

      .close-btn {
        background: transparent;
        border: none;
        color: var(--text-muted);
        font-size: 1.8rem;
        cursor: pointer;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        transition: all 0.2s ease;
        line-height: 1;
      }

      .close-btn:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #fff;
      }

      .music-player-content {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .music-url-input {
        background: rgba(9, 9, 11, 0.5);
        border: 1px solid var(--border-subtle);
        border-radius: 6px;
        padding: 0.65rem;
        color: #fff;
        font-size: 0.85rem;
        font-family: 'Rajdhani', sans-serif;
        transition: all 0.2s ease;
      }

      .music-url-input:focus {
        outline: none;
        border-color: var(--primary-color);
        background: rgba(9, 9, 11, 0.7);
        box-shadow: 0 0 10px var(--primary-glow-subtle);
      }

      .music-url-input::placeholder {
        color: var(--text-muted);
        font-size: 0.8rem;
      }

      .btn-small {
        padding: 0.6rem 1.2rem;
        font-size: 0.95rem;
        min-width: auto;
      }

      .music-controls {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        margin-top: 0.75rem;
        padding: 0.75rem;
        background: rgba(9, 9, 11, 0.4);
        border: 1px solid var(--border-subtle);
        border-radius: 8px;
      }

      .music-status {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0.5rem 0;
      }

      .music-indicator {
        font-size: 1.5rem;
      }

      .music-text {
        font-family: 'Rajdhani', sans-serif;
        font-size: 0.9rem;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .music-buttons {
        display: flex;
        gap: 0.75rem;
      }

      .volume-control {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.75rem 0;
      }

      .volume-control svg {
        color: var(--text-muted);
        flex-shrink: 0;
      }

      .volume-slider {
        flex: 1;
        height: 4px;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 2px;
        outline: none;
        -webkit-appearance: none;
        appearance: none;
      }

      .volume-slider::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 14px;
        height: 14px;
        background: var(--primary-color);
        border-radius: 50%;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .volume-slider::-webkit-slider-thumb:hover {
        transform: scale(1.2);
        box-shadow: 0 0 8px var(--primary-glow-subtle);
      }

      .volume-slider::-moz-range-thumb {
        width: 14px;
        height: 14px;
        background: var(--primary-color);
        border-radius: 50%;
        border: none;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .volume-slider::-moz-range-thumb:hover {
        transform: scale(1.2);
        box-shadow: 0 0 8px var(--primary-glow-subtle);
      }

      .volume-value {
        font-family: 'Rajdhani', sans-serif;
        font-size: 0.85rem;
        color: var(--text-muted);
        min-width: 40px;
        text-align: right;
      }

      .btn-control {
        flex: 1;
        padding: 0.6rem 1rem;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid var(--border-subtle);
        border-radius: 6px;
        color: #fff;
        font-family: 'Rajdhani', sans-serif;
        font-size: 0.85rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .btn-control:hover:not(:disabled) {
        background: rgba(255, 255, 255, 0.1);
        border-color: var(--primary-color);
        transform: translateY(-1px);
      }

      .btn-control:disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }

      .btn-stop {
        background: rgba(239, 68, 68, 0.1);
        border-color: rgba(239, 68, 68, 0.3);
      }

      .btn-stop:hover:not(:disabled) {
        background: rgba(239, 68, 68, 0.2);
        border-color: rgba(239, 68, 68, 0.6);
      }

      .youtube-player-container {
        border-radius: 8px;
        overflow: hidden;
        margin-top: 0.5rem;
        border: 1px solid var(--border-subtle);
      }

      /* MUSIC PROMPT MODAL */
      .music-prompt-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(5px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease;
      }

      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      .music-prompt-modal {
        background: rgba(24, 24, 27, 0.98);
        backdrop-filter: blur(20px);
        border: 1px solid var(--border-highlight);
        border-radius: 20px;
        padding: 2.5rem;
        max-width: 450px;
        width: 90%;
        text-align: center;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.7);
        animation: scaleIn 0.3s ease;
      }

      @keyframes scaleIn {
        from {
          opacity: 0;
          transform: scale(0.9);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }

      .music-prompt-modal h3 {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.8rem;
        letter-spacing: 2px;
        color: #fff;
        margin-bottom: 1rem;
      }

      .music-prompt-modal p {
        color: var(--text-muted);
        margin-bottom: 2rem;
        line-height: 1.6;
        font-size: 1rem;
      }

      .music-prompt-buttons {
        display: flex;
        gap: 1rem;
        justify-content: center;
      }

      .music-prompt-buttons button {
        flex: 1;
        max-width: 180px;
      }

      /* COMMON CARD STYLES */
      .timer-card, .settings-card, .add-subject-card, .subject-card, .stats-card, .calendar-card, .calendar-details, .config-card, .achievements-card, .library-card {
        background: var(--bg-card);
        border: 1px solid var(--border-subtle);
        border-radius: 16px;
        padding: 1.5rem;
        backdrop-filter: blur(10px); /* Glassmorphism */
        box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
        position: relative;
        overflow: hidden;
      }
      
      .timer-card::after, .settings-card::after, .stats-card::after, .calendar-card::after, .config-card::after, .achievements-card::after, .library-card::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
      }

      .timer-card::before, .settings-card::before, .config-card::before, .achievements-card::before, .library-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: linear-gradient(90deg, transparent, var(--primary-color), transparent);
        opacity: 0.7;
      }

      /* POMODORO - CENTRO MINIMALISTA - AUMENTADO E CENTRALIZADO */
      .pomodoro-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2rem;
        max-width: 600px;
        margin: 0 auto;
        min-height: 85vh; /* Increased from 70vh to help vertical centering */
      }

      /* TIMER FLUTUANTE - SEM CARD - MAIOR */
      .timer-floating {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 2rem 1.5rem;
      }

      /* Desktop: Side-by-side layout for Focus mode */
      @media (min-width: 768px) {
        .pomodoro-container.split-view {
          display: grid;
          grid-template-columns: 1fr 1fr; /* EQUAL WIDTH */
          align-items: stretch; /* Both cards same height */
          gap: 1.5rem;
          max-width: 800px; /* Allow width to expand for side-by-side */
        }
        
        .pomodoro-container.single-view {
          display: flex;
          justify-content: center;
          max-width: 500px; /* Limit width when centered */
        }

        .secondary-card {
          margin-top: 0 !important; /* Reset inherited margin */
          height: 100%; /* Match height */
          border-top: 1px solid var(--border-subtle) !important; /* Reset specific style */
          background: var(--bg-card) !important;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
      }

      .timer-card {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 1.8rem 1.2rem; /* Reduced from 2.5rem 1.5rem */
      }

      .timer-header h2 {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 2.5rem;
        letter-spacing: 4px;
        color: #fff;
        text-align: center;
        margin-bottom: 1.5rem;
        text-shadow: 0 2px 10px rgba(0,0,0,0.5);
      }

      .timer-circle {
        position: relative;
        width: 320px;
        height: 320px;
        margin: 1rem auto;
      }

      .timer-svg {
        width: 100%;
        height: 100%;
        transform: rotate(-90deg);
        filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.15));
      }

      .timer-bg {
        fill: none;
        stroke: rgba(255,255,255,0.05);
        stroke-width: 5; /* Slightly thinner */
      }

      .timer-progress {
        fill: none;
        stroke: var(--primary-color);
        stroke-width: 5; /* Slightly thinner */
        stroke-linecap: round;
        transition: stroke-dashoffset 1s linear, stroke 0.5s ease;
        filter: drop-shadow(0 0 5px var(--primary-glow));
      }

      .timer-display {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        text-align: center;
      }

      .time-text {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 5rem;
        color: #fff;
        letter-spacing: 4px;
        line-height: 1;
        text-shadow: 0 0 20px rgba(0,0,0,0.5);
      }

      .subject-display {
        font-size: 1.1rem; /* Reduced from 1.5rem */
        color: var(--primary-color);
        margin-top: 0.2rem;
        font-weight: 600;
        letter-spacing: 1px;
        text-transform: uppercase;
        opacity: 0.9;
      }

      /* MINIMALIST CONFIG INPUTS - MAIORES */
      .time-config-row {
        display: flex;
        justify-content: center;
        gap: 3rem;
        width: 100%;
        margin-top: 2rem;
        margin-bottom: 1rem;
        padding-top: 1.5rem;
        border-top: 1px solid rgba(255,255,255,0.05);
      }

      .mini-config-item {
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .mini-label {
        font-size: 0.85rem;
        text-transform: uppercase;
        color: var(--text-muted);
        letter-spacing: 1.5px;
        margin-bottom: 0.5rem;
        font-weight: 700;
      }

      .mini-input {
        background: transparent;
        border: none;
        border-bottom: 2px solid var(--border-subtle);
        color: #fff;
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.8rem;
        text-align: center;
        width: 80px;
        padding: 0.3rem;
        transition: all 0.2s;
      }

      .mini-input:focus {
        outline: none;
        border-color: var(--primary-color);
        color: var(--primary-color);
      }
      
      .mini-input:disabled {
        opacity: 0.5;
        border-bottom-style: dashed;
      }

      .timer-controls {
        display: flex;
        gap: 1.5rem;
        justify-content: center;
        margin-top: 2rem;
        width: 100%;
      }
      
      /* Buttons - Tamanho aumentado */
      .btn-primary, .btn-secondary, .btn-danger {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.6rem;
        padding: 1rem 2rem;
        border: 1px solid;
        border-radius: 10px;
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.4rem;
        letter-spacing: 2px;
        cursor: pointer;
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        text-transform: uppercase;
      }

      .btn-primary {
        background: var(--primary-color);
        border-color: var(--primary-color);
        color: var(--btn-text); 
        box-shadow: 0 4px 15px var(--primary-glow);
        font-weight: 700;
        min-width: 150px;
      }

      .btn-primary:hover {
        filter: brightness(1.2);
        transform: translateY(-2px);
        box-shadow: 0 6px 20px var(--primary-glow);
      }

      .btn-secondary {
        background: rgba(255,255,255,0.1);
        border-color: rgba(255,255,255,0.1);
        color: #fff;
      }

      .btn-secondary:hover {
        background: rgba(255,255,255,0.2);
        transform: translateY(-2px);
      }

      .btn-danger {
        background: transparent;
        border-color: rgba(239, 68, 68, 0.4);
        color: #ef4444;
      }

      .btn-danger:hover {
        background: rgba(239, 68, 68, 0.1);
        color: #fff;
        border-color: #ef4444;
      }

      /* SUBJECTS - REDESIGN MINIMALISTA TREE VIEW */
      .subjects-container {
        animation: fadeIn 0.4s ease;
        max-width: 1000px;
        margin: 0 auto;
      }

      .add-subject-wrapper {
        background: var(--bg-card);
        border: 1px solid var(--border-subtle);
        border-radius: 50px;
        padding: 0.5rem 0.5rem 0.5rem 1.5rem;
        margin-bottom: 2.5rem;
        display: flex;
        align-items: center;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        transition: all 0.3s ease;
      }
      
      .add-subject-wrapper:focus-within {
        border-color: var(--primary-color);
        box-shadow: 0 4px 25px var(--primary-glow-subtle);
        background: rgba(20, 20, 23, 0.9);
      }

      .add-subject-input {
        flex: 1;
        background: transparent;
        border: none;
        color: #fff;
        font-family: 'Rajdhani', sans-serif;
        font-size: 1.2rem;
        outline: none;
      }
      
      .add-subject-input::placeholder {
        color: var(--text-muted);
      }
      
      .add-subject-btn {
        background: var(--primary-color);
        color: var(--btn-text);
        border: none;
        border-radius: 50%;
        width: 42px;
        height: 42px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: transform 0.2s;
      }
      
      .add-subject-btn:hover {
        transform: scale(1.1);
      }

      .subjects-tree {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      .subject-card {
        background: rgba(255, 255, 255, 0.02);
        border: 1px solid rgba(255, 255, 255, 0.05);
        border-radius: 12px;
        overflow: hidden;
        transition: all 0.3s ease;
      }
      
      .subject-card:hover {
        background: rgba(255, 255, 255, 0.04);
        border-color: rgba(255, 255, 255, 0.1);
      }
      
      .subject-header-modern {
        display: flex;
        align-items: center;
        padding: 1.25rem 1.5rem;
        cursor: pointer;
        user-select: none;
      }
      
      .subject-info {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 1rem;
      }
      
      .subject-marker {
        width: 4px;
        height: 24px;
        border-radius: 2px;
      }
      
      .subject-name {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.6rem;
        color: #fff;
        letter-spacing: 1px;
      }
      
      .modern-actions {
        display: flex;
        gap: 0.5rem;
        opacity: 0;
        transition: opacity 0.2s;
      }
      
      .subject-header-modern:hover .modern-actions {
        opacity: 1;
      }
      
      .modern-action-btn {
        width: 32px;
        height: 32px;
        border-radius: 6px;
        background: rgba(255,255,255,0.05);
        border: 1px solid transparent;
        color: var(--text-muted);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;
      }
      
      .modern-action-btn:hover {
        background: rgba(255,255,255,0.1);
        color: #fff;
      }
      
      .modern-action-btn.delete:hover {
        background: rgba(239, 68, 68, 0.1);
        color: #ef4444;
      }
      
      .subject-content {
        padding-bottom: 1rem;
      }
      
      /* Tree Hierarchy Lines */
      .tree-level-1 {
        margin-left: 2rem;
        padding-left: 1.5rem;
        border-left: 1px solid rgba(255,255,255,0.05);
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .area-block {
        position: relative;
      }
      
      .area-header-modern {
        display: flex;
        align-items: center;
        padding: 0.5rem 0;
        margin-bottom: 0.25rem;
      }
      
      .area-header-modern::before {
        content: '';
        position: absolute;
        left: -1.5rem;
        top: 18px;
        width: 1rem;
        height: 1px;
        background: rgba(255,255,255,0.05);
      }
      
      .area-title-modern {
        font-family: 'Rajdhani', sans-serif;
        font-weight: 700;
        font-size: 1.1rem;
        color: var(--text-main);
        text-transform: uppercase;
        letter-spacing: 1px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex: 1;
      }
      
      .tree-level-2 {
        margin-left: 1rem;
        padding-left: 1.5rem;
        border-left: 1px solid rgba(255,255,255,0.05);
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      
      .chapter-block {
        position: relative;
      }
      
      .chapter-header-modern {
        display: flex;
        align-items: center;
        padding: 0.25rem 0;
      }
      
      .chapter-header-modern::before {
        content: '';
        position: absolute;
        left: -1.5rem;
        top: 14px;
        width: 1rem;
        height: 1px;
        background: rgba(255,255,255,0.05);
      }

      .chapter-title-modern {
        color: var(--text-muted);
        font-size: 1rem;
        font-weight: 500;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex: 1;
        transition: color 0.2s;
      }
      
      .chapter-title-modern:hover {
        color: #fff;
      }
      
      .tree-level-3 {
        margin-left: 0.8rem;
        padding-left: 1.5rem;
        border-left: 1px dashed rgba(255,255,255,0.05);
        margin-top: 0.5rem;
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
      }
      
      .task-modern {
        display: flex;
        align-items: center;
        gap: 0.8rem;
        padding: 0.3rem 0;
        position: relative;
      }
      
      .task-checkbox-modern {
        appearance: none;
        width: 16px;
        height: 16px;
        border: 1px solid var(--text-muted);
        border-radius: 4px;
        cursor: pointer;
        position: relative;
        transition: all 0.2s;
        flex-shrink: 0;
      }
      
      .task-checkbox-modern:checked {
        background: var(--primary-color);
        border-color: var(--primary-color);
      }
      
      .task-checkbox-modern:checked::after {
        content: '✓';
        position: absolute;
        color: #000;
        font-size: 10px;
        left: 3px;
        top: 0px;
        font-weight: bold;
      }
      
      .task-label-modern {
        color: var(--text-muted);
        font-size: 0.95rem;
        cursor: pointer;
        transition: color 0.2s;
        flex: 1;
      }
      
      .task-label-modern:hover {
        color: #fff;
      }
      
      .task-label-modern.completed {
        text-decoration: line-through;
        opacity: 0.5;
      }
      
      /* Input resets for modern edit */
      .modern-edit-input {
        background: transparent;
        border: none;
        border-bottom: 1px solid var(--primary-color);
        color: #fff;
        font-family: inherit;
        font-size: inherit;
        font-weight: inherit;
        text-transform: inherit;
        width: 100%;
        padding: 0;
        outline: none;
      }
      
      .expand-icon {
        transition: transform 0.2s;
        color: var(--text-muted);
      }
      
      .empty-branch {
        font-size: 0.8rem;
        color: var(--text-muted);
        font-style: italic;
        opacity: 0.5;
        padding: 0.2rem 0;
      }

      /* ============================================ */
      /* BRUTALIST THEME - Override quando ativo */
      /* ============================================ */
      ${subjectTheme === 'brutalist' ? `
      
      .subjects-container {
        max-width: 1200px;
      }

      .add-subject-wrapper {
        background: #000;
        border: 3px solid var(--primary-color);
        border-radius: 0;
        padding: 0;
        box-shadow: 8px 8px 0 var(--primary-color);
        margin-bottom: 3rem;
      }
      
      .add-subject-wrapper:focus-within {
        border-color: var(--primary-color);
        box-shadow: 12px 12px 0 var(--primary-color);
        background: #000;
      }

      .add-subject-input {
        padding: 1.2rem 1.5rem;
        font-size: 1.3rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .add-subject-btn {
        border-radius: 0;
        width: 60px;
        height: 60px;
        background: var(--primary-color);
        border: none;
        box-shadow: none;
      }

      .add-subject-btn:hover {
        transform: none;
        background: var(--primary-color);
        opacity: 0.8;
      }

      .subjects-tree {
        gap: 2rem;
      }

      .subject-card {
        background: #000;
        border: 4px solid #fff;
        border-radius: 0;
        box-shadow: 12px 12px 0 rgba(255,255,255,0.1);
        transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
      }

      .subject-card:hover {
        background: #000;
        border-color: var(--primary-color);
        box-shadow: 16px 16px 0 var(--primary-glow);
        transform: translate(-2px, -2px);
      }

      .subject-header-modern {
        padding: 1.8rem 2rem;
        background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 100%);
      }

      .subject-info {
        gap: 1.5rem;
      }

      .subject-marker {
        width: 8px;
        height: 40px;
        border-radius: 0;
        box-shadow: none !important;
        border: 2px solid currentColor;
      }

      .subject-name {
        font-size: 2rem;
        letter-spacing: 3px;
        font-weight: 700;
        text-transform: uppercase;
      }

      .modern-actions {
        opacity: 1;
      }

      .modern-action-btn {
        border-radius: 0;
        width: 40px;
        height: 40px;
        background: #000;
        border: 2px solid var(--text-muted);
        transition: all 0.2s;
      }

      .modern-action-btn:hover {
        background: var(--primary-color);
        border-color: var(--primary-color);
        color: #000;
        transform: scale(1.1);
      }

      .modern-action-btn.delete:hover {
        background: #ef4444;
        border-color: #ef4444;
        color: #fff;
      }

      .subject-content {
        padding-bottom: 2rem;
        background: rgba(255,255,255,0.02);
      }

      .tree-level-1 {
        margin-left: 2rem;
        padding-left: 2rem;
        border-left: 4px solid rgba(255,255,255,0.2);
        gap: 1.5rem;
      }

      .area-block {
        background: rgba(255,255,255,0.02);
        padding: 1rem;
        border: 2px solid rgba(255,255,255,0.1);
        border-radius: 0;
      }

      .area-header-modern {
        padding: 0.8rem 0;
        margin-bottom: 0.5rem;
      }

      .area-header-modern::before {
        display: none;
      }

      .area-title-modern {
        font-size: 1.3rem;
        font-weight: 900;
        letter-spacing: 2px;
        color: var(--primary-color);
        gap: 0.75rem;
      }

      .tree-level-2 {
        margin-left: 0;
        padding-left: 2rem;
        border-left: 3px solid rgba(255,255,255,0.15);
        gap: 1rem;
        margin-top: 1rem;
      }

      .chapter-block {
        background: rgba(0,0,0,0.3);
        padding: 0.8rem;
        border-left: 4px solid var(--text-muted);
        margin-bottom: 0.5rem;
      }

      .chapter-header-modern {
        padding: 0.5rem 0;
      }

      .chapter-header-modern::before {
        display: none;
      }

      .chapter-title-modern {
        font-size: 1.1rem;
        font-weight: 700;
        letter-spacing: 1px;
        color: #fff;
        text-transform: uppercase;
      }

      .chapter-title-modern:hover {
        color: var(--primary-color);
      }

      .tree-level-3 {
        margin-left: 0;
        padding-left: 1.5rem;
        border-left: 3px dashed rgba(255,255,255,0.2);
        margin-top: 1rem;
        gap: 0.6rem;
      }

      .task-modern {
        padding: 0.6rem 0.8rem;
        background: rgba(255,255,255,0.02);
        border-left: 3px solid transparent;
        transition: all 0.2s;
      }

      .task-modern:hover {
        background: rgba(255,255,255,0.05);
        border-left-color: var(--primary-color);
      }

      .task-checkbox-modern {
        width: 20px;
        height: 20px;
        border: 3px solid var(--text-muted);
        border-radius: 0;
      }

      .task-checkbox-modern:checked {
        background: var(--primary-color);
        border-color: var(--primary-color);
      }

      .task-checkbox-modern:checked::after {
        font-size: 14px;
        left: 2px;
        top: -2px;
        font-weight: 900;
      }

      .task-label-modern {
        font-size: 1rem;
        font-weight: 600;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: #fff;
      }

      .task-label-modern:hover {
        color: var(--primary-color);
      }

      .task-label-modern.completed {
        text-decoration: line-through;
        opacity: 0.4;
        color: var(--text-muted);
      }

      .modern-edit-input {
        border-bottom: 3px solid var(--primary-color);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .expand-icon {
        color: var(--primary-color);
      }

      .empty-branch {
        font-size: 0.9rem;
        font-weight: 600;
        letter-spacing: 1px;
        text-transform: uppercase;
        opacity: 0.7;
      }
      ` : ''}

      /* STATS */
      .stats-container {
        display: grid;
        gap: 2rem;
      }

      .period-filter {
        background: var(--bg-card);
        border: 1px solid var(--border-subtle);
        border-radius: 12px;
        padding: 1.5rem;
        margin-bottom: 1rem;
      }

      .period-filter-header {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 1rem;
        color: var(--text-muted);
        font-size: 0.9rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .period-buttons {
        display: flex;
        gap: 0.75rem;
        flex-wrap: wrap;
      }

      .period-button {
        flex: 1;
        min-width: 80px;
        padding: 0.75rem 1.25rem;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid var(--border-subtle);
        border-radius: 8px;
        color: var(--text-muted);
        font-weight: 600;
        font-size: 0.9rem;
        cursor: pointer;
        transition: all 0.2s;
      }

      .period-button:hover {
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(255,255,255,0.2);
        color: #fff;
        transform: translateY(-2px);
      }

      .period-button.active {
        background: var(--primary-color);
        border-color: var(--primary-color);
        color: var(--btn-text-color);
        box-shadow: 0 0 20px var(--primary-glow);
      }

      .period-button.active:hover {
        transform: translateY(-2px);
        box-shadow: 0 0 25px var(--primary-glow);
      }

      .stats-header {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 2rem;
        color: var(--primary-color);
        border-bottom: 1px solid var(--border-subtle);
        padding-bottom: 1rem;
      }

      .stats-header h2 {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.8rem;
        letter-spacing: 2px;
        color: #fff;
      }

      .empty-stats {
        text-align: center;
        padding: 3rem;
        color: var(--text-muted);
        border: 1px dashed var(--border-subtle);
        border-radius: 8px;
        background: rgba(0,0,0,0.1);
      }

      .chart-container {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 3rem;
        align-items: flex-start;
      }

      .pie-chart {
        width: 100%;
        max-width: 320px;
        margin: 0 auto;
      }

      /* Specific Typography for Chart Center */
      .chart-label {
        font-family: 'Rajdhani', sans-serif;
        font-size: 14px;
        fill: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 2px;
        font-weight: 600;
        text-anchor: middle;
      }

      .chart-value {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 42px;
        fill: #ffffff;
        text-anchor: middle;
        filter: drop-shadow(0 0 8px rgba(255,255,255,0.3));
      }

      .legend {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .legend-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        background: rgba(255, 255, 255, 0.03);
        border-radius: 8px;
        border: 1px solid var(--border-subtle);
        transition: all 0.2s;
      }

      .legend-item:hover {
        border-color: rgba(255,255,255,0.2);
        background: rgba(255, 255, 255, 0.05);
      }

      .legend-color {
        width: 24px;
        height: 24px;
        border-radius: 6px;
        flex-shrink: 0;
      }

      .legend-text {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
      }

      .legend-subject {
        font-weight: 700;
        font-size: 1.1rem;
        color: #fff;
      }

      .legend-value {
        color: var(--text-muted);
        font-size: 0.9rem;
      }

      .bar-chart {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      .bar-item {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }

      .bar-label {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .bar-subject {
        font-weight: 600;
        font-size: 1.05rem;
        color: #fff;
      }

      .bar-values {
        color: var(--text-muted);
        font-size: 0.95rem;
        font-weight: 500;
      }

      .bar-container {
        height: 24px;
        background: rgba(255,255,255,0.05);
        border-radius: 12px;
        overflow: hidden;
        position: relative;
      }

      .bar-fill {
        height: 100%;
        transition: width 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        position: relative;
        border-radius: 0 12px 12px 0;
      }

      .bar-total {
        background: rgba(255,255,255,0.15);
      }

      .bar-correct {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        background: var(--primary-color);
        box-shadow: 0 0 10px var(--primary-glow);
      }

      .bar-legend {
        display: flex;
        gap: 2rem;
        justify-content: center;
        margin-top: 1rem;
        padding-top: 1.5rem;
        border-top: 1px solid var(--border-subtle);
      }

      .bar-legend-item {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        color: var(--text-muted);
        font-size: 0.9rem;
      }

      .bar-legend-color {
        width: 16px;
        height: 16px;
        border-radius: 4px;
      }

      .bar-legend-total {
        background: rgba(255,255,255,0.15);
      }

      .bar-legend-correct {
        background: var(--primary-color);
      }

      /* CALENDAR */
      .calendar-container {
        display: grid;
        gap: 2rem;
      }
      
      .goal-config {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        margin-bottom: 2rem;
        background: rgba(0,0,0,0.2);
        padding: 1.2rem;
        border-radius: 12px;
        border: 1px solid var(--border-subtle);
        width: fit-content;
      }
      
      .goal-config label {
        color: var(--primary-color);
        font-weight: 700;
        text-transform: uppercase;
        font-size: 0.9rem;
        letter-spacing: 1px;
      }
      
      .goal-config input {
        background: var(--bg-input);
        border: 1px solid var(--border-subtle);
        color: #fff;
        padding: 0.5rem 1rem;
        border-radius: 6px;
        width: 90px;
        font-family: 'Rajdhani', sans-serif;
        font-size: 1.1rem;
        text-align: center;
      }
      
      .goal-config input:focus {
        outline: none;
        border-color: var(--primary-color);
      }
      
      .goal-info {
        font-size: 0.95rem;
        color: var(--text-muted);
      }

      .calendar-header-nav {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--border-subtle);
      }

      .month-title {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 2.2rem;
        color: #fff;
        text-transform: uppercase;
        letter-spacing: 3px;
      }

      .nav-btn {
        background: rgba(255,255,255,0.05);
        border: 1px solid var(--border-subtle);
        color: #fff;
        width: 40px;
        height: 40px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;
      }

      .nav-btn:hover {
        border-color: var(--primary-color);
        color: var(--primary-color);
        background: rgba(255, 255, 255, 0.1);
      }

      .calendar-grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 0.75rem;
      }

      .calendar-day-header {
        text-align: center;
        color: var(--text-muted);
        font-weight: 700;
        padding: 0.5rem;
        text-transform: uppercase;
        font-size: 0.85rem;
        letter-spacing: 1px;
      }

      .calendar-day {
        aspect-ratio: 1;
        background: rgba(0,0,0,0.2);
        border: 1px solid var(--border-subtle);
        border-radius: 10px;
        padding: 0.5rem;
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        position: relative;
        overflow: hidden;
      }

      .calendar-day:hover {
        border-color: rgba(255,255,255,0.3);
        transform: translateY(-2px);
      }
      
      .calendar-day.goal-met {
        border-color: rgba(16, 185, 129, 0.5); /* Green */
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.05), transparent);
        box-shadow: 0 0 15px rgba(16, 185, 129, 0.1) inset;
      }
      
      .calendar-day.goal-met .day-total-mini {
        color: var(--success);
      }
      
      .calendar-day.goal-warning {
        border-color: rgba(245, 158, 11, 0.5); /* Orange/Amber */
        border-style: solid;
        background: linear-gradient(135deg, rgba(245, 158, 11, 0.05), transparent);
      }
      
      .calendar-day.goal-warning .day-total-mini {
        color: var(--warning);
      }

      .calendar-day.empty {
        background: transparent;
        border: none;
        cursor: default;
        box-shadow: none;
      }

      .calendar-day.selected {
        border-color: var(--primary-color);
        box-shadow: 0 0 20px var(--primary-glow);
        background: rgba(255, 255, 255, 0.05);
      }
      
      .calendar-day.selected.goal-met {
        border-color: var(--success);
        box-shadow: 0 0 20px rgba(16, 185, 129, 0.2);
      }
      
      .calendar-day.selected.goal-warning {
        border-color: var(--warning);
        box-shadow: 0 0 20px rgba(245, 158, 11, 0.2);
      }

      .calendar-day.has-data:not(.goal-met):not(.goal-warning) {
        background: rgba(255, 255, 255, 0.03);
      }

      .day-number {
        position: absolute;
        top: 8px;
        left: 10px;
        font-size: 0.85rem;
        color: var(--text-muted);
        font-weight: 600;
      }
      
      .calendar-day.selected .day-number, .calendar-day:hover .day-number {
        color: #fff;
      }

      .day-indicator {
        margin-top: 0;
        display: flex;
        justify-content: center;
        gap: 3px;
        margin-bottom: 4px;
      }

      .dot {
        width: 6px;
        height: 6px;
        background-color: var(--primary-color);
        border-radius: 50%;
        box-shadow: 0 0 5px var(--primary-glow-subtle);
      }
      
      .calendar-day.goal-met .dot {
        background-color: var(--success);
        box-shadow: 0 0 5px rgba(16, 185, 129, 0.5);
      }
      
      .calendar-day.goal-warning .dot {
        background-color: var(--warning);
        box-shadow: 0 0 5px rgba(245, 158, 11, 0.5);
      }

      .day-total-mini {
        margin-top: auto;
        margin-bottom: auto;
        text-align: center;
        font-size: 1.2rem;
        font-weight: 400; /* Lighter weight for cleaner look */
        color: var(--primary-color);
        font-family: 'Bebas Neue', sans-serif;
        letter-spacing: 1px;
        text-shadow: 0 2px 4px rgba(0,0,0,0.5);
      }

      .details-header {
        border-bottom: 1px solid var(--border-subtle);
        padding-bottom: 1.5rem;
        margin-bottom: 1.5rem;
      }

      .details-header h3 {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.8rem;
        color: #fff;
        letter-spacing: 1px;
      }

      .details-header span {
        color: var(--primary-color);
        font-size: 1.4rem;
        margin-left: 0.5rem;
      }
      
      .goal-status-box {
        margin-top: 1.5rem;
        background: rgba(0,0,0,0.2);
        padding: 1rem;
        border-radius: 8px;
        border: 1px solid var(--border-subtle);
      }
      
      .goal-status-text {
        font-weight: 600;
        margin-bottom: 0.75rem;
        display: block;
        letter-spacing: 0.5px;
      }
      
      .goal-progress-bar {
        height: 10px;
        background: rgba(255,255,255,0.05);
        border-radius: 5px;
        overflow: hidden;
      }
      
      .goal-progress-fill {
        height: 100%;
        transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 0 10px rgba(0,0,0,0.2) inset;
      }

      .day-stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 1.25rem;
        margin-top: 1.5rem;
      }

      .stat-box {
        background: rgba(255,255,255,0.02);
        border: 1px solid var(--border-subtle);
        border-radius: 10px;
        padding: 1.2rem;
        transition: transform 0.2s;
      }
      
      .stat-box:hover {
        transform: translateY(-2px);
        background: rgba(255,255,255,0.04);
      }

      .stat-subject {
        color: #fff;
        font-weight: 700;
        font-size: 1.1rem;
        margin-bottom: 0.75rem;
        display: block;
        border-bottom: 1px solid rgba(255,255,255,0.05);
        padding-bottom: 0.5rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      
      .stat-subject-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
      }

      .stat-row {
        display: flex;
        justify-content: space-between;
        font-size: 0.95rem;
        margin-bottom: 0.4rem;
        color: var(--text-muted);
      }
      
      .stat-row span:last-child {
        color: #fff;
        font-family: 'Rajdhani', sans-serif;
        font-weight: 600;
      }
      
      /* LIBRARY STYLES */
      .library-search-container {
        margin-bottom: 2rem;
      }
      
      .search-box {
        display: flex;
        gap: 1rem;
        margin-bottom: 1.5rem;
      }
      
      .search-box input {
        flex: 1;
        background: var(--bg-input);
        border: 1px solid var(--border-subtle);
        padding: 0.8rem 1rem;
        border-radius: 8px;
        color: #fff;
        font-family: 'Rajdhani', sans-serif;
        font-size: 1.1rem;
      }
      
      .search-box input:focus {
        outline: none;
        border-color: var(--primary-color);
      }
      
      .book-result {
        display: flex;
        gap: 1.5rem;
        background: rgba(0,0,0,0.2);
        border: 1px solid var(--border-subtle);
        padding: 1.5rem;
        border-radius: 12px;
        margin-bottom: 2rem;
        align-items: center;
      }
      
      .book-result img {
        width: 80px;
        height: 120px;
        object-fit: cover;
        border-radius: 4px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.5);
      }
      
      .book-result-info {
        flex: 1;
      }
      
      .book-result-info h3 {
        color: #fff;
        font-size: 1.4rem;
        margin-bottom: 0.3rem;
      }
      
      .book-result-info p {
        color: var(--text-muted);
        margin-bottom: 1rem;
      }
      
      .library-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 1.5rem;
        margin-top: 1.5rem;
      }
      
      .book-card {
        background: rgba(255,255,255,0.03);
        border: 1px solid var(--border-subtle);
        border-radius: 8px;
        padding: 0.8rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        transition: transform 0.2s;
        position: relative;
        text-align: center;
      }
      
      .book-card:hover {
        transform: translateY(-5px);
        background: rgba(255,255,255,0.05);
        border-color: var(--primary-color);
      }
      
      .book-card.completed {
        border-color: var(--success);
        background: rgba(16, 185, 129, 0.05);
      }
      
      .book-cover {
        width: 100px;
        height: 150px;
        object-fit: cover;
        border-radius: 4px;
        margin-bottom: 0.8rem;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
      }
      
      .book-title {
        color: #fff;
        font-size: 0.9rem;
        font-weight: 600;
        line-height: 1.2;
        margin-bottom: 0.2rem;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      
      .book-author {
        color: var(--text-muted);
        font-size: 0.8rem;
        display: -webkit-box;
        -webkit-line-clamp: 1;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .book-remove-btn {
        position: absolute;
        top: 5px;
        right: 5px;
        background: rgba(0,0,0,0.7);
        color: #ef4444;
        border: none;
        border-radius: 50%;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.2s;
        z-index: 10;
      }
      
      .book-status-btn {
        position: absolute;
        top: 5px;
        left: 5px;
        background: rgba(0,0,0,0.7);
        color: #fff;
        border: none;
        border-radius: 50%;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: 0;
        transition: all 0.2s;
        z-index: 10;
      }
      
      .book-status-btn.completed {
        color: var(--success);
        background: rgba(0,0,0,0.8);
        opacity: 1;
      }

      .book-card:hover .book-remove-btn,
      .book-card:hover .book-status-btn {
        opacity: 1;
      }

      .book-remove-btn:hover {
        background: #ef4444;
        color: #fff;
      }
      
      .book-status-btn:hover {
        background: rgba(255,255,255,0.2);
        transform: scale(1.1);
      }

      /* TOOLS (FERRAMENTAS) STYLES */
      .tools-container {
        max-width: 1000px;
        margin: 0 auto;
      }

      .tools-header {
        margin-bottom: 3rem;
      }

      .tools-header-content {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        padding: 2rem;
        background: var(--bg-card);
        border: 1px solid var(--border-subtle);
        border-radius: 16px;
      }

      .tools-header-content h1 {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 2.5rem;
        letter-spacing: 2px;
        color: #fff;
        margin: 0;
      }

      .tools-header-content p {
        color: var(--text-muted);
        font-size: 1rem;
        margin: 0.3rem 0 0 0;
      }

      .tools-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 1.5rem;
        margin-bottom: 2rem;
      }

      .tool-card {
        background: var(--bg-card);
        border: 1px solid var(--border-subtle);
        border-radius: 12px;
        padding: 2rem;
        cursor: pointer;
        transition: all 0.3s;
        text-align: left;
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      .tool-card:hover:not(.disabled) {
        transform: translateY(-5px);
        border-color: var(--primary-color);
        background: rgba(255, 255, 255, 0.05);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      }

      .tool-card.disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .tool-icon-wrapper {
        width: 70px;
        height: 70px;
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid;
        transition: all 0.3s;
      }

      .tool-card:hover:not(.disabled) .tool-icon-wrapper {
        transform: scale(1.1);
      }

      .tool-info h3 {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.5rem;
        letter-spacing: 1px;
        color: #fff;
        margin: 0 0 0.5rem 0;
      }

      .tool-info p {
        color: var(--text-muted);
        font-size: 0.95rem;
        margin: 0;
        line-height: 1.4;
      }

      .tool-badge {
        display: inline-block;
        background: rgba(255, 255, 255, 0.1);
        color: var(--text-muted);
        padding: 0.3rem 0.8rem;
        border-radius: 20px;
        font-size: 0.75rem;
        font-weight: 600;
        margin-top: 0.5rem;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .tools-footer {
        text-align: center;
        padding: 2rem;
        color: var(--text-muted);
        font-size: 0.95rem;
      }

      .tools-app-view {
        animation: fadeIn 0.3s ease;
      }

      .tools-back-btn {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: var(--bg-card);
        border: 1px solid var(--border-subtle);
        color: var(--text-muted);
        padding: 0.8rem 1.5rem;
        border-radius: 8px;
        cursor: pointer;
        font-size: 1rem;
        font-weight: 600;
        margin-bottom: 2rem;
        transition: all 0.2s;
      }

      .tools-back-btn:hover {
        background: rgba(255, 255, 255, 0.05);
        border-color: var(--primary-color);
        color: #fff;
        transform: translateX(-5px);
      }

      .tool-coming-soon {
        text-align: center;
        padding: 5rem 2rem;
        color: var(--text-muted);
        font-size: 1.2rem;
        background: var(--bg-card);
        border: 1px dashed var(--border-subtle);
        border-radius: 12px;
      }

      /* MANGA TRACKER STYLES */
      .manga-tracker-container {
        max-width: 900px;
        margin: 0 auto;
      }

      .manga-card {
        background: var(--bg-card);
        border: 1px solid var(--border-subtle);
        border-radius: 12px;
        padding: 2rem;
      }

      .manga-add-section {
        margin-top: 1.5rem;
      }

      .manga-input-group {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
      }

      .manga-input-title {
        flex: 1;
        min-width: 250px;
        background: var(--bg-input);
        border: 1px solid var(--border-subtle);
        padding: 0.8rem 1rem;
        border-radius: 8px;
        color: #fff;
        font-family: 'Rajdhani', sans-serif;
        font-size: 1.05rem;
      }

      .manga-input-title:focus {
        outline: none;
        border-color: var(--primary-color);
      }

      .manga-input-chapter {
        width: 100px;
        background: var(--bg-input);
        border: 1px solid var(--border-subtle);
        padding: 0.8rem 1rem;
        border-radius: 8px;
        color: #fff;
        font-family: 'Rajdhani', sans-serif;
        font-size: 1.05rem;
        text-align: center;
      }

      .manga-input-chapter:focus {
        outline: none;
        border-color: var(--primary-color);
      }

      .manga-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .manga-item {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid var(--border-subtle);
        border-radius: 10px;
        padding: 1.25rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        transition: all 0.2s;
      }

      .manga-item:hover {
        background: rgba(255, 255, 255, 0.05);
        border-color: var(--primary-color);
        transform: translateX(5px);
      }

      .manga-item.completed {
        opacity: 0.6;
        border-color: var(--success);
      }

      .manga-item.completed .manga-title {
        text-decoration: line-through;
        color: var(--text-muted);
      }

      .manga-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }

      .manga-title {
        font-size: 1.15rem;
        font-weight: 700;
        color: #fff;
        transition: color 0.2s;
      }

      .manga-chapter-display {
        font-size: 0.95rem;
        color: var(--text-muted);
      }

      .manga-chapter-display strong {
        color: var(--primary-color);
        font-size: 1.1rem;
      }

      .manga-controls {
        display: flex;
        gap: 0.5rem;
        align-items: center;
      }

      .manga-chapter-btn {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid var(--border-subtle);
        color: #fff;
        width: 36px;
        height: 36px;
        border-radius: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;
      }

      .manga-chapter-btn:hover:not(:disabled) {
        background: var(--primary-color);
        border-color: var(--primary-color);
        transform: scale(1.1);
      }

      .manga-chapter-btn:disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }

      .manga-action-btn {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid var(--border-subtle);
        color: #fff;
        width: 36px;
        height: 36px;
        border-radius: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;
      }

      .manga-action-btn:hover {
        transform: scale(1.1);
      }

      .manga-action-btn.edit:hover {
        background: #3b82f6;
        border-color: #3b82f6;
      }

      .manga-action-btn.delete:hover {
        background: #ef4444;
        border-color: #ef4444;
      }

      .manga-action-btn.save:hover {
        background: var(--success);
        border-color: var(--success);
      }

      .manga-action-btn.cancel:hover {
        background: #6b7280;
        border-color: #6b7280;
      }

      .manga-edit-mode {
        display: flex;
        gap: 0.75rem;
        width: 100%;
        align-items: center;
      }

      .manga-edit-input {
        flex: 1;
        background: var(--bg-input);
        border: 1px solid var(--primary-color);
        padding: 0.6rem 0.8rem;
        border-radius: 6px;
        color: #fff;
        font-family: 'Rajdhani', sans-serif;
        font-size: 1rem;
      }

      .manga-edit-input:focus {
        outline: none;
        box-shadow: 0 0 0 2px var(--primary-glow);
      }

      .manga-edit-chapter {
        width: 80px;
        background: var(--bg-input);
        border: 1px solid var(--primary-color);
        padding: 0.6rem 0.8rem;
        border-radius: 6px;
        color: #fff;
        font-family: 'Rajdhani', sans-serif;
        font-size: 1rem;
        text-align: center;
      }

      .manga-edit-chapter:focus {
        outline: none;
        box-shadow: 0 0 0 2px var(--primary-glow);
      }
      
      /* Exam Tracker Styles */
      .exam-tracker-container {
        max-width: 1000px;
        margin: 0 auto;
      }

      .exam-tracker-header {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        margin-bottom: 2rem;
        padding: 2rem;
        background: var(--bg-card);
        border: 1px solid var(--border-subtle);
        border-radius: 16px;
      }

      .exam-tracker-header svg {
        color: var(--primary-color);
      }

      .exam-tracker-header h2 {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 2.5rem;
        color: #fff;
        margin: 0;
        letter-spacing: 2px;
      }

      .exam-tracker-header p {
        color: var(--text-muted);
        margin: 0.25rem 0 0 0;
        font-size: 1rem;
      }

      .exam-tabs {
        display: flex;
        gap: 1rem;
        margin-bottom: 2rem;
      }

      .exam-tab {
        flex: 1;
        padding: 1rem 1.5rem;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid var(--border-subtle);
        border-radius: 10px;
        color: var(--text-muted);
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.3rem;
        letter-spacing: 1px;
        cursor: pointer;
        transition: all 0.3s;
      }

      .exam-tab:hover {
        background: rgba(255, 255, 255, 0.05);
        border-color: var(--primary-color);
        transform: translateY(-2px);
      }

      .exam-tab.active {
        background: var(--primary-color);
        border-color: var(--primary-color);
        color: #fff;
        box-shadow: 0 4px 15px var(--primary-glow);
      }

      .exam-add-button {
        width: 100%;
        padding: 1.25rem;
        background: var(--bg-card);
        border: 2px dashed var(--border-subtle);
        border-radius: 12px;
        color: var(--primary-color);
        font-family: 'Rajdhani', sans-serif;
        font-weight: 700;
        font-size: 1.1rem;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.75rem;
        cursor: pointer;
        transition: all 0.3s;
        margin-bottom: 2rem;
      }

      .exam-add-button:hover {
        background: rgba(255, 255, 255, 0.05);
        border-color: var(--primary-color);
        transform: translateY(-2px);
      }

      .exam-form {
        background: var(--bg-card);
        border: 1px solid var(--border-subtle);
        border-radius: 12px;
        padding: 2rem;
        margin-bottom: 2rem;
      }

      .exam-form h3 {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.8rem;
        color: #fff;
        margin-bottom: 1.5rem;
        letter-spacing: 1px;
      }

      .exam-form-group {
        margin-bottom: 1.5rem;
      }

      .exam-form-group label {
        display: block;
        font-weight: 600;
        color: var(--text-secondary);
        margin-bottom: 0.5rem;
        font-size: 0.95rem;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .exam-form-group input {
        width: 100%;
        background: var(--bg-input);
        border: 1px solid var(--border-subtle);
        padding: 0.9rem 1rem;
        border-radius: 8px;
        color: #fff;
        font-family: 'Rajdhani', sans-serif;
        font-size: 1.1rem;
        font-weight: 600;
        transition: all 0.2s;
      }

      .exam-form-group input:focus {
        outline: none;
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px var(--primary-glow);
      }

      .exam-form-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1.25rem;
        margin-bottom: 1.5rem;
      }

      .exam-form-buttons {
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
        margin-top: 2rem;
      }

      .exam-btn-cancel,
      .exam-btn-save {
        padding: 0.9rem 2rem;
        border-radius: 8px;
        font-family: 'Rajdhani', sans-serif;
        font-weight: 700;
        font-size: 1.05rem;
        cursor: pointer;
        transition: all 0.2s;
        border: none;
      }

      .exam-btn-cancel {
        background: rgba(255, 255, 255, 0.05);
        color: var(--text-secondary);
        border: 1px solid var(--border-subtle);
      }

      .exam-btn-cancel:hover {
        background: rgba(255, 255, 255, 0.08);
        border-color: var(--text-muted);
      }

      .exam-btn-save {
        background: var(--primary-color);
        color: ${btnTextColor};
        box-shadow: 0 2px 10px var(--primary-glow);
      }

      .exam-btn-save:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 15px var(--primary-glow);
      }

      .exam-results-list {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      .exam-result-card {
        background: var(--bg-card);
        border: 1px solid var(--border-subtle);
        border-radius: 12px;
        padding: 2rem;
        transition: all 0.3s;
      }

      .exam-result-card:hover {
        border-color: var(--primary-color);
        transform: translateY(-2px);
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
      }

      .exam-result-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--border-subtle);
      }

      .exam-result-title {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .exam-result-title svg {
        color: var(--primary-color);
      }

      .exam-result-title h4 {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.8rem;
        color: #fff;
        margin: 0;
        letter-spacing: 1px;
      }

      .exam-delete-btn {
        background: rgba(239, 68, 68, 0.1);
        border: 1px solid rgba(239, 68, 68, 0.3);
        color: #ef4444;
        width: 40px;
        height: 40px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;
      }

      .exam-delete-btn:hover {
        background: #ef4444;
        border-color: #ef4444;
        color: #fff;
        transform: scale(1.1);
      }

      .exam-result-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 1rem;
        margin-bottom: 1.5rem;
      }

      .exam-stat-item {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid var(--border-subtle);
        border-radius: 10px;
        padding: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }

      .exam-stat-label {
        font-size: 0.85rem;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        font-weight: 600;
      }

      .exam-stat-value {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.8rem;
        color: #fff;
        letter-spacing: 1px;
      }

      .exam-percentage {
        font-size: 1rem;
        color: var(--primary-color);
        font-weight: 700;
      }

      .exam-result-total {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid var(--primary-color);
        border-radius: 10px;
        padding: 1.25rem;
      }

      .exam-total-score {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-family: 'Rajdhani', sans-serif;
        font-size: 1.15rem;
        font-weight: 700;
        color: #fff;
      }

      .exam-total-score svg {
        color: var(--primary-color);
      }

      .exam-redacao {
        margin-top: 0.75rem;
        padding-top: 0.75rem;
        border-top: 1px solid var(--border-subtle);
        font-family: 'Rajdhani', sans-serif;
        font-size: 1.05rem;
        font-weight: 600;
        color: var(--text-secondary);
      }

      .exam-empty-state {
        text-align: center;
        padding: 4rem 2rem;
        color: var(--text-muted);
      }

      .exam-empty-state svg {
        color: var(--primary-color);
        margin-bottom: 1.5rem;
        opacity: 0.5;
      }

      .exam-empty-state p {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.5rem;
        color: #fff;
        margin-bottom: 0.5rem;
        letter-spacing: 1px;
      }

      .exam-empty-state small {
        font-size: 0.95rem;
        color: var(--text-muted);
      }

      @media (max-width: 768px) {
        .exam-form-grid {
          grid-template-columns: 1fr;
        }

        .exam-result-stats {
          grid-template-columns: 1fr;
        }
      }
      
      /* Settings Styles */
      .settings-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2rem;
      }
      
      .config-section h3 {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.5rem;
        color: #fff;
        margin-bottom: 1rem;
        letter-spacing: 1px;
      }
      
      .config-desc {
        color: var(--text-muted);
        font-size: 0.95rem;
        margin-bottom: 1.5rem;
        line-height: 1.5;
      }
      
      .file-input-wrapper {
        position: relative;
        display: inline-block;
      }
      
      .hidden-input {
        display: none;
      }
      
      .action-row {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
      }
      
      /* Color Picker Input */
      .color-picker-wrapper {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1rem;
      }
      
      input[type="color"] {
        appearance: none;
        -moz-appearance: none;
        -webkit-appearance: none;
        background: none;
        border: 0;
        cursor: pointer;
        width: 50px;
        height: 50px;
        padding: 0;
        border-radius: 8px;
        overflow: hidden;
      }
      
      input[type="color"]::-webkit-color-swatch-wrapper {
        padding: 0;
      }
      
      input[type="color"]::-webkit-color-swatch {
        border: 2px solid var(--border-subtle);
        border-radius: 8px;
      }
      
      /* Radio Group Styles */
      .radio-group {
        display: flex;
        flex-direction: column;
        gap: 0.8rem;
        margin-bottom: 1.5rem;
      }
      
      .radio-option {
        display: flex;
        align-items: center;
        gap: 0.8rem;
        cursor: pointer;
        padding: 0.8rem;
        background: rgba(0,0,0,0.2);
        border: 1px solid var(--border-subtle);
        border-radius: 8px;
        transition: all 0.2s;
      }
      
      .radio-option:hover {
        background: rgba(255,255,255,0.05);
        border-color: rgba(255,255,255,0.2);
      }
      
      .radio-option.selected {
        background: rgba(255,255,255,0.08);
        border-color: var(--primary-color);
        box-shadow: 0 0 10px var(--primary-glow-subtle);
      }
      
      .radio-circle {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 2px solid var(--text-muted);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
      }
      
      .radio-option.selected .radio-circle {
        border-color: var(--primary-color);
      }
      
      .radio-inner {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--primary-color);
        opacity: 0;
        transform: scale(0.5);
        transition: all 0.2s;
      }
      
      .radio-option.selected .radio-inner {
        opacity: 1;
        transform: scale(1);
      }
      
      .radio-label {
        color: #fff;
        font-weight: 600;
        font-size: 1rem;
      }
      
      /* ACHIEVEMENTS GRID */
      .achievements-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 1.5rem;
      }
      
      .achievement-card {
        background: rgba(0,0,0,0.2);
        border: 1px solid var(--border-subtle);
        border-radius: 12px;
        padding: 1.5rem;
        display: flex;
        gap: 1.2rem;
        align-items: center;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
      }
      
      .achievement-card.unlocked {
        background: linear-gradient(135deg, rgba(255,255,255,0.05), rgba(0,0,0,0.1));
        border-color: rgba(255,255,255,0.2);
      }
      
      .achievement-card.unlocked:hover {
        transform: translateY(-2px);
        border-color: var(--primary-color);
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
      }
      
      .achievement-card.locked {
        opacity: 0.5;
        filter: grayscale(1);
      }
      
      .achievement-icon-box {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        border: 2px solid transparent;
      }
      
      .achievement-card.unlocked .achievement-icon-box {
        background: rgba(255,255,255,0.1);
        border-color: var(--primary-color);
        box-shadow: 0 0 10px var(--primary-glow-subtle);
      }
      
      .achievement-content {
        flex: 1;
      }
      
      .achievement-title {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 1.4rem;
        color: #fff;
        letter-spacing: 1px;
        margin-bottom: 0.2rem;
      }
      
      .achievement-desc {
        color: var(--text-muted);
        font-size: 0.9rem;
        line-height: 1.4;
      }
      
      .achievement-status {
        position: absolute;
        top: 10px;
        right: 10px;
      }
      
      .progress-section {
        margin-bottom: 2rem;
        text-align: center;
        padding: 2rem;
        background: rgba(255,255,255,0.03);
        border-radius: 12px;
        border: 1px solid var(--border-subtle);
      }
      
      .next-rank-info {
        color: var(--text-muted);
        margin-bottom: 1rem;
        font-size: 1rem;
      }
      
      .next-rank-title {
        color: var(--primary-color);
        font-weight: 700;
        text-transform: uppercase;
      }

      @media (max-width: 1024px) {
        .chart-container {
          grid-template-columns: 1fr;
          gap: 2rem;
        }
        
        .badges-container {
           position: relative;
           width: 100%;
           justify-content: center;
           margin-top: 1rem;
        }
      }

      @media (max-width: 768px) {
        .tabs {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          top: auto;
          transform: none;
          flex-direction: row;
          justify-content: space-around;
          padding: 0.75rem 0.5rem;
          border-radius: 0;
          border-right: none;
          border-top: 1px solid var(--border-subtle);
          background: rgba(9, 9, 11, 0.95);
        }
        
        .tab {
          width: auto;
          height: auto;
          padding: 0.625rem;
        }

        .tab::after {
          display: none;
        }

        .content {
          padding: 2rem 1rem 6rem 1rem;
        }

        .music-toggle-btn {
          top: 1rem;
          left: 1rem;
          width: 45px;
          height: 45px;
        }

        .music-player-panel {
          top: 4.5rem;
          left: 1rem;
          right: 1rem;
          width: auto;
          max-width: calc(100% - 2rem);
        }

        .music-prompt-modal {
          margin: 1rem;
          padding: 2rem;
        }

        .music-prompt-buttons {
          flex-direction: column;
        }

        .music-prompt-buttons button {
          max-width: 100%;
        }

        .pomodoro-container {
          min-height: 60vh;
        }
        
        .timer-circle {
          width: 260px;
          height: 260px;
        }
        
        .time-text {
          font-size: 4rem;
        }

        .timer-header h2 {
          font-size: 2rem;
        }

        .btn-primary, .btn-secondary, .btn-danger {
          font-size: 1.2rem;
          padding: 0.85rem 1.75rem;
          min-width: 130px;
        }
        
        .calendar-grid {
           gap: 0.5rem;
        }
        
        .day-number {
           font-size: 0.8rem;
           top: 4px;
           left: 6px;
        }
        
        .day-total-mini {
           font-size: 1rem;
        }
        
        .time-config-row {
           flex-direction: row;
           gap: 2rem;
        }
        
        .secondary-grid {
          grid-template-columns: 1fr;
        }
        
        /* Mobile adjust for tree */
        .tree-level-1 {
           margin-left: 1rem;
        }
        .add-subject-wrapper {
           padding: 0.5rem 0.5rem 0.5rem 1rem;
        }
      }

      /* Modal Styles */
      .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        padding: 1rem;
        animation: fadeIn 0.2s ease;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      .modal-content {
        background: var(--card-bg);
        border: 1px solid var(--border);
        border-radius: 12px;
        max-width: 500px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        animation: slideUp 0.3s ease;
      }

      @keyframes slideUp {
        from {
          transform: translateY(20px);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }

      .modal-header {
        padding: 1.5rem;
        border-bottom: 1px solid var(--border);
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .modal-header h2 {
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--text-primary);
        margin: 0;
      }

      .modal-close {
        background: transparent;
        border: none;
        color: var(--text-secondary);
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 6px;
        transition: all 0.2s;
      }

      .modal-close:hover {
        background: var(--bg-input);
        color: var(--text-primary);
      }

      .modal-body {
        padding: 1.5rem;
      }

      .modal-footer {
        padding: 1rem 1.5rem;
        border-top: 1px solid var(--border);
        display: flex;
        justify-content: flex-end;
        gap: 0.75rem;
      }

      /* Subject Selection Grid */
      .subject-selection-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        gap: 1rem;
      }

      .subject-option {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
        padding: 1.25rem 1rem;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.2s;
        font-weight: 600;
        font-size: 0.9rem;
        text-align: center;
      }

      .subject-option:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      }

      .subject-option span:first-child {
        font-size: 2rem;
      }

      /* Questions Input */
      .questions-input-group {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      .question-input-item {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }

      .modal-label {
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .modal-input {
        background: var(--bg-input);
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 0.875rem 1rem;
        font-size: 1.1rem;
        color: var(--text-primary);
        transition: all 0.2s;
        font-weight: 600;
      }

      .modal-input:focus {
        outline: none;
        border-color: var(--primary);
        box-shadow: 0 0 0 3px rgba(${r}, ${g}, ${b}, 0.1);
      }

      .accuracy-display {
        margin-top: 1rem;
        padding: 1rem;
        background: var(--bg-input);
        border-radius: 8px;
        text-align: center;
        font-size: 1rem;
        color: var(--text-secondary);
      }

      .accuracy-display strong {
        color: var(--primary);
        font-size: 1.5rem;
        display: block;
        margin-top: 0.25rem;
      }

      @media (max-width: 768px) {
        .subject-selection-grid {
          grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
          gap: 0.75rem;
        }

        .subject-option {
          padding: 1rem 0.75rem;
          font-size: 0.85rem;
        }

        .subject-option span:first-child {
          font-size: 1.75rem;
        }
      }
    `}</style>
  );
};

export default CustomStyles;