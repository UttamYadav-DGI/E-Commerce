import React from 'react';
import { useStore } from '../../context/StoreContext';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toasts, removeToast } = useStore();

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />;
      case 'error': return <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />;
      case 'warning': return <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />;
      default: return <Info className="w-5 h-5 text-blue-500 flex-shrink-0" />;
    }
  };

  return (
    <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4 md:px-0">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-lg shadow-emerald-950/5 rounded-2xl p-3.5 flex items-center gap-3 relative overflow-hidden"
          >
            {toast.image ? (
              <img src={toast.image} alt="" className="w-11 h-11 rounded-xl object-cover border border-slate-100 flex-shrink-0" />
            ) : (
              <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                {getIcon(toast.type)}
              </div>
            )}

            <div className="flex-1 min-w-0 pr-6">
              <h4 className="font-semibold text-xs text-slate-900 leading-tight">{toast.title}</h4>
              <p className="text-xs text-slate-500 truncate mt-0.5">{toast.message}</p>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="absolute top-2.5 right-2.5 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 4, ease: 'linear' }}
              className="absolute bottom-0 left-0 h-0.5 bg-emerald-500"
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
