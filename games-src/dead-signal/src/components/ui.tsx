import { X } from 'lucide-react'

export function IconButton({ label, onClick, children, active = false }: { label: string; onClick: () => void; children: React.ReactNode; active?: boolean }) {
  return <button className={`icon-button ${active ? 'active' : ''}`} onClick={onClick} aria-label={label} title={label}>{children}</button>
}

export function ModalShell({ title, kicker, icon, onClose, children, wide = false }: { title: string; kicker: string; icon: React.ReactNode; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  return <div className="modal-backdrop"><section className={`game-modal ${wide ? 'wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
    <header className="modal-header"><div className="modal-icon">{icon}</div><div><span>{kicker}</span><h2>{title}</h2></div><IconButton label="Close" onClick={onClose}><X size={21} /></IconButton></header>
    {children}
  </section></div>
}
