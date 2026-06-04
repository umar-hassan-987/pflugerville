export default function FloatingActionButton() {
  return (
    <div className="fixed bottom-8 right-8 z-50">
      <a 
        className="bg-secondary text-surface-white w-16 h-16 rounded-full flex items-center justify-center shadow-[0px_8px_30px_rgba(0,0,0,0.12)] hover:scale-110 active:scale-95 transition-all group overflow-hidden relative" 
        href="tel:5128206505"
      >
        <div className="shimmer absolute inset-0 pointer-events-none opacity-50"></div>
        <span className="material-symbols-outlined text-3xl">emergency</span>
        <span className="absolute right-full mr-4 bg-primary text-surface-white px-4 py-2 rounded-lg text-label-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg">
          Emergency Repair
        </span>
      </a>
    </div>
  );
}
