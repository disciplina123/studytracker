import { ReactNode } from 'react';

export type ColorMode = 'vibrant' | 'monochrome';
export type BackgroundMode = 'default' | 'grid' | 'dots' | 'aurora' | 'solid' | 'stars' | 'ocean' | 'sunset';
export type SubjectTheme = 'modern' | 'brutalist';
export type TabType = 'pomodoro' | 'subjects' | 'stats' | 'calendar' | 'achievements' | 'library' | 'settings';

export interface Task {
  id: number;
  name: string;
  completed: boolean;
}

export interface Chapter {
  id: number;
  name: string;
  tasks: Task[];
}

export interface SubjectArea {
  id: number;
  name: string;
  chapters: Chapter[];
}

export interface Subject {
  id: number;
  name: string;
  color: string;
  areas: SubjectArea[];
}

export interface Session {
  id: number;
  subject: string;
  duration: number;
  questions: number;
  correctQuestions: number;
  date: string;
  completed: boolean;
}

export interface Book {
  id: string;
  title: string;
  authors: string[];
  thumbnail: string;
  addedAt: string;
  completed: boolean;
}

export interface Manga {
  id: string;
  title: string;
  currentChapter: number;
  totalChapters?: number;
  addedAt: string;
  completed: boolean;
  coverUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  isUnlocked: boolean;
}

export interface EnemResult {
  id: string;
  year: number;
  linguagens: number; // 0-45
  cienciasHumanas: number; // 0-45
  cienciasNatureza: number; // 0-45
  matematica: number; // 0-45
  redacao?: number; // 0-1000
  addedAt: string;
}

export interface FuvestResult {
  id: string;
  year: number;
  fase1: number; // 0-90
  fase2?: number; // 0-100 (nota)
  addedAt: string;
}