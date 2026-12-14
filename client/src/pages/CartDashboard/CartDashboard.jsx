import React, { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trash2, Mail, Phone, Copy, ShoppingBag, X, CircleLetterC } from 'lucide-react';
import { toast, Toaster } from 'sonner';
import Header from '../../components/common/Header';

/* ---------- mock data: replace with your API / cart context ---------- */

const CREATORS = {
  aarav: { id: 'aarav', name: 'Aarav K.', email: 'aarav@example.com', phone: '+91 98765 43210' },
  elena: { id: 'elena', name: 'Elena R.', email: 'elena@example.com', phone: '+91 91234 56789' },
};

const INITIAL_CART = [
  {
    id: 1, title: 'Charcoal Study I', price: 4500, creator: CREATORS.aarav,
    image: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=60&w=160&grayscale',
  },
  {
    id: 2, title: 'Noir Portrait', price: 5500, creator: CREATORS.aarav,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=60&w=160&grayscale',
  },
  {
    id: 3, title: 'Zinc Abstract', price: 3200, creator: CREATORS.elena,
    image: 'https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?auto=format&fit=crop&q=60&w=160&grayscale',
  },
];

const formatPrice = (n) => `₹${n.toLocaleString('en-IN')}`;

/* ---------- small pieces ---------- */

function ContactRow({ icon: Icon, href, value, label }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copied`);
    } catch {
      toast.error('Couldn’t copy. Select and copy it manually.');
    }
  };

  return (
    <div className="flex items-center gap-2.5">
      <Icon size={15} className="shrink-0 text-zinc-400" />
      <a
        href={href}
        className="min-w-0 flex-1 truncate text-[13px] font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
      >
        {value}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label.toLowerCase()}`}
        className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-200/70 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
      >
        <CircleLetterC size={14} />
      </button>
    </div>
  );
}

function CartItem({ item, onRemove }) {
  return (
    <li className="flex items-center gap-3 px-3.5 py-3">
      <img
        src={item.image}
        alt=""
        width={56}
        height={56}
        loading="lazy"
        decoding="async"
        className="h-14 w-14 shrink-0 rounded-lg bg-zinc-200 object-cover dark:bg-zinc-800"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{item.title}</p>
        <p className="mt-0.5 text-[13px] text-zinc-500">{formatPrice(item.price)}</p>
      </div>
      <button
        type="button"
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.title}`}
        className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
      >
        <X size={16} />
      </button>
    </li>
  );
}

/* ---------- page ---------- */

export default function CartPage() {
  const [cartItems, setCartItems] = useState(INITIAL_CART);

  // group by creator once per cart change
  const groups = useMemo(() => {
    const map = new Map();
    for (const item of cartItems) {
      const g = map.get(item.creator.id) ?? { creator: item.creator, items: [], subtotal: 0 };
      g.items.push(item);
      g.subtotal += item.price;
      map.set(item.creator.id, g);
    }
    return [...map.values()];
  }, [cartItems]);

  const total = useMemo(() => cartItems.reduce((s, i) => s + i.price, 0), [cartItems]);

  const removeItem = useCallback((id) => {
    let removed;
    setCartItems((prev) => {
      removed = prev.find((i) => i.id === id);
      return prev.filter((i) => i.id !== id);
    });
    toast('Removed from cart', {
      action: {
        label: 'Undo',
        onClick: () =>
          removed && setCartItems((prev) => [...prev, removed].sort((a, b) => a.id - b.id)),
      },
    });
  }, []);

  const clearAll = useCallback(() => {
    let previous;
    setCartItems((prev) => {
      previous = prev;
      return [];
    });
    toast('Cart cleared', { action: { label: 'Undo', onClick: () => setCartItems(previous) } });
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 font-Quicksand text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <Toaster position="top-center" theme="system" richColors/>
      <Header />

      <main className="mx-auto max-w-3xl px-2 pb-16 pt-20 sm:px-4 sm:pt-24">
        <Link
          to="/"
          className="mb-3 inline-flex items-center gap-1.5 px-1 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-white"
        >
          <ArrowLeft size={15} /> Gallery
        </Link>

        <div className="mb-4 flex items-end justify-between gap-3 px-1">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Your cart</h1>
            <p className="mt-0.5 text-[13px] text-zinc-500">
              Contact each creator to arrange payment and delivery.
            </p>
          </div>
          {cartItems.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="shrink-0 rounded-full px-2.5 py-1.5 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-200/70 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              Clear all
            </button>
          )}
        </div>

        {groups.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-zinc-200/80 bg-white py-16 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <ShoppingBag size={24} className="text-zinc-300 dark:text-zinc-600" />
            <p className="text-sm text-zinc-500">Your cart is empty.</p>
            <Link
              to="/"
              className="rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Browse artworks
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {groups.map(({ creator, items, subtotal }) => (
              <section
                key={creator.id}
                className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900"
              >
                {/* creator header */}
                <div className="flex items-center gap-3 px-3.5 pb-2.5 pt-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-zinc-100 text-sm font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {creator.name.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate text-[15px] font-semibold">{creator.name}</h2>
                    <p className="text-xs text-zinc-500">
                      {items.length} {items.length === 1 ? 'artwork' : 'artworks'}
                    </p>
                  </div>
                  <p className="text-sm font-semibold">{formatPrice(subtotal)}</p>
                </div>

                {/* contact info */}
                <div className="mx-3.5 mb-1 space-y-0.5 rounded-xl bg-zinc-50 px-3 py-2 dark:bg-zinc-800/50">
                  <ContactRow icon={Mail} href={`mailto:${creator.email}`} value={creator.email} label="Email" />
                  <ContactRow
                    icon={Phone}
                    href={`tel:${creator.phone.replace(/\s/g, '')}`}
                    value={creator.phone}
                    label="Phone"
                  />
                </div>

                {/* items */}
                <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {items.map((item) => (
                    <CartItem key={item.id} item={item} onRemove={removeItem} />
                  ))}
                </ul>
              </section>
            ))}

            {/* total */}
            <div className="flex items-center justify-between rounded-2xl border border-zinc-200/80 bg-white px-4 py-3.5 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-sm text-zinc-500">
                Total · {cartItems.length} {cartItems.length === 1 ? 'artwork' : 'artworks'}
              </span>
              <span className="text-lg font-semibold tracking-tight">{formatPrice(total)}</span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}