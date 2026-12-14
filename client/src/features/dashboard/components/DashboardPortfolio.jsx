import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Eye, Heart, ImagePlus, Share2, Trash2, Image as ImageIcon, Video, ShoppingBag, Tag, X } from 'lucide-react';

// Internal Modal Component
function Modal({ title, isOpen, onClose, children }) {
  if (!isOpen) return null;
  return (
    <>
      <style>{`
        @keyframes slideUp {
          0% { transform: translateY(100%); opacity: 0.5; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up { animation: slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
      <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-center items-end sm:items-center p-0 sm:p-4">
        <div className="animate-slide-up bg-white dark:bg-[#121212] w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-5 md:p-8 border-t sm:border border-gray-200 dark:border-zinc-800 shadow-2xl max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h3>
            <button onClick={onClose} className="p-2 bg-gray-100 dark:bg-zinc-800 rounded-full text-gray-500 hover:text-gray-900 dark:hover:text-white transition">
              <X size={18} />
            </button>
          </div>
          {children}
        </div>
      </div>
    </>
  );
}

export default function DashboardPortfolio({ posts, setPosts }) {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All'); 
  const [editingPost, setEditingPost] = useState(null);
  const [deletingPost, setDeletingPost] = useState(null);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title?.toLowerCase().includes(search.toLowerCase());
    const matchesTab = activeTab === 'All' ? true : activeTab === 'Shop' ? post.forSale : post.type === activeTab;
    return matchesSearch && matchesTab;
  });

  const getTabIcon = (tab) => {
    switch(tab) {
      case 'Artwork': return <ImageIcon size={14} />;
      case 'Video': return <Video size={14} />;
      case 'Shop': return <ShoppingBag size={14} />;
      default: return null;
    }
  };

  const handleSavePost = (e) => {
    e.preventDefault();
    setPosts(posts.map(p => p.id === editingPost.id ? editingPost : p));
    setEditingPost(null);
  };

  const handleConfirmDelete = () => {
    setPosts(posts.filter(p => p.id !== deletingPost.id));
    setDeletingPost(null);
  };

  // Helper to extract images safely for the Edit Modal
  const editImages = editingPost?.mediaFiles?.map(m => m.url) || (editingPost?.img ? [editingPost.img] : []);

  return (
    <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-zinc-800 rounded-3xl p-4 sm:p-6 shadow-sm w-full max-w-full overflow-hidden">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold">My Portfolio</h2>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">Manage artwork, videos, and shop items</p>
        </div>
        <Link to={"/upload"} className="bg-[#5C1A24] hover:bg-[#4a151d] text-white px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition w-full sm:w-auto justify-center">
          <Plus size={18} /> Upload
        </Link>
      </div>

      {/* FILTER TABS & SEARCH */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6 w-full min-w-0">
        <div className="flex p-1 bg-gray-100 dark:bg-zinc-800/50 rounded-xl overflow-x-auto no-scrollbar w-full sm:w-auto flex-nowrap">
          {['All', 'Artwork', 'Video', 'Shop'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg whitespace-nowrap transition shrink-0 ${activeTab === tab ? 'bg-white dark:bg-zinc-700 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
            >
              {getTabIcon(tab)} {tab}
            </button>
          ))}
        </div>
        <div className="relative flex-1 min-w-0 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
          <input 
            type="text" placeholder="Search content..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-[#5C1A24] transition"
          />
        </div>
      </div>

      {/* POSTS GRID */}
      {filteredPosts.length === 0 ? (
        <div className="py-12 text-center text-gray-500 dark:text-zinc-500 border-2 border-dashed border-gray-100 dark:border-zinc-800 rounded-2xl w-full">
          <p>No content matches your filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {filteredPosts.map(post => {
            // 👇 Safe image retrieval prioritizing actual server data (mediaFiles) over mock data (img)
            const imgSrc = post.mediaFiles?.[0]?.url || post.img || "https://placehold.co/400x400/121212/5C1A24?text=No+Image";

            return (
              <div key={post.id} className="border border-gray-100 dark:border-zinc-800 rounded-2xl p-3 hover:border-gray-300 dark:hover:border-zinc-600 transition bg-white dark:bg-[#121212] flex flex-col w-full min-w-0">
                <div className="flex gap-3 sm:gap-4 w-full min-w-0">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0">
                    <img src={imgSrc} alt={post.title} className="w-full h-full rounded-xl object-cover bg-gray-100 dark:bg-zinc-800" />
                    {post.forSale && (
                      <span className="absolute -top-2 -right-2 bg-[#5C1A24] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">${post.price}</span>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1 flex-wrap">
                      <span className="inline-block text-[9px] sm:text-[10px] font-bold uppercase tracking-wide bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 px-2 py-0.5 rounded-full truncate max-w-full">{post.type}</span>
                      {post.forSale && <span className="inline-block text-[9px] sm:text-[10px] font-bold uppercase tracking-wide bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded-full">Shop</span>}
                    </div>
                    <h3 className="font-bold text-sm truncate">{post.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5 truncate">{post.description || "No description"}</p>
                    
                    <div className="flex items-center gap-3 sm:gap-4 mt-2 sm:mt-3 text-xs text-gray-500 dark:text-zinc-400 font-medium">
                      <span className="flex items-center gap-1"><Eye size={13}/> {post.views?.toLocaleString()}</span>
                      <span className="flex items-center gap-1"><Heart size={13}/> {post.likes?.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                {/* ACTION BUTTONS (Responsive paddings to prevent overflow) */}
                <div className="grid grid-cols-3 gap-1 sm:gap-2 mt-4 pt-3 border-t border-gray-100 dark:border-zinc-800 w-full">
                  <button onClick={() => setEditingPost(post)} className="flex justify-center items-center gap-1.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-gray-600 dark:text-zinc-300 hover:text-[#5C1A24] hover:bg-[#5C1A24]/10 dark:hover:bg-[#5C1A24]/20 rounded-lg transition shrink-0">
                    <ImagePlus size={14} /> Edit
                  </button>
                  <button onClick={() => alert('Link Copied!')} className="flex justify-center items-center gap-1.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-gray-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition shrink-0">
                    <Share2 size={14} /> Share
                  </button>
                  <button onClick={() => setDeletingPost(post)} className="flex justify-center items-center gap-1.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-gray-600 dark:text-zinc-300 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition shrink-0">
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* EDIT MODAL */}
      <Modal title="Edit Content" isOpen={!!editingPost} onClose={() => setEditingPost(null)}>
        {editingPost && (
          <form onSubmit={handleSavePost} className="space-y-4 sm:space-y-5">
            
            {/* 👇 IMAGE PREVIEW ADDED HERE */}
            {editImages.length > 0 && (
              <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar snap-x w-full">
                {editImages.map((src, i) => (
                  <div key={i} className="relative w-full h-40 sm:h-48 shrink-0 snap-start rounded-xl overflow-hidden border border-gray-200 dark:border-zinc-700">
                    <img src={src} className="w-full h-full object-cover" alt="Preview" />
                  </div>
                ))}
              </div>
            )}

            <div className='font-Quicksand'>
              <label className="block text-xs sm:text-sm font-bold text-gray-700 dark:text-zinc-300 mb-1.5">Title</label>
              <input type="text" value={editingPost.title} onChange={(e) => setEditingPost({...editingPost, title: e.target.value})} className="w-full h-10 sm:h-11 px-3.5 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 focus:outline-none focus:border-[#5C1A24] text-sm transition" required />
            </div>
            
            <div className=' font-Quicksand'>
              <label className="block text-xs sm:text-sm font-bold text-gray-700 dark:text-zinc-300 mb-1.5">Description</label>
              <textarea value={editingPost.description} onChange={(e) => setEditingPost({...editingPost, caption: e.target.value})} className="w-full p-3.5 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 focus:outline-none focus:border-[#5C1A24] text-sm h-20 sm:h-24 resize-none transition" />
            </div>

            <div className=' font-Quicksand'>
              <label className="block text-xs sm:text-sm font-bold text-gray-700 dark:text-zinc-300 mb-1.5 flex items-center gap-1"><Tag size={14}/> Tags (comma separated)</label>
              <input type="text" value={editingPost.tags || ''} onChange={(e) => setEditingPost({...editingPost, tags: e.target.value})} placeholder="e.g. nature, digital" className="w-full h-10 sm:h-11 px-3.5 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 focus:outline-none focus:border-[#5C1A24] text-sm transition" />
            </div>

            <div className="pt-2 border-t border-gray-100 dark:border-zinc-800 font-Quicksand">
              <label className="flex items-center gap-3 cursor-pointer p-3 bg-gray-50 dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-700">
                <input 
                  type="checkbox" 
                  checked={editingPost.forSale} 
                  onChange={(e) => setEditingPost({...editingPost, forSale: e.target.checked})}
                  className="w-4 h-4 sm:w-5 sm:h-5 accent-[#5C1A24] rounded cursor-pointer shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-gray-900 dark:text-white truncate">List for sale in Shop</div>
                  <div className="text-[11px] sm:text-xs text-gray-500 dark:text-zinc-400 truncate">Allow users to purchase this item</div>
                </div>
              </label>
            </div>

            {editingPost.forSale && (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 animate-in fade-in slide-in-from-top-2">
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-700 dark:text-zinc-300 mb-1.5">Price ($)</label>
                  <input type="number" min="0" value={editingPost.price} onChange={(e) => setEditingPost({...editingPost, price: Number(e.target.value)})} className="w-full h-10 sm:h-11 px-3.5 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 focus:outline-none focus:border-[#5C1A24] text-sm transition" />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-700 dark:text-zinc-300 mb-1.5">Stock</label>
                  <input type="number" min="0" value={editingPost.stock} onChange={(e) => setEditingPost({...editingPost, stock: Number(e.target.value)})} className="w-full h-10 sm:h-11 px-3.5 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 focus:outline-none focus:border-[#5C1A24] text-sm transition" />
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-3 sm:pt-4 border-t border-gray-100 dark:border-zinc-800">
              <button type="button" onClick={() => setEditingPost(null)} className="flex-1 h-11 sm:h-12 rounded-xl border border-gray-200 dark:border-zinc-700 font-bold text-sm text-gray-600 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition">Cancel</button>
              <button type="submit" className="flex-1 h-11 sm:h-12 rounded-xl bg-[#5C1A24] text-white font-bold text-sm hover:bg-[#4a151d] transition">Save Changes</button>
            </div>
          </form>
        )}
      </Modal>

      {/* DELETE MODAL */}
      <Modal title="Delete Content" isOpen={!!deletingPost} onClose={() => setDeletingPost(null)}>
        {deletingPost && (
          <div>
            <p className="text-gray-600 dark:text-zinc-400 text-sm mb-6 leading-relaxed">
              Are you sure you want to permanently delete <strong>"{deletingPost.title}"</strong>? This action cannot be reversed.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeletingPost(null)} className="flex-1 h-11 sm:h-12 rounded-xl border border-gray-200 dark:border-zinc-700 font-bold text-sm text-gray-600 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition">Keep Post</button>
              <button onClick={handleConfirmDelete} className="flex-1 h-11 sm:h-12 rounded-xl bg-red-600 text-white font-bold text-sm hover:bg-red-700 transition">Yes, Delete</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}