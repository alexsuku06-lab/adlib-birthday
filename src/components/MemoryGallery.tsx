import React, { useState } from 'react';
import { ImagePlus, Heart, MapPin, Calendar, Tag, Trash2, X, Maximize2, Plus, Upload, Check } from 'lucide-react';
import { MemoryPhoto } from '../types';
import { triggerSingleBurst } from '../utils/audio';

interface MemoryGalleryProps {
  memories: MemoryPhoto[];
  onAddMemory: (newMem: MemoryPhoto) => void;
  onDeleteMemory: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export const MemoryGallery: React.FC<MemoryGalleryProps> = ({
  memories,
  onAddMemory,
  onDeleteMemory,
  onToggleFavorite,
}) => {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [activePhoto, setActivePhoto] = useState<MemoryPhoto | null>(null);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // Form State for new photo
  const [newTitle, setNewTitle] = useState('');
  const [newCaption, setNewCaption] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newTag, setNewTag] = useState<MemoryPhoto['tag']>('Fun');
  const [isUploading, setIsUploading] = useState(false);

  const tags = ['All', 'Favorites', 'Travel', 'Fun', 'Celebration', 'Milestone', 'Everyday'];

  const filteredMemories = memories.filter((mem) => {
    if (selectedTag === 'All') return true;
    if (selectedTag === 'Favorites') return mem.favorite;
    return mem.tag === selectedTag;
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setNewUrl(reader.result);
        }
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl || !newTitle) return;

    const newMem: MemoryPhoto = {
      id: `mem-${Date.now()}`,
      url: newUrl,
      title: newTitle,
      caption: newCaption || 'Special friendship memory ❤️',
      date: newDate || new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      location: newLocation || 'Special Place',
      tag: newTag,
      favorite: true,
    };

    onAddMemory(newMem);
    triggerSingleBurst();

