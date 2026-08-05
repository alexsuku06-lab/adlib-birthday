import React, { useState } from 'react';
import { Sparkles, Compass, GraduationCap, Heart, Clock, Plus, Trash2, X, Check } from 'lucide-react';
import { Milestone } from '../types';
import { triggerSingleBurst } from '../utils/audio';

interface MilestoneTimelineProps {
  milestones: Milestone[];
  onAddMilestone: (newM: Milestone) => void;
  onDeleteMilestone: (id: string) => void;
}

export const MilestoneTimeline: React.FC<MilestoneTimelineProps> = ({
  milestones,
  onAddMilestone,
  onDeleteMilestone,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [year, setYear] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleIcon = (name: string) => {
    switch (name) {
      case 'Compass':
        return <Compass className="w-4 h-4 text-indigo-600" />;
      case 'GraduationCap':
        return <GraduationCap className="w-4 h-4 text-purple-600" />;
      case 'Heart':
        return <Heart className="w-4 h-4 text-rose-600 fill-current" />;
      default:
        return <Sparkles className="w-4 h-4 text-amber-500" />;
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !year) return;

    const newM: Milestone = {
      id: `m-${Date.now()}`,
      year,
      title,
      description: description || 'Special milestone together',
      iconName: 'Sparkles',
    };

    onAddMilestone(newM);
    triggerSingleBurst();
    setYear('');
    setTitle('');
    setDescription('');
    setShowAddModal(false);
  };

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-6 h-6 text-indigo-600" />
            <span>Friendship Journey & Milestones</span>
          </h2>
          <p className="text-slate-500 text-sm">Key chapters and memorable moments of our friendship.</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Chapter</span>
        </button>
      </div>

      <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 space-y-8 my-4">
        {milestones.map((item) => (
          <div key={item.id} className="relative group">
            {/* Circle Node Icon */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-0 w-8 h-8 rounded-full bg-white border-2 border-indigo-500 flex items-center justify-center shadow-xs">
              {handleIcon(item.iconName)}
            </div>

            {/* Card Content */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-bold text-xs">
                  {item.year}
                </span>
                <button
                  onClick={() => onDeleteMilestone(item.id)}
                  className="p-1 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Remove milestone"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <h3 className="font-bold text-slate-900 text-base">{item.title}</h3>
              <p className="text-slate-600 text-xs leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Add Chapter Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs p-4 flex items-center justify-center">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base">Add Friendship Milestone</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Year / Period *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., 2021"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., First Trip Together"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Short note about this memory"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Save Chapter</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
