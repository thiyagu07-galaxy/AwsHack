import React, { useEffect, useState } from 'react';
import { mockDb } from '../services/mockDb';
import { MessageSquare, Star, Reply, Trash2, Send, X } from 'lucide-react';

const Feedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [replyText, setReplyText] = useState('');
  const [activeReplyId, setActiveReplyId] = useState(null);

  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = () => {
    setFeedbacks(mockDb.getFeedback());
  };

  const handleOpenReply = (id, existingReply = '') => {
    setActiveReplyId(id);
    setReplyText(existingReply);
  };

  const handleCloseReply = () => {
    setActiveReplyId(null);
    setReplyText('');
  };

  const handleSendReply = (id) => {
    if (!replyText.trim()) return;
    
    mockDb.saveFeedback({
      ...feedbacks.find(f => f.id === id),
      reply: replyText.trim()
    });
    
    loadFeedback();
    handleCloseReply();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this feedback entry?")) {
      mockDb.deleteFeedback(id);
      loadFeedback();
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return '';
    const d = new Date(isoString);
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header-futuristic">
        <h1 className="text-3xl font-extrabold">User Feedbacks</h1>
        <p className="text-sm text-gray-400 mt-2">Review ratings, read player reports, write updates, and remove entries.</p>
      </div>

      <div className="bg-[#161B2F] p-6 rounded-xl border border-white/5 space-y-6">
        <div className="flex justify-between items-center pb-3 border-b border-white/5">
          <h3 className="text-xl font-bold font-display text-white">System Feedbacks</h3>
          <span className="text-xs text-gray-500 font-bold">{feedbacks.length} submitted</span>
        </div>

        <div className="space-y-6">
          {feedbacks.length === 0 ? (
            <p className="text-center text-gray-500 py-12">No feedbacks submitted yet.</p>
          ) : (
            feedbacks.map(fb => (
              <div 
                key={fb.id} 
                className="p-5 rounded-xl bg-white/5 border border-white/5 hover:border-purple-500/10 transition-all space-y-4"
              >
                {/* Header: Player and Rating */}
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-3">
                    <img 
                      src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${fb.playerName}`} 
                      alt={fb.playerName} 
                      className="w-8 h-8 rounded-full bg-black/40 border border-purple-500/20" 
                    />
                    <div>
                      <p className="font-bold text-white text-sm">@{fb.playerName}</p>
                      <p className="text-[10px] text-gray-500">{formatDate(fb.date)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 bg-black/30 px-2.5 py-1 rounded-lg border border-white/5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        size={12} 
                        className={i < fb.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-600"} 
                      />
                    ))}
                  </div>
                </div>

                {/* Comment text */}
                <p className="text-sm text-gray-300 pl-1">
                  {fb.comment}
                </p>

                {/* Existing Reply */}
                {fb.reply && (
                  <div className="ml-4 p-4 rounded-lg bg-purple-500/5 border-l-2 border-purple-500 text-sm space-y-1">
                    <p className="text-xs font-bold text-purple-400">Admin Support Response:</p>
                    <p className="text-gray-300 italic">"{fb.reply}"</p>
                  </div>
                )}

                {/* Actions: Reply and Delete */}
                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenReply(fb.id, fb.reply)}
                      className="btn-secondary py-1.5 px-3 text-xs flex items-center gap-1.5 cursor-pointer border-none"
                    >
                      <Reply size={12} />
                      <span>{fb.reply ? "Edit Response" : "Write Response"}</span>
                    </button>
                  </div>
                  <button
                    onClick={() => handleDelete(fb.id)}
                    className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer border-none"
                    title="Delete Feedback"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                {/* Active Reply Editor */}
                {activeReplyId === fb.id && (
                  <div className="mt-4 p-4 rounded-xl bg-black/30 border border-purple-500/20 space-y-3 animate-fade-in">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-purple-300 uppercase">Write Reply</label>
                      <button 
                        onClick={handleCloseReply}
                        className="text-gray-500 hover:text-white cursor-pointer bg-transparent border-none"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="e.g. Thanks for your support! We are looking into this..."
                        className="form-input flex-1 py-2 text-xs"
                        required
                      />
                      <button 
                        onClick={() => handleSendReply(fb.id)}
                        className="btn-primary py-2 px-3 text-xs flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Send</span>
                        <Send size={12} />
                      </button>
                    </div>
                  </div>
                )}

              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Feedback;