    // Reset Form
    setNewTitle('');
    setNewCaption('');
    setNewUrl('');
    setNewDate('');
    setNewLocation('');
    setShowAddModal(false);
  };

  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <span>📸 Memory Lane & Photo Album</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
              {memories.length} Memories
            </span>
          </h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Cherished moments, adventures, and photos shared over the years.
          </p>
        </div>

        <button
          id="add-memory-photo-btn"
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-rose-600 hover:from-indigo-700 hover:to-rose-700 text-white font-semibold text-sm shadow-sm transition-all active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Photo Memory</span>
        </button>
      </div>

      {/* Filter Tag Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedTag === tag
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {tag === 'Favorites' ? '❤️ Favorites' : tag}
          </button>
        ))}
      </div>

      {/* Memory Photo Cards Grid */}
      {filteredMemories.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300 space-y-3">
          <ImagePlus className="w-10 h-10 text-slate-400 mx-auto" />
          <p className="text-slate-600 font-medium text-sm">No memory photos found for this filter.</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="text-xs font-semibold text-indigo-600 hover:underline"
          >
            + Upload your first photo memory
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMemories.map((mem) => (
            <div
              key={mem.id}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col"
            >
              {/* Photo Image Box */}
              <div
                className="relative aspect-4/3 bg-slate-100 overflow-hidden cursor-pointer"
                onClick={() => setActivePhoto(mem)}
              >
                <img
                  src={mem.url}
                  alt={mem.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />

                {/* Top overlay buttons */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-900/70 backdrop-blur-md text-white text-[11px] font-medium border border-white/10">
                    {mem.tag}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(mem.id);
                    }}
                    className={`p-2 rounded-xl backdrop-blur-md transition-all ${
                      mem.favorite
                        ? 'bg-rose-500 text-white'
                        : 'bg-slate-900/60 hover:bg-slate-900/80 text-white'
                    }`}
                    title="Favorite"
                  >
                    <Heart className={`w-4 h-4 ${mem.favorite ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Hover Maximize Overlay */}
                <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="p-3 rounded-2xl bg-white/90 text-slate-900 shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Photo Info */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 text-base line-clamp-1">{mem.title}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">{mem.caption}</p>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{mem.date}</span>
                  </div>
                  {mem.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                      <span className="line-clamp-1 max-w-[110px]">{mem.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Expanded Photo Lightbox Modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md p-4 flex items-center justify-center animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col md:flex-row max-h-[90vh]">
            <div className="md:w-3/5 bg-slate-900 flex items-center justify-center relative min-h-[280px]">
              <img
                src={activePhoto.url}
                alt={activePhoto.title}
                className="w-full h-full object-contain max-h-[60vh] md:max-h-[80vh]"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="md:w-2/5 p-6 flex flex-col justify-between space-y-6 bg-white overflow-y-auto">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-700 font-semibold text-xs">
                    {activePhoto.tag}
                  </span>
                  <button
                    onClick={() => setActivePhoto(null)}
                    className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3 className="text-xl font-bold text-slate-900">{activePhoto.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{activePhoto.caption}</p>

                <div className="space-y-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-indigo-600" />
                    <span>{activePhoto.date}</span>
                  </div>
                  {activePhoto.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-rose-500" />
                      <span>{activePhoto.location}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    onToggleFavorite(activePhoto.id);
                    setActivePhoto({ ...activePhoto, favorite: !activePhoto.favorite });
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border ${
                    activePhoto.favorite
                      ? 'bg-rose-50 text-rose-600 border-rose-200'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${activePhoto.favorite ? 'fill-current' : ''}`} />
                  <span>{activePhoto.favorite ? 'Favorited' : 'Add Favorite'}</span>
                </button>

                <button
                  onClick={() => {
                    onDeleteMemory(activePhoto.id);
                    setActivePhoto(null);
                  }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 border border-red-100"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add New Memory Photo Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs p-4 flex items-center justify-center animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-slate-900">Add New Friendship Memory</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-sm">
              {/* Photo Input options: File Upload or Image URL */}
              <div className="space-y-2">
                <label className="block font-semibold text-slate-700 text-xs">Photo Image</label>
                <div className="flex items-center gap-2">
                  <label className="flex-1 flex items-center justify-center gap-2 p-3 border-2 border-dashed border-indigo-200 hover:border-indigo-400 rounded-2xl bg-indigo-50/50 text-indigo-700 cursor-pointer font-medium text-xs transition-colors">
                    <Upload className="w-4 h-4" />
                    <span>{isUploading ? 'Uploading...' : 'Upload Photo from Device'}</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                </div>

                <div className="text-center text-xs text-slate-400 my-1">— OR paste image link —</div>

                <input
                  type="url"
                  placeholder="https://example.com/photo.jpg"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 text-xs"
                />

                {newUrl && (
                  <div className="mt-2 relative h-32 rounded-xl overflow-hidden border border-slate-200">
                    <img src={newUrl} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                )}
              </div>

              {/* Title & Tag */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 text-xs mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Roadtrip to Beach"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 text-xs mb-1">Category Tag</label>
                  <select
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value as MemoryPhoto['tag'])}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 text-xs bg-white"
                  >
                    <option value="Fun">Fun</option>
                    <option value="Travel">Travel</option>
                    <option value="Celebration">Celebration</option>
                    <option value="Milestone">Milestone</option>
                    <option value="Everyday">Everyday</option>
                  </select>
                </div>
              </div>

              {/* Caption */}
              <div>
                <label className="block font-semibold text-slate-700 text-xs mb-1">Memory Story / Note</label>
                <textarea
                  rows={2}
                  placeholder="What made this moment unforgettable?"
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 text-xs"
                />
              </div>

              {/* Date & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 text-xs mb-1">Date</label>
                  <input
                    type="text"
                    placeholder="e.g., August 2024"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 text-xs mb-1">Location</label>
                  <input
                    type="text"
                    placeholder="e.g., Malibu, CA"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 text-xs"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newUrl || !newTitle}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold text-xs shadow-sm transition-all"
                >
                  <Check className="w-4 h-4" />
                  <span>Save Memory Photo</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
