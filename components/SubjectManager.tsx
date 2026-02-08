import React, { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronRight, Layers, Book, FolderPlus, FilePlus } from 'lucide-react';
import { Subject } from '../types';
import { soundService } from '../services/soundService';

interface SubjectManagerProps {
  subjects: Subject[];
  onAddSubject: (name: string) => void;
  onDeleteSubject: (id: number) => void;
  onAddArea: (subjectId: number, name: string) => void;
  onDeleteArea: (subjectId: number, areaId: number) => void;
  onAddChapter: (subjectId: number, areaId: number, name: string) => void;
  onDeleteChapter: (subjectId: number, areaId: number, chapterId: number) => void;
  onUpdateChapterName: (subjectId: number, areaId: number, chapterId: number, name: string) => void;
  onAddTask: (subjectId: number, areaId: number, chapterId: number, name: string) => void;
  onDeleteTask: (subjectId: number, areaId: number, chapterId: number, taskId: number) => void;
  onUpdateTaskName: (subjectId: number, areaId: number, chapterId: number, taskId: number, name: string) => void;
  onToggleTask: (subjectId: number, areaId: number, chapterId: number, taskId: number) => void;
  onUpdateAreaName: (subjectId: number, areaId: number, name: string) => void;
}

const SubjectManager: React.FC<SubjectManagerProps> = ({
  subjects,
  onAddSubject,
  onDeleteSubject,
  onAddArea,
  onDeleteArea,
  onAddChapter,
  onDeleteChapter,
  onUpdateChapterName,
  onAddTask,
  onDeleteTask,
  onUpdateTaskName,
  onToggleTask,
  onUpdateAreaName
}) => {
  const [newSubjectName, setNewSubjectName] = useState('');
  const [expandedSubjects, setExpandedSubjects] = useState<Record<number, boolean>>({});
  
  // State for Areas and Chapters expansion
  const [expandedAreas, setExpandedAreas] = useState<Record<string, boolean>>({});
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});

  const [editingArea, setEditingArea] = useState<string | null>(null);
  const [editingChapter, setEditingChapter] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<string | null>(null);

  const handleAddSubject = () => {
    if (!newSubjectName.trim()) return;
    soundService.playAdd();
    onAddSubject(newSubjectName);
    setNewSubjectName('');
  };

  const toggleSubject = (id: number) => {
    soundService.playClick();
    setExpandedSubjects(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleArea = (subjectId: number, areaId: number) => {
    soundService.playClick();
    const key = `${subjectId}-${areaId}`;
    setExpandedAreas(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleChapter = (subjectId: number, areaId: number, chapterId: number) => {
    soundService.playClick();
    const key = `${subjectId}-${areaId}-${chapterId}`;
    setExpandedChapters(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="subjects-container">
      {/* Modern Search Bar Style Input */}
      <div className="add-subject-wrapper">
        <input
          type="text"
          className="add-subject-input"
          placeholder="Criar nova matéria..."
          value={newSubjectName}
          onChange={(e) => setNewSubjectName(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAddSubject()}
        />
        <button onClick={handleAddSubject} className="add-subject-btn">
          <Plus size={24} />
        </button>
      </div>

      <div className="subjects-tree">
        {subjects.map(subject => (
          <div key={subject.id} className="subject-card">
            {/* LEVEL 1: SUBJECT CARD HEADER */}
            <div className="subject-header-modern" onClick={() => toggleSubject(subject.id)}>
              <div className="subject-info">
                 <div className="subject-marker" style={{ backgroundColor: subject.color || '#ccc', boxShadow: `0 0 10px ${subject.color}` }}></div>
                 <div className="subject-name">{subject.name}</div>
                 <div className="expand-icon">
                    {expandedSubjects[subject.id] ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                 </div>
              </div>
              <div className="modern-actions">
                 <button 
                   onClick={(e) => { 
                     e.stopPropagation(); 
                     soundService.playAdd(); 
                     // Expand subject when adding area
                     if (!expandedSubjects[subject.id]) toggleSubject(subject.id);
                     onAddArea(subject.id, "Nova Área"); 
                   }} 
                   className="modern-action-btn"
                   title="Adicionar Área"
                 >
                   <FolderPlus size={16} />
                 </button>
                 <button 
                    onClick={(e) => { e.stopPropagation(); soundService.playDelete(); onDeleteSubject(subject.id); }} 
                    className="modern-action-btn delete"
                    title="Excluir Matéria"
                 >
                   <Trash2 size={16} />
                 </button>
              </div>
            </div>

            {expandedSubjects[subject.id] && (
              <div className="subject-content">
                <div className="tree-level-1">
                    {subject.areas && subject.areas.length > 0 ? subject.areas.map(area => {
                       const areaKey = `${subject.id}-${area.id}`;
                       const isAreaExpanded = expandedAreas[areaKey];
                       
                       return (
                         <div key={area.id} className="area-block">
                           {/* LEVEL 2: AREA */}
                           <div className="area-header-modern">
                              <div 
                                onClick={(e) => { e.stopPropagation(); toggleArea(subject.id, area.id); }}
                                style={{ cursor: 'pointer', marginRight: '8px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}
                              >
                                {isAreaExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                              </div>

                              <div className="area-title-modern">
                                <Layers size={14} color="var(--primary-color)" />
                                {editingArea === areaKey ? (
                                  <input
                                    type="text"
                                    defaultValue={area.name}
                                    onBlur={(e) => {
                                       setEditingArea(null);
                                       if (e.target.value.trim()) onUpdateAreaName(subject.id, area.id, e.target.value);
                                    }}
                                    onKeyPress={(e) => {
                                      if (e.key === 'Enter') {
                                        setEditingArea(null);
                                        if ((e.target as HTMLInputElement).value.trim()) 
                                           onUpdateAreaName(subject.id, area.id, (e.target as HTMLInputElement).value);
                                      }
                                    }}
                                    autoFocus
                                    className="modern-edit-input"
                                    onClick={(e) => e.stopPropagation()}
                                  />
                                ) : (
                                  <span onClick={() => setEditingArea(areaKey)}>{area.name}</span>
                                )}
                              </div>
                              <div className="modern-actions" style={{ opacity: 1 }}>
                                <button 
                                  onClick={(e) => { 
                                    e.stopPropagation(); // Stop propagation to avoid toggling area
                                    soundService.playAdd(); 
                                    if (!isAreaExpanded) toggleArea(subject.id, area.id);
                                    onAddChapter(subject.id, area.id, "Novo Capítulo"); 
                                  }} 
                                  className="modern-action-btn" 
                                  title="Adicionar Capítulo" 
                                  style={{ width: '28px', height: '28px' }}
                                >
                                  <Plus size={14} />
                                </button>
                                <button onClick={() => { soundService.playDelete(); onDeleteArea(subject.id, area.id); }} className="modern-action-btn delete" style={{ width: '28px', height: '28px' }}>
                                  <Trash2 size={14} />
                                </button>
                              </div>
                           </div>
                           
                           {isAreaExpanded && (
                             <div className="tree-level-2">
                                {area.chapters && area.chapters.length > 0 ? area.chapters.map(chapter => {
                                   const chapterKey = `${subject.id}-${area.id}-${chapter.id}`;
                                   const isChapterExpanded = expandedChapters[chapterKey];

                                   return (
                                     <div key={chapter.id} className="chapter-block">
                                       {/* LEVEL 3: CHAPTER */}
                                       <div className="chapter-header-modern">
                                          <div 
                                            onClick={(e) => { e.stopPropagation(); toggleChapter(subject.id, area.id, chapter.id); }}
                                            style={{ cursor: 'pointer', marginRight: '6px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}
                                          >
                                            {isChapterExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                                          </div>

                                          <div className="chapter-title-modern">
                                            <Book size={14} style={{ opacity: 0.7 }} />
                                            {editingChapter === chapterKey ? (
                                              <input
                                                type="text"
                                                defaultValue={chapter.name}
                                                onBlur={(e) => {
                                                   setEditingChapter(null);
                                                   if (e.target.value.trim()) onUpdateChapterName(subject.id, area.id, chapter.id, e.target.value);
                                                }}
                                                onKeyPress={(e) => {
                                                  if (e.key === 'Enter') {
                                                    setEditingChapter(null);
                                                    if ((e.target as HTMLInputElement).value.trim()) 
                                                       onUpdateChapterName(subject.id, area.id, chapter.id, (e.target as HTMLInputElement).value);
                                                  }
                                                }}
                                                autoFocus
                                                className="modern-edit-input"
                                              />
                                            ) : (
                                              <span onClick={() => setEditingChapter(chapterKey)}>{chapter.name}</span>
                                            )}
                                          </div>
                                          <div className="modern-actions" style={{ opacity: 0.6 }}>
                                             <button 
                                               onClick={(e) => { 
                                                 e.stopPropagation();
                                                 soundService.playAdd(); 
                                                 if (!isChapterExpanded) toggleChapter(subject.id, area.id, chapter.id);
                                                 onAddTask(subject.id, area.id, chapter.id, "Nova Tarefa"); 
                                               }} 
                                               className="modern-action-btn" 
                                               title="Adicionar Tarefa" 
                                               style={{ width: '24px', height: '24px', border: 'none' }}
                                             >
                                                <FilePlus size={14} />
                                             </button>
                                             <button onClick={() => { soundService.playDelete(); onDeleteChapter(subject.id, area.id, chapter.id); }} className="modern-action-btn delete" style={{ width: '24px', height: '24px', border: 'none' }}>
                                                <Trash2 size={14} />
                                             </button>
                                          </div>
                                       </div>
                                       
                                       {/* LEVEL 4: TASKS */}
                                       {isChapterExpanded && (
                                         <div className="tree-level-3">
                                            {chapter.tasks.length > 0 ? chapter.tasks.map(task => {
                                               const taskKey = `${chapterKey}-${task.id}`;
                                               return (
                                                 <div key={task.id} className="task-modern">
                                                   <input
                                                     type="checkbox"
                                                     className="task-checkbox-modern"
                                                     checked={task.completed}
                                                     onChange={() => { soundService.playToggle(); onToggleTask(subject.id, area.id, chapter.id, task.id); }}
                                                   />
                                                   {editingTask === taskKey ? (
                                                     <input
                                                       type="text"
                                                       defaultValue={task.name}
                                                       onBlur={(e) => {
                                                         setEditingTask(null);
                                                         if (e.target.value.trim()) onUpdateTaskName(subject.id, area.id, chapter.id, task.id, e.target.value);
                                                       }}
                                                       onKeyPress={(e) => {
                                                         if (e.key === 'Enter') {
                                                            setEditingTask(null);
                                                            if ((e.target as HTMLInputElement).value.trim()) 
                                                               onUpdateTaskName(subject.id, area.id, chapter.id, task.id, (e.target as HTMLInputElement).value);
                                                         }
                                                       }}
                                                       autoFocus
                                                       className="modern-edit-input"
                                                     />
                                                   ) : (
                                                     <span 
                                                       className={`task-label-modern ${task.completed ? 'completed' : ''}`}
                                                       onClick={() => setEditingTask(taskKey)}
                                                     >
                                                       {task.name}
                                                     </span>
                                                   )}
                                                   <button 
                                                      onClick={() => { soundService.playDelete(); onDeleteTask(subject.id, area.id, chapter.id, task.id); }} 
                                                      className="modern-action-btn delete"
                                                      style={{ width: '20px', height: '20px', background: 'transparent', opacity: 0.5 }}
                                                   >
                                                      <Trash2 size={12} />
                                                   </button>
                                                 </div>
                                               );
                                            }) : (
                                              <div className="empty-branch">Sem tarefas...</div>
                                            )}
                                         </div>
                                       )}
                                     </div>
                                   );
                                }) : (
                                  <div className="empty-branch">Sem capítulos...</div>
                                )}
                             </div>
                           )}
                         </div>
                       );
                    }) : (
                      <div className="empty-branch" style={{ paddingLeft: '0' }}>Nenhuma área criada. Adicione uma para começar.</div>
                    )}
                </div>
              </div>
            )}
          </div>
        ))}
        {subjects.length === 0 && (
           <div className="empty-state">
              <p>Nenhuma matéria criada ainda.</p>
              <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>Use o campo acima para adicionar sua primeira matéria.</p>
           </div>
        )}
      </div>
    </div>
  );
};

export default SubjectManager;