import { useState, useCallback } from "react";
import CommentsModal from "./CommentsModal";

const ago = (mins) => new Date(Date.now() - mins * 60000).toISOString();

const ME = {
  id: 1,
  name: "You",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&auto=format&fit=crop&q=60",
};
const AARAV = {
  id: 2,
  name: "Aarav K.",
  avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=96&auto=format&fit=crop&q=60",
};
const SARAH = {
  id: 3,
  name: "Sarah Chen",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&auto=format&fit=crop&q=60",
};
const DAVID = {
  id: 4,
  name: "David Kim",
  avatar: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=96&auto=format&fit=crop&q=60",
};

const INITIAL = [
  {
    id: "c1", user: SARAH, createdAt: ago(25), likesCount: 12, isLiked: false,
    text: "The way the charcoal fades into the paper is unreal. How long did this one take?",
    replies: [
      { id: "r1", user: AARAV, createdAt: ago(18), likesCount: 3, isLiked: true, text: "Thank you! About two evenings, mostly blending." },
      { id: "r2", user: DAVID, createdAt: ago(10), likesCount: 0, isLiked: false, text: "Would love a timelapse of this." },
    ],
  },
  {
    id: "c2", user: DAVID, createdAt: ago(180), likesCount: 4, isLiked: false,
    text: "Absolutely stunning use of negative space here.",
    replies: [],
  },
  {
    id: "c3", user: ME, createdAt: ago(60 * 26), likesCount: 1, isLiked: false,
    text: "Saving this for reference. Great composition.",
    replies: [],
  },
];

// apply `fn` to the comment (or reply) with this id
const patch = (list, id, fn) =>
  list.map((c) => ({
    ...(c.id === id ? fn(c) : c),
    replies: c.replies?.map((r) => (r.id === id ? fn(r) : r)),
  }));

export default function CommentsDemo() {
  const [open, setOpen] = useState(false);
  const [comments, setComments] = useState(INITIAL);

  const toggleLike = useCallback((id) => {
    // optimistic update: call your API here and roll back on failure
    setComments((prev) =>
      patch(prev, id, (c) => ({
        ...c,
        isLiked: !c.isLiked,
        likesCount: c.likesCount + (c.isLiked ? -1 : 1),
      }))
    );
  }, []);

  const submit = useCallback((text, parentId) => {
    const next = {
      id: `n${Date.now()}`, user: ME, text,
      createdAt: new Date().toISOString(), likesCount: 0, isLiked: false, replies: [],
    };
    setComments((prev) =>
      parentId
        ? prev.map((c) => (c.id === parentId ? { ...c, replies: [...(c.replies ?? []), next] } : c))
        : [next, ...prev]
    );
  }, []);

  const remove = useCallback((id) => {
    setComments((prev) =>
      prev
        .filter((c) => c.id !== id)
        .map((c) => ({ ...c, replies: c.replies?.filter((r) => r.id !== id) }))
    );
  }, []);

  return (
    <div className="grid min-h-screen place-items-center bg-zinc-50 dark:bg-zinc-950">
      <button
        onClick={() => setOpen(true)}
        className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white dark:bg-white dark:text-zinc-900"
      >
        Open comments
      </button>

      <CommentsModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Charcoal Study I"
        comments={comments}
        currentUser={ME}
        postOwnerId={AARAV.id}
        onSubmitComment={submit}
        onToggleCommentLike={toggleLike}
        onDeleteComment={remove}
      />
    </div>
  );
}