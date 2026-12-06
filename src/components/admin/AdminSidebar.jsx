import { LayoutGrid, Palette, LogOut, ExternalLink, Info, Layers, Tag, TrendingUp, Calculator } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { LINK_SELLER_CENTER } from "../../config/site";
import logo from "../../assets/logo.jpg";

const navItems = [
  { id: "projetos",   label: "Projetos",   iconLabel: "Projetos", icon: LayoutGrid },
  { id: "categorias", label: "Categorias", iconLabel: "Categoria", icon: Tag        },
  { id: "materiais",  label: "Materiais",  iconLabel: "Material",  icon: Layers     },
  { id: "cores",      label: "Cores / Filamentos", iconLabel: "Cores", icon: Palette },
  { id: "precos",     label: "Precificador", iconLabel: "Preços",  icon: Calculator },
  { id: "sobre",      label: "Sobre Nós",  iconLabel: "Sobre",     icon: Info       },
];

export default function AdminSidebar({ activeTab, onTabChange }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = async () => { await logout(); navigate("/admin/login"); };

  return (
    <>
      {/* ═══════════ DESKTOP — sidebar lateral ═══════════ */}
      <aside className="hidden md:flex w-64 bg-admin-sidebar border-r border-border flex-col min-h-screen">
        <div className="flex items-center gap-2 px-5 py-6 border-b border-border">
          <img src={logo} alt="Cami Impressões 3D" className="w-9 h-9 object-contain rounded-lg" />
          <span className="font-display font-bold text-primary text-sm tracking-tight">
            Cami Impressões <span className="text-accent">3D</span>
            <span className="text-muted font-normal ml-1">admin</span>
          </span>
        </div>

        <nav className="flex flex-col flex-1 p-3 gap-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => onTabChange(id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium w-full text-left transition-all border ${
                activeTab === id
                  ? "bg-admin-active-bg text-admin-active-text border-admin-active-border"
                  : "text-secondary hover:bg-surface2 hover:text-primary border-transparent"
              }`}>
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="flex flex-col gap-2 p-3 border-t border-border">
          <div className="px-3 py-2">
            <p className="text-xs text-muted">Logado como</p>
            <p className="text-xs text-secondary font-medium truncate">{user?.email}</p>
          </div>
          <a href={LINK_SELLER_CENTER} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 text-xs text-accent hover:text-accent-hover transition-colors rounded-lg hover:bg-surface2 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" /> Minhas vendas (Shopee)
          </a>
          <a href="/" target="_blank"
            className="flex items-center gap-2 px-3 py-2 text-xs text-secondary hover:text-primary transition-colors rounded-lg hover:bg-surface2">
            <ExternalLink className="w-3.5 h-3.5" /> Ver site público
          </a>
          <button onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 text-xs text-secondary hover:text-error transition-colors rounded-lg hover:bg-surface2 w-full text-left">
            <LogOut className="w-3.5 h-3.5" /> Sair
          </button>
        </div>
      </aside>

      {/* ═══════════ MOBILE — topo com logo + sair ═══════════ */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 h-14 bg-admin-sidebar border-b border-border">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Cami Impressões 3D" className="w-8 h-8 object-contain rounded-lg" />
          <span className="font-display font-bold text-primary text-sm">
            Cami Impressões <span className="text-accent">3D</span>
          </span>
        </div>
        <div className="flex items-center gap-1">
          <a href={LINK_SELLER_CENTER} target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-lg text-accent hover:bg-surface2 transition-colors" aria-label="Minhas vendas">
            <TrendingUp className="w-5 h-5" />
          </a>
          <button onClick={handleLogout}
            className="p-2 rounded-lg text-secondary hover:text-error hover:bg-surface2 transition-colors" aria-label="Sair">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* ═══════════ MOBILE — menu inferior fixo (estilo app) ═══════════ */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-admin-sidebar border-t border-border">
        <div className="grid grid-cols-6">
          {navItems.map(({ id, iconLabel, icon: Icon }) => (
            <button key={id} onClick={() => onTabChange(id)}
              className={`flex flex-col items-center justify-center gap-1 py-2 transition-colors relative ${
                activeTab === id ? "text-admin-active-text" : "text-muted hover:text-secondary"
              }`}>
              {activeTab === id && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full" style={{ backgroundColor: "var(--color-accent)" }} />
              )}
              <Icon className="w-5 h-5" />
              <span className="text-[9px] font-medium leading-none">{iconLabel}</span>
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}
