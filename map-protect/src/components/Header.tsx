import { useState } from "react";
import { Shield, Menu, BarChart2, X } from "lucide-react";

interface HeaderProps {
  onVBGClick: () => void;
  onAdminClick: () => void;
}

export default function Header({ onVBGClick, onAdminClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleAdmin = () => {
    setMenuOpen(false);
    onAdminClick();
  };
  const handleVBG = () => {
    setMenuOpen(false);
    onVBGClick();
  };

  return (
    <header className="header">
      <div className="header-brand">
        <div className="header-logo">
          <Shield size={22} />
        </div>
        <div className="header-title">
          <span className="header-name">MAP-PROTECT</span>
          <span className="header-subtitle">
            Manifeste Paris 2026 — Protection des Femmes et des Enfants
          </span>
        </div>
      </div>

      {/* Actions visibles en desktop */}
      <div className="header-actions">
        <button className="btn-admin" onClick={handleAdmin}>
          <BarChart2 size={16} />
          ADMINISTRATION
        </button>
        <button className="btn-vbg" onClick={handleVBG}>
          <Shield size={16} />
          MODULE VBG
        </button>
      </div>

      {/* Bouton hamburger, visible seulement en mobile */}
      <button
        className="btn-menu-toggle"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Panneau mobile déroulant */}
      {menuOpen && (
        <>
          <div
            className="mobile-nav-backdrop"
            onClick={() => setMenuOpen(false)}
          />
          <div className="mobile-nav-panel">
            <button className="mobile-nav-item" onClick={handleAdmin}>
              <BarChart2 size={18} /> Administration
            </button>
            <button
              className="mobile-nav-item mobile-nav-item-danger"
              onClick={handleVBG}
            >
              <Shield size={18} /> Module VBG
            </button>
          </div>
        </>
      )}
    </header>
  );
}
