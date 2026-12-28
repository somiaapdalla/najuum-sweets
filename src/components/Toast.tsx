import { Check, ShoppingBag } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onOpenCart: () => void;
}

export function Toast({ message, onOpenCart }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-40 max-w-sm animate-fade-up"
    >
      <div className="bg-[#3D212B] text-[#FFF8F0] rounded-full px-5 py-3 shadow-lg flex items-center gap-3 text-sm">
        <span className="w-6 h-6 rounded-full bg-[#F8C8DC] text-[#C94C65] inline-flex items-center justify-center shrink-0">
          <Check className="w-3.5 h-3.5" />
        </span>
        <span className="truncate">{message}</span>
        <button
          type="button"
          onClick={onOpenCart}
          className="ml-1 inline-flex items-center gap-1 text-xs font-semibold text-[#F8C8DC] hover:text-white whitespace-nowrap shrink-0"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          View Bag
        </button>
      </div>
    </div>
  );
}
