import React, { useState } from 'react';
import { Library as LibraryIcon, Calculator, StickyNote, BookOpen, ArrowLeft, Wrench, GraduationCap } from 'lucide-react';
import { Book, Manga, EnemResult, FuvestResult } from '../types';
import Library from './Library';
import MangaTracker from './MangaTracker';
import ExamTracker from './ExamTracker';

interface ToolsProps {
  libraryBooks: Book[];
  onAddBook: (book: Book) => void;
  onRemoveBook: (id: string) => void;
  onToggleBookStatus: (id: string) => void;
  mangas: Manga[];
  onAddManga: (manga: Manga) => void;
  onUpdateManga: (id: string, updates: Partial<Manga>) => void;
  onRemoveManga: (id: string) => void;
  enemResults: EnemResult[];
  fuvestResults: FuvestResult[];
  onAddEnemResult: (result: EnemResult) => void;
  onAddFuvestResult: (result: FuvestResult) => void;
  onRemoveEnemResult: (id: string) => void;
  onRemoveFuvestResult: (id: string) => void;
}

type ToolType = 'home' | 'library' | 'manga' | 'exams' | 'calculator' | 'notes';

const Tools: React.FC<ToolsProps> = ({ 
  libraryBooks, 
  onAddBook, 
  onRemoveBook, 
  onToggleBookStatus,
  mangas,
  onAddManga,
  onUpdateManga,
  onRemoveManga,
  enemResults,
  fuvestResults,
  onAddEnemResult,
  onAddFuvestResult,
  onRemoveEnemResult,
  onRemoveFuvestResult
}) => {
  const [activeTool, setActiveTool] = useState<ToolType>('home');

  const tools = [
    {
      id: 'library' as ToolType,
      name: 'Biblioteca',
      description: 'Gerencie seus livros e leituras',
      icon: LibraryIcon,
      color: '#8b5cf6',
      available: true
    },
    {
      id: 'manga' as ToolType,
      name: 'Rastreador de Mangás',
      description: 'Acompanhe seus mangás e capítulos',
      icon: BookOpen,
      color: '#ec4899',
      available: true
    },
    {
      id: 'exams' as ToolType,
      name: 'Organizador de Provas',
      description: 'Registre resultados do ENEM e FUVEST',
      icon: GraduationCap,
      color: '#10b981',
      available: true
    },
    {
      id: 'calculator' as ToolType,
      name: 'Calculadora',
      description: 'Calculadora científica',
      icon: Calculator,
      color: '#3b82f6',
      available: false
    },
    {
      id: 'notes' as ToolType,
      name: 'Notas Rápidas',
      description: 'Anote ideias rapidamente',
      icon: StickyNote,
      color: '#f59e0b',
      available: false
    }
  ];

  const renderToolContent = () => {
    switch (activeTool) {
      case 'library':
        return (
          <Library
            myBooks={libraryBooks}
            onAddBook={onAddBook}
            onRemoveBook={onRemoveBook}
            onToggleStatus={onToggleBookStatus}
          />
        );
      case 'manga':
        return (
          <MangaTracker
            mangas={mangas}
            onAddManga={onAddManga}
            onUpdateManga={onUpdateManga}
            onRemoveManga={onRemoveManga}
          />
        );
      case 'exams':
        return (
          <ExamTracker
            enemResults={enemResults}
            fuvestResults={fuvestResults}
            onAddEnemResult={onAddEnemResult}
            onAddFuvestResult={onAddFuvestResult}
            onRemoveEnemResult={onRemoveEnemResult}
            onRemoveFuvestResult={onRemoveFuvestResult}
          />
        );
      case 'calculator':
        return <div className="tool-coming-soon">Em breve...</div>;
      case 'notes':
        return <div className="tool-coming-soon">Em breve...</div>;
      default:
        return null;
    }
  };

  if (activeTool !== 'home') {
    return (
      <div className="tools-app-view">
        <button 
          className="tools-back-btn" 
          onClick={() => setActiveTool('home')}
        >
          <ArrowLeft size={20} />
          Voltar para Ferramentas
        </button>
        {renderToolContent()}
      </div>
    );
  }

  return (
    <div className="tools-container">
      <div className="tools-header">
        <div className="tools-header-content">
          <Wrench size={28} />
          <div>
            <h1>Ferramentas</h1>
            <p>Aplicativos úteis para seus estudos</p>
          </div>
        </div>
      </div>

      <div className="tools-grid">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <button
              key={tool.id}
              className={`tool-card ${!tool.available ? 'disabled' : ''}`}
              onClick={() => tool.available && setActiveTool(tool.id)}
              disabled={!tool.available}
            >
              <div 
                className="tool-icon-wrapper" 
                style={{ 
                  background: tool.available 
                    ? `linear-gradient(135deg, ${tool.color}20, ${tool.color}10)` 
                    : 'rgba(255,255,255,0.03)',
                  borderColor: tool.available ? `${tool.color}40` : 'var(--border-subtle)'
                }}
              >
                <Icon 
                  size={32} 
                  style={{ 
                    color: tool.available ? tool.color : 'var(--text-muted)' 
                  }} 
                />
              </div>
              
              <div className="tool-info">
                <h3>{tool.name}</h3>
                <p>{tool.description}</p>
                {!tool.available && (
                  <span className="tool-badge">Em breve</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="tools-footer">
        <p>Mais ferramentas serão adicionadas em breve!</p>
      </div>
    </div>
  );
};

export default Tools;
