import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  ShoppingBag, 
  FileText, 
  Settings, 
  Bell, 
  Search, 
  Plus, 
  ChevronRight, 
  ArrowUpRight, 
  Activity, 
  Cpu, 
  Battery, 
  Globe, 
  ShieldCheck, 
  Database, 
  Zap,
  LogOut,
  Grid,
  List,
  Filter,
  Download,
  Heart,
  ShoppingCart,
  ArrowLeftRight,
  Star,
  Check,
  Truck,
  Package,
  ArrowLeft,
  Minus,
  Trash2,
  Flame,
  Sparkles,
  Sliders,
  Eye,
  EyeOff,
  Upload,
  Image as ImageIcon
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from './lib/utils';
import { 
  MOCK_FILMS, 
  MOCK_SALES_DATA, 
  MOCK_LEADS, 
  MOCK_CLIENTS, 
  MOCK_COLLABORATORS, 
  MOCK_AGENDA,
  Film,
  Lead,
  Client,
  Collaborator,
  AgendaEvent,
  User,
  UserRole
} from './constants';

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick }: any) => (
  <div 
    onClick={onClick}
    className={cn(
      "tomik-sidebar-item",
      active && "active"
    )}
  >
    <Icon size={18} />
    <span className="text-sm font-medium">{label}</span>
  </div>
);

const StatCard = ({ label, value, subValue, icon: Icon, trend }: { label: string, value: string, subValue?: string, icon: any, trend?: string }) => {
  const isPositive = trend?.startsWith('+');
  return (
    <div className="tomik-card p-5 space-y-3 group relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-tomik-accent/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-tomik-accent/10 transition-colors" />
      <div className="flex justify-between items-start relative z-10">
        <div className="p-2 bg-tomik-accent/10 rounded-lg border border-tomik-accent/20 group-hover:border-tomik-accent/40 transition-colors">
          <Icon size={18} className="text-tomik-accent" />
        </div>
        {trend && (
          <div className={cn(
            "flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold",
            isPositive ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
          )}>
            {isPositive ? <ArrowUpRight size={10} /> : <ArrowUpRight size={10} className="rotate-90" />}
            {trend}
          </div>
        )}
      </div>
      <div className="relative z-10">
        <p className="text-[10px] text-tomik-text-muted font-bold uppercase tracking-widest mb-1">{label}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-2xl font-bold text-white tracking-tight glow-text">{value}</h3>
          {subValue && <span className="text-[10px] text-tomik-text-muted font-mono">{subValue}</span>}
        </div>
      </div>
      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden mt-2">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "70%" }}
          className="h-full bg-gradient-to-r from-tomik-accent to-tomik-cyan"
        />
      </div>
    </div>
  );
};

const FilmListItem = ({ film }: { film: Film }) => (
  <div className="tomik-card p-4 flex items-center gap-4 hover:border-tomik-accent/30 transition-colors cursor-pointer group">
    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-tomik-border">
      <img src={film.image} alt={film.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
    </div>
    <div className="flex-1 min-w-0">
      <h4 className="text-sm font-bold text-white truncate group-hover:text-tomik-accent transition-colors">{film.name}</h4>
      <div className="flex gap-3 mt-1">
        <span className="text-[10px] text-tomik-text-muted font-mono uppercase">VLT: {film.vlt}%</span>
        <span className="text-[10px] text-tomik-text-muted font-mono uppercase">IRR: {film.irr}%</span>
        <span className="text-[10px] text-tomik-text-muted font-mono uppercase">UVR: {film.uvr}%</span>
      </div>
    </div>
    <div className="text-right">
      <p className="text-sm font-bold text-tomik-accent">R$ {film.price}</p>
      <p className="text-[10px] text-tomik-text-muted mt-1">{film.stock} em estoque</p>
    </div>
    <button className="p-2 text-tomik-text-muted hover:text-white transition-colors">
      <ChevronRight size={18} />
    </button>
  </div>
);

// --- Views ---

const KanbanColumn = ({ title, color, leads, onUpdateStatus }: { title: string, color: string, leads: Lead[], onUpdateStatus?: (id: string, status: Lead['status']) => void }) => (
  <div className="tomik-card min-w-[320px] flex-1 flex flex-col bg-tomik-panel/40 border-tomik-border/50">
    <div className="p-4 border-b border-tomik-border/30 flex items-center justify-between bg-white/5">
      <div className="flex items-center gap-2">
        <div className={cn("w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]", color.replace('bg-', 'text-'))} />
        <h3 className="text-[10px] font-bold text-white uppercase tracking-widest">{title}</h3>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-mono text-tomik-accent bg-tomik-accent/10 px-2 py-0.5 rounded border border-tomik-accent/20">{leads.length}</span>
        <button className="p-1 text-tomik-text-muted hover:text-white transition-colors">
          <Plus size={14} />
        </button>
      </div>
    </div>
    <div className="p-4 space-y-4 flex-1 overflow-y-auto max-h-[600px] scrollbar-hide">
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
          <p className="text-[7px] text-tomik-text-muted uppercase tracking-tighter">Estimado</p>
          <p className="text-[10px] font-bold text-white">R$ {leads.reduce((acc, l) => acc + l.value, 0)}</p>
        </div>
        <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
          <p className="text-[7px] text-tomik-text-muted uppercase tracking-tighter">Faturado</p>
          <p className="text-[10px] font-bold text-white">R$ 0</p>
        </div>
        <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
          <p className="text-[7px] text-tomik-text-muted uppercase tracking-tighter">Conversão</p>
          <p className="text-[10px] font-bold text-tomik-cyan">0%</p>
        </div>
      </div>
      
      {leads.length > 0 ? (
        leads.map(lead => (
          <div key={lead.id} className="tomik-card p-4 bg-white/5 border-white/5 hover:border-tomik-accent/30 transition-all group relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-tomik-accent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="text-xs font-bold text-white group-hover:text-tomik-accent transition-colors">{lead.name}</h4>
                <p className="text-[10px] text-tomik-text-muted">{lead.car}</p>
              </div>
              <span className="text-[10px] font-bold text-tomik-accent">R$ {lead.value}</span>
            </div>
            
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-tomik-accent/10 flex items-center justify-center text-[8px] font-bold text-tomik-accent border border-tomik-accent/20">
                  {lead.name.charAt(0)}
                </div>
                <span className="text-[8px] text-tomik-text-muted font-mono">{lead.date}</span>
              </div>
              
              <div className="flex gap-1">
                {lead.status === 'new' && onUpdateStatus && (
                  <button 
                    onClick={() => onUpdateStatus(lead.id, 'contact')}
                    className="text-[8px] font-bold text-white bg-tomik-accent/20 hover:bg-tomik-accent border border-tomik-accent/30 px-2 py-1 rounded uppercase transition-all"
                  >
                    Aprovar
                  </button>
                )}
                
                {lead.status === 'contact' && onUpdateStatus && (
                  <button 
                    onClick={() => onUpdateStatus(lead.id, 'scheduled')}
                    className="text-[8px] font-bold text-white bg-yellow-500/20 hover:bg-yellow-500 border border-yellow-500/30 px-2 py-1 rounded uppercase transition-all"
                  >
                    Agendar
                  </button>
                )}

                {lead.status === 'scheduled' && onUpdateStatus && (
                  <button 
                    onClick={() => onUpdateStatus(lead.id, 'done')}
                    className="text-[8px] font-bold text-white bg-tomik-cyan/20 hover:bg-tomik-cyan border border-tomik-cyan/30 px-2 py-1 rounded uppercase transition-all"
                  >
                    Concluir
                  </button>
                )}
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="h-32 border border-dashed border-tomik-border/30 rounded-xl flex items-center justify-center bg-white/2">
          <p className="text-[10px] text-tomik-text-muted uppercase tracking-widest">Sem registros</p>
        </div>
      )}
    </div>
  </div>
);

const StoreView = ({ leads, onUpdateStatus }: { leads: Lead[], onUpdateStatus: (id: string, status: Lead['status']) => void }) => {
  const leadsByStatus = {
    new: leads.filter(l => l.status === 'new'),
    contact: leads.filter(l => l.status === 'contact'),
    scheduled: leads.filter(l => l.status === 'scheduled'),
    done: leads.filter(l => l.status === 'done'),
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-tomik-accent/10 rounded-lg">
            <Users size={18} className="text-tomik-accent" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">Gerenciar sua lista completa de leads</h2>
            <p className="text-[10px] text-tomik-text-muted">Dica rápida: comece por "Novo" para cadastrar seu primeiro lead.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="tomik-button-secondary py-1 text-xs">Mais</button>
          <button className="tomik-button-primary py-1 text-xs flex items-center gap-2">
            <Plus size={14} /> Novo
          </button>
        </div>
      </div>

      <div className="tomik-card p-4 border-tomik-accent/30 bg-tomik-accent/5">
        <p className="text-xs font-medium text-tomik-accent">Dica: use Ctrl + clique para selecionar vários cards.</p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 flex-1">
        <KanbanColumn title="Novo" color="bg-tomik-accent" leads={leadsByStatus.new} onUpdateStatus={onUpdateStatus} />
        <KanbanColumn title="Contato" color="bg-yellow-500" leads={leadsByStatus.contact} onUpdateStatus={onUpdateStatus} />
        <KanbanColumn title="Agendamento" color="bg-blue-500" leads={leadsByStatus.scheduled} onUpdateStatus={onUpdateStatus} />
        <KanbanColumn title="Concluído" color="bg-emerald-500" leads={leadsByStatus.done} onUpdateStatus={onUpdateStatus} />
      </div>
    </div>
  );
};

const LeadsListView = ({ leads }: { leads: Lead[] }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight glow-text">Base de Leads</h2>
        <p className="text-xs text-tomik-text-muted uppercase tracking-widest mt-1">Gerenciamento de Oportunidades em Tempo Real</p>
      </div>
      <div className="flex gap-2">
        <button className="tomik-button-secondary p-2">
          <Download size={16} />
        </button>
        <button className="tomik-button-primary px-4 py-2 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Plus size={14} /> Novo Lead
        </button>
      </div>
    </div>
    <div className="tomik-card overflow-hidden border-tomik-border/30">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 border-b border-tomik-border/30">
              <th className="px-6 py-4 text-[10px] font-bold text-tomik-text-muted uppercase tracking-widest">Cliente</th>
              <th className="px-6 py-4 text-[10px] font-bold text-tomik-text-muted uppercase tracking-widest">Veículo</th>
              <th className="px-6 py-4 text-[10px] font-bold text-tomik-text-muted uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-[10px] font-bold text-tomik-text-muted uppercase tracking-widest">Valor</th>
              <th className="px-6 py-4 text-[10px] font-bold text-tomik-text-muted uppercase tracking-widest text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {leads.map(lead => (
              <tr key={lead.id} className="hover:bg-white/2 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-tomik-accent/10 border border-tomik-accent/20 flex items-center justify-center text-tomik-accent font-bold text-xs">
                      {lead.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white group-hover:text-tomik-accent transition-colors">{lead.name}</p>
                      <p className="text-[10px] text-tomik-text-muted">{lead.phone}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs text-white font-medium">{lead.car}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2 py-1 rounded text-[8px] font-bold uppercase tracking-widest border",
                    lead.status === 'new' ? "bg-tomik-accent/10 text-tomik-accent border-tomik-accent/20" :
                    lead.status === 'contact' ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                    lead.status === 'scheduled' ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" :
                    "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                  )}>
                    {lead.status === 'new' ? 'Novo' : 
                     lead.status === 'contact' ? 'Em Contato' : 
                     lead.status === 'scheduled' ? 'Agendado' : 'Concluído'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-mono font-bold text-white">R$ {lead.value}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-tomik-text-muted hover:text-white transition-colors">
                    <ChevronRight size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const AgendaView = ({ agenda }: { agenda: AgendaEvent[] }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight glow-text">Agenda Operacional</h2>
        <p className="text-xs text-tomik-text-muted uppercase tracking-widest mt-1">Sincronização de Serviços e Instalações</p>
      </div>
      <div className="flex gap-2">
        <button className="tomik-button-secondary px-4 py-2 text-xs font-bold uppercase tracking-widest">Hoje</button>
        <button className="tomik-button-primary px-4 py-2 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Plus size={14} /> Agendar
        </button>
      </div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
      {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map(day => (
        <div key={day} className="tomik-card min-h-[500px] flex flex-col bg-tomik-panel/40 border-tomik-border/50">
          <div className="p-4 border-b border-tomik-border/30 text-center bg-white/5">
            <span className="text-[10px] font-bold text-white uppercase tracking-[0.2em]">{day}</span>
          </div>
          <div className="p-3 space-y-3 flex-1 overflow-y-auto scrollbar-hide">
            {day === 'Qua' && agenda.map(event => (
              <div key={event.id} className="p-3 bg-tomik-accent/5 border border-tomik-accent/20 rounded-lg hover:border-tomik-accent/50 transition-all group cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[10px] font-bold text-white group-hover:text-tomik-accent transition-colors">{event.title}</p>
                  <div className="w-1.5 h-1.5 rounded-full bg-tomik-accent shadow-[0_0_5px_#3B82F6]" />
                </div>
                <p className="text-[8px] text-tomik-text-muted uppercase tracking-tighter">{event.client}</p>
                <div className="flex items-center gap-1 mt-2">
                  <Activity size={10} className="text-tomik-accent" />
                  <p className="text-[9px] font-mono text-tomik-accent">{event.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ClientsView = ({ clients }: { clients: Client[] }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight glow-text">Gestão de Clientes</h2>
        <p className="text-xs text-tomik-text-muted uppercase tracking-widest mt-1">Fidelização e Histórico de Relacionamento</p>
      </div>
      <button className="tomik-button-primary px-4 py-2 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
        <Plus size={14} /> Novo Cliente
      </button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {clients.map(client => (
        <div key={client.id} className="tomik-card p-6 hover:border-tomik-accent/40 transition-all group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-tomik-accent/5 rounded-full -mr-8 -mt-8 blur-xl group-hover:bg-tomik-accent/10 transition-colors" />
          <div className="flex items-center gap-4 mb-6 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-tomik-accent/10 border border-tomik-accent/20 flex items-center justify-center text-tomik-accent font-bold text-lg group-hover:scale-110 transition-transform">
              {client.name.charAt(0)}
            </div>
            <div>
              <h4 className="text-sm font-bold text-white group-hover:text-tomik-accent transition-colors">{client.name}</h4>
              <p className="text-[10px] text-tomik-text-muted font-mono">{client.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/5 relative z-10">
            <div>
              <p className="text-[8px] text-tomik-text-muted uppercase tracking-widest mb-1">Total Investido</p>
              <p className="text-sm font-bold text-tomik-accent glow-text">R$ {client.totalSpent}</p>
            </div>
            <div>
              <p className="text-[8px] text-tomik-text-muted uppercase tracking-widest mb-1">Última Visita</p>
              <p className="text-xs font-bold text-white">{client.lastService}</p>
            </div>
          </div>
          <div className="mt-6 pt-4 flex justify-end relative z-10">
            <button className="text-[10px] font-bold text-tomik-accent uppercase tracking-widest hover:glow-text transition-all">Ver Dossiê</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CollaboratorsView = ({ collaborators }: { collaborators: Collaborator[] }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight glow-text">Corpo Técnico</h2>
        <p className="text-xs text-tomik-text-muted uppercase tracking-widest mt-1">Monitoramento de Performance e Especialistas</p>
      </div>
      <button className="tomik-button-primary px-4 py-2 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
        <Plus size={14} /> Novo Especialista
      </button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {collaborators.map(colab => (
        <div key={colab.id} className="tomik-card p-6 group relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-tomik-accent/20 to-transparent" />
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-tomik-panel border border-tomik-border flex items-center justify-center text-white font-bold text-xl group-hover:border-tomik-accent/50 transition-colors">
                {colab.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h4 className="text-sm font-bold text-white group-hover:text-tomik-accent transition-colors">{colab.name}</h4>
                <p className="text-[10px] text-tomik-text-muted uppercase tracking-widest">{colab.role}</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={cn(
                "w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]",
                colab.status === 'active' ? "text-emerald-500 bg-emerald-500" : "text-tomik-text-muted bg-tomik-text-muted"
              )} />
              <span className="text-[8px] text-tomik-text-muted uppercase font-bold">{colab.status === 'active' ? 'Online' : 'Offline'}</span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-6 border-t border-white/5">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 px-2 py-1 bg-tomik-accent/10 rounded-md border border-tomik-accent/20">
                <Activity size={12} className="text-tomik-accent" />
                <span className="text-[10px] font-bold text-white">{colab.rating}</span>
              </div>
              <span className="text-[8px] text-tomik-text-muted uppercase tracking-tighter">Score de Eficiência</span>
            </div>
            <button className="text-[10px] font-bold text-tomik-accent uppercase tracking-widest hover:glow-text transition-all">Ver Perfil</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const FinanceView = () => {
  const data = [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 2000 },
    { name: 'Apr', value: 2780 },
    { name: 'May', value: 1890 },
    { name: 'Jun', value: 2390 },
    { name: 'Jul', value: 3490 },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Receita Mensal" value="R$ 45.231" trend="+12.5%" icon={Zap} subValue="vs. mês anterior" />
        <StatCard label="Ticket Médio" value="R$ 1.240" trend="+3.2%" icon={Activity} subValue="85 pedidos" />
        <StatCard label="Custo Operacional" value="R$ 12.840" trend="-5.1%" icon={ShieldCheck} subValue="Otimizado" />
        <StatCard label="Lucro Líquido" value="R$ 32.391" trend="+18.4%" icon={Zap} subValue="Margem 71%" />
      </div>

      <div className="tomik-card p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-lg font-bold text-white glow-text">Fluxo de Caixa Projetado</h3>
            <p className="text-[10px] text-tomik-text-muted uppercase tracking-widest mt-1">Análise de Liquidez e Performance Financeira</p>
          </div>
          <div className="flex gap-2">
            <button className="tomik-button-secondary px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest">Exportar PDF</button>
            <button className="tomik-button-primary px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest">Relatório Detalhado</button>
          </div>
        </div>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis 
                dataKey="name" 
                stroke="#9CA3AF" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                dy={10}
              />
              <YAxis 
                stroke="#9CA3AF" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(value) => `R$ ${value}`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#121826', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '8px', fontSize: '12px' }}
                itemStyle={{ color: '#E5E7EB' }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#3B82F6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorValue)" 
                animationDuration={2000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const ProductsView = ({ films, onOrder, initialView = 'catalog' }: { films: Film[], onOrder: (lead: Omit<Lead, 'id'>) => void, initialView?: 'catalog' | 'product' | 'cart' | 'simulator' }) => {
  const [view, setView] = useState<'catalog' | 'product' | 'cart'>(initialView === 'simulator' ? 'catalog' : initialView);
  const [selectedFilm, setSelectedFilm] = useState<Film | null>(null);
  
  React.useEffect(() => {
    if (initialView === 'simulator') {
      const el = document.getElementById('film-simulator');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [initialView]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [cart, setCart] = useState<{ film: Film, quantity: number, meters: number }[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [customMeters, setCustomMeters] = useState<number>(1);

  // Filters state
  const [priceRange, setPriceRange] = useState<number>(500);
  const [uvFilter, setUvFilter] = useState<number>(0);
  const [privacyFilter, setPrivacyFilter] = useState<string | null>(null);
  const [techFilter, setTechFilter] = useState<string | null>(null);

  // Simulator state
  const [simulatorEnvId, setSimulatorEnvId] = useState<string>('office');
  const [simulatorFilm, setSimulatorFilm] = useState<Film | null>(null);
  const [simulatorOpacity, setSimulatorOpacity] = useState<number>(60);
  const [simulatorDarkness, setSimulatorDarkness] = useState<number>(40);
  const [simulatorCompare, setSimulatorCompare] = useState<boolean>(true);
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  const simulatorEnvironments = [
    { 
      id: 'office', 
      name: 'Escritório', 
      img: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1200',
      // Glass partitions on the sides
      mask: 'polygon(0% 0%, 42% 0%, 42% 100%, 0% 100%, 58% 0%, 100% 0%, 100% 100%, 58% 100%)' 
    },
    { 
      id: 'living', 
      name: 'Sala de Estar', 
      img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
      // Large central window
      mask: 'polygon(15% 10%, 85% 10%, 85% 85%, 15% 85%)' 
    },
    { 
      id: 'car', 
      name: 'Automóvel', 
      img: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=1200',
      // Precise windshield mask for the Mustang (Steeda) front view
      mask: 'polygon(28% 42%, 72% 42%, 84% 58%, 16% 58%)' 
    },
  ];

  const currentEnv = simulatorEnvironments.find(e => e.id === simulatorEnvId) || simulatorEnvironments[0];
  const simulatorImage = currentEnv.img;

  const categories = [
    { 
      name: 'Películas arquitetônicas', 
      icon: Globe, 
      slug: 'Arquitetônica', 
      count: films.filter(f => f.category === 'Arquitetônica').length,
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=400'
    },
    { 
      name: 'Películas automotivas', 
      icon: Cpu, 
      slug: 'Automotiva', 
      count: films.filter(f => f.category === 'Automotiva').length,
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=400'
    },
    { 
      name: 'Segurança', 
      icon: ShieldCheck, 
      slug: 'Segurança', 
      count: films.filter(f => f.category === 'Segurança').length,
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400'
    },
    { 
      name: 'Decorativas', 
      icon: Grid, 
      slug: 'Decorativa', 
      count: films.filter(f => f.category === 'Decorativa').length,
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=400'
    },
    { 
      name: 'Alta performance', 
      icon: Zap, 
      slug: 'Alta Performance', 
      count: films.filter(f => f.category === 'Alta Performance').length,
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=400'
    },
  ];

  const filteredFilms = films.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         f.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || f.category === selectedCategory;
    const matchesPrice = f.price <= priceRange;
    const matchesUv = f.uvr >= uvFilter;
    const matchesTech = !techFilter || f.type.toLowerCase().includes(techFilter.toLowerCase());
    
    return matchesSearch && matchesCategory && matchesPrice && matchesUv && matchesTech;
  });

  const bestSellers = films.slice(0, 6);
  const highPerformance = films.filter(f => f.uvr > 95).slice(0, 6);
  const newArrivals = films.slice().reverse().slice(0, 6);
  const recommended = films.filter(f => f.isFeatured).slice(0, 6);

  const addToCart = (film: Film, quantity: number = 1, meters: number = 1) => {
    const existing = cart.find(item => item.film.id === film.id);
    if (existing) {
      setCart(cart.map(item => item.film.id === film.id ? { ...item, quantity: item.quantity + quantity } : item));
    } else {
      setCart([...cart, { film, quantity, meters }]);
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.film.id !== id));
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const toggleCompare = (id: string) => {
    setCompareList(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.film.price * item.quantity * item.meters), 0);

  if (view === 'product' && selectedFilm) {
    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <button 
          onClick={() => setView('catalog')}
          className="flex items-center gap-2 text-tomik-text-muted hover:text-white transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-widest">Voltar ao Catálogo</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="tomik-card p-4 aspect-square flex items-center justify-center bg-white/2">
            <img 
              src={selectedFilm.image} 
              alt={selectedFilm.name} 
              className="w-full h-full object-cover rounded-lg"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="tech-tag">{selectedFilm.category}</span>
                <span className="tech-tag bg-emerald-500/10 text-emerald-400 border-emerald-500/20">{selectedFilm.type}</span>
              </div>
              <h1 className="text-3xl font-bold text-white glow-text mb-4">{selectedFilm.name}</h1>
              <p className="text-tomik-text-muted text-sm leading-relaxed">
                {selectedFilm.description}
              </p>
            </div>

            {/* Tech Panel */}
            <div className="grid grid-cols-3 gap-4">
              <div className="tomik-card p-4 text-center bg-white/2">
                <p className="text-[8px] text-tomik-text-muted uppercase tracking-widest mb-1">VLT</p>
                <p className="text-lg font-bold text-white">{selectedFilm.vlt}%</p>
              </div>
              <div className="tomik-card p-4 text-center bg-white/2">
                <p className="text-[8px] text-tomik-text-muted uppercase tracking-widest mb-1">IRR</p>
                <p className="text-lg font-bold text-white">{selectedFilm.irr}%</p>
              </div>
              <div className="tomik-card p-4 text-center bg-white/2">
                <p className="text-[8px] text-tomik-text-muted uppercase tracking-widest mb-1">UVR</p>
                <p className="text-lg font-bold text-white">{selectedFilm.uvr}%</p>
              </div>
            </div>

            {/* Meterage Calculator */}
            <div className="tomik-card p-6 space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest">Calculadora de Metragem</h4>
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 5, 10].map(m => (
                  <button 
                    key={m}
                    onClick={() => setCustomMeters(m)}
                    className={cn(
                      "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                      customMeters === m ? "bg-tomik-accent text-white" : "bg-white/5 text-tomik-text-muted hover:bg-white/10"
                    )}
                  >
                    {m}m
                  </button>
                ))}
                <div className="flex items-center gap-2 ml-auto">
                  <input 
                    type="number" 
                    value={customMeters}
                    onChange={(e) => setCustomMeters(Number(e.target.value))}
                    className="w-16 bg-white/5 border border-white/10 rounded-lg px-2 py-2 text-xs text-center focus:outline-none focus:border-tomik-accent/50"
                  />
                  <span className="text-[10px] text-tomik-text-muted uppercase">Metros</span>
                </div>
              </div>
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-tomik-text-muted uppercase">Valor Total Estimado</p>
                  <p className="text-2xl font-bold text-tomik-accent glow-text">R$ {selectedFilm.price * customMeters}</p>
                </div>
                <button 
                  onClick={() => {
                    addToCart(selectedFilm, 1, customMeters);
                    setView('cart');
                  }}
                  className="tomik-button-primary flex items-center gap-2"
                >
                  <ShoppingCart size={16} />
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>

            <div className="flex items-center gap-6 text-tomik-text-muted">
              <div className="flex items-center gap-2">
                <Truck size={16} className="text-tomik-cyan" />
                <span className="text-[10px] uppercase font-bold">Entrega em 24h</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-400" />
                <span className="text-[10px] uppercase font-bold">Garantia Vitalícia</span>
              </div>
              <div className="flex items-center gap-2">
                <Package size={16} className="text-tomik-purple" />
                <span className="text-[10px] uppercase font-bold">Estoque: {selectedFilm.stock} un</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'cart') {
    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => setView('catalog')}
            className="flex items-center gap-2 text-tomik-text-muted hover:text-white transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-bold uppercase tracking-widest">Continuar Comprando</span>
          </button>
          <h2 className="text-xl font-bold text-white glow-text">Seu Carrinho</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.length > 0 ? (
              cart.map((item) => (
                <div key={item.film.id} className="tomik-card p-4 flex items-center gap-6">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-white/2">
                    <img src={item.film.image} alt={item.film.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-white">{item.film.name}</h4>
                    <p className="text-[10px] text-tomik-text-muted uppercase mt-1">{item.meters} metros selecionados</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-white/5 rounded-lg p-1">
                      <button 
                        onClick={() => setCart(cart.map(i => i.film.id === item.film.id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i))}
                        className="p-1 hover:bg-white/10 rounded transition-colors"
                      >
                        <Minus size={14} className="text-white" />
                      </button>
                      <span className="text-xs font-bold text-white w-6 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => setCart(cart.map(i => i.film.id === item.film.id ? { ...i, quantity: i.quantity + 1 } : i))}
                        className="p-1 hover:bg-white/10 rounded transition-colors"
                      >
                        <Plus size={14} className="text-white" />
                      </button>
                    </div>
                    <div className="text-right min-w-[100px]">
                      <p className="text-sm font-bold text-tomik-accent">R$ {item.film.price * item.quantity * item.meters}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.film.id)}
                      className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="tomik-card p-12 text-center space-y-4 border-dashed">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                  <ShoppingCart size={32} className="text-tomik-text-muted" />
                </div>
                <p className="text-tomik-text-muted text-sm">Seu carrinho está vazio.</p>
                <button onClick={() => setView('catalog')} className="tomik-button-primary">Explorar Produtos</button>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="tomik-card p-6 space-y-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest">Resumo do Pedido</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-tomik-text-muted">Subtotal</span>
                  <span className="text-white">R$ {cartTotal}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-tomik-text-muted">Frete</span>
                  <span className="text-emerald-400 font-bold">Grátis</span>
                </div>
                <div className="pt-3 border-t border-white/5 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-white">Total</span>
                  <span className="text-2xl font-bold text-tomik-accent glow-text">R$ {cartTotal}</span>
                </div>
              </div>
              <button 
                disabled={cart.length === 0}
                onClick={() => {
                  alert('Cotação enviada! Nossa equipe entrará em contato.');
                  setCart([]);
                  setView('catalog');
                }}
                className="w-full tomik-button-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Solicitar Cotação Final
              </button>
            </div>

            <div className="tomik-card p-6 space-y-4">
              <h4 className="text-[10px] font-bold text-white uppercase tracking-widest">Opções de Entrega</h4>
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-tomik-accent/20 cursor-pointer">
                  <input type="radio" name="delivery" defaultChecked className="accent-tomik-accent" />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-white">Entrega Padrão</p>
                    <p className="text-[10px] text-tomik-text-muted">2-3 dias úteis</p>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400">GRÁTIS</span>
                </label>
                <label className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/5 cursor-pointer hover:border-white/10 transition-colors">
                  <input type="radio" name="delivery" className="accent-tomik-accent" />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-white">Retirada em Loja</p>
                    <p className="text-[10px] text-tomik-text-muted">Disponível em 2h</p>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400">GRÁTIS</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-16 animate-in fade-in duration-700">
      {/* Hero Section */}
      <div className="relative h-[400px] rounded-3xl overflow-hidden group">
        <img 
          src="https://picsum.photos/seed/architecture/1920/1080" 
          alt="Hero" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-tomik-bg via-tomik-bg/60 to-transparent flex items-center px-12">
          <div className="max-w-lg space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-tomik-accent">
                <Sparkles size={16} />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Tecnologia Premium</span>
              </div>
              <h1 className="text-5xl font-bold text-white leading-tight glow-text">Películas de Alta Performance</h1>
              <div className="space-y-1">
                <p className="text-tomik-text-muted text-sm flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Tecnologia avançada de controle solar
                </p>
                <p className="text-tomik-text-muted text-sm flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Proteção UV e térmica
                </p>
                <p className="text-tomik-text-muted text-sm flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Estoque imediato
                </p>
              </div>
            </div>
            <button 
              onClick={() => {
                const el = document.getElementById('catalog-start');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="tomik-button-primary px-8 py-4 text-sm flex items-center gap-3 group"
            >
              Explorar catálogo
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Search & Cart Header */}
      <div className="flex flex-col items-center space-y-8">
        <div className="w-full max-w-3xl flex items-center gap-4">
          <div className="flex-1 relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-tomik-text-muted group-focus-within:text-tomik-accent transition-colors" size={20} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar películas, tecnologia, proteção UV..." 
              className="w-full bg-tomik-panel/50 backdrop-blur-xl border border-tomik-border rounded-2xl pl-16 pr-6 py-5 text-lg focus:outline-none focus:border-tomik-accent/50 shadow-2xl transition-all"
            />
          </div>
          <button 
            onClick={() => setView('cart')}
            className="relative p-5 bg-tomik-accent/10 rounded-2xl border border-tomik-accent/20 text-tomik-accent hover:bg-tomik-accent hover:text-white transition-all shadow-lg"
          >
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-rose-500 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-tomik-bg">
                {cart.length}
              </span>
            )}
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {['ceramic', 'nano', 'automotiva', 'arquitetônica', 'proteção UV'].map(tag => (
            <button 
              key={tag}
              onClick={() => setSearchQuery(tag)}
              className="px-4 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-full text-[10px] font-bold text-tomik-text-muted hover:text-white uppercase tracking-widest transition-all"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {categories.map((cat) => (
          <button 
            key={cat.slug}
            onClick={() => setSelectedCategory(selectedCategory === cat.slug ? null : cat.slug)}
            className={cn(
              "tomik-card group relative overflow-hidden h-48 transition-all",
              selectedCategory === cat.slug ? "border-tomik-accent ring-2 ring-tomik-accent/20" : "hover:border-white/20"
            )}
          >
            <img 
              src={cat.image} 
              alt={cat.name} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-tomik-bg via-tomik-bg/40 to-transparent" />
            
            <div className="absolute inset-0 p-6 flex flex-col items-center justify-end text-center space-y-2">
              <div className={cn(
                "p-3 rounded-xl transition-all shadow-lg mb-2",
                selectedCategory === cat.slug ? "bg-tomik-accent text-white" : "bg-white/10 text-white group-hover:bg-tomik-accent group-hover:scale-110"
              )}>
                <cat.icon size={24} />
              </div>
              <div>
                <span className="block text-sm font-bold text-white uppercase tracking-widest leading-tight">{cat.name}</span>
                <span className="text-[10px] text-tomik-text-muted uppercase font-bold tracking-widest">{cat.count} Produtos</span>
              </div>
            </div>

            {selectedCategory === cat.slug && (
              <div className="absolute top-4 right-4 w-2 h-2 bg-tomik-accent rounded-full animate-ping" />
            )}
          </button>
        ))}
      </div>

      {/* Featured Sections */}
      {!selectedCategory && !searchQuery && (
        <div className="space-y-24">
          {[
            { title: 'Mais Vendidos', icon: Flame, color: 'rose', data: bestSellers },
            { title: 'Alta Performance', icon: Zap, color: 'cyan', data: highPerformance },
            { title: 'Novidades', icon: Sparkles, color: 'purple', data: newArrivals },
            { title: 'Recomendados', icon: Star, color: 'amber', data: recommended },
          ].map((section) => (
            <div key={section.title} className="space-y-8">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "p-3 rounded-2xl shadow-lg",
                    section.color === 'rose' ? "bg-rose-500/10 text-rose-500" :
                    section.color === 'cyan' ? "bg-tomik-cyan/10 text-tomik-cyan" :
                    section.color === 'purple' ? "bg-tomik-purple/10 text-tomik-purple" :
                    "bg-amber-500/10 text-amber-500"
                  )}>
                    <section.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">{section.title}</h3>
                    <p className="text-xs text-tomik-text-muted uppercase tracking-[0.2em] font-bold">Seleção exclusiva FilmTech</p>
                  </div>
                </div>
                <button className="text-xs font-bold text-tomik-accent uppercase tracking-widest hover:underline flex items-center gap-2 group">
                  Ver todos <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              
              <div className="relative group/carousel">
                <div className="flex overflow-x-auto gap-6 pb-8 scrollbar-hide snap-x snap-mandatory">
                  {section.data.map(film => (
                    <div key={film.id} className="min-w-[320px] snap-start">
                      <ProductCard 
                        film={film} 
                        onSelect={() => { setSelectedFilm(film); setView('product'); }} 
                        onFavorite={() => toggleFavorite(film.id)} 
                        onCompare={() => toggleCompare(film.id)} 
                        isFavorite={favorites.includes(film.id)} 
                        isComparing={compareList.includes(film.id)} 
                      />
                    </div>
                  ))}
                </div>
                {/* Gradient Fades for Carousel */}
                <div className="absolute top-0 left-0 h-full w-12 bg-gradient-to-r from-tomik-bg to-transparent pointer-events-none opacity-0 group-hover/carousel:opacity-100 transition-opacity" />
                <div className="absolute top-0 right-0 h-full w-12 bg-gradient-to-l from-tomik-bg to-transparent pointer-events-none opacity-0 group-hover/carousel:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Film Simulator Section */}
      <div className="space-y-12" id="film-simulator">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-tomik-accent/10 rounded-2xl text-tomik-accent shadow-lg">
              <Eye size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white tracking-tight">Simulador Pro de Películas</h3>
              <p className="text-xs text-tomik-text-muted uppercase tracking-[0.2em] font-bold">Tecnologia de visualização em tempo real</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Motor de Renderização Ativo</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Controls & Upload */}
          <div className="tomik-card p-8 space-y-10">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-tomik-accent/20 text-tomik-accent flex items-center justify-center text-[10px]">1</span>
                  Escolha o Ambiente
                </h4>
                <button className="text-[10px] font-bold text-tomik-accent uppercase tracking-widest flex items-center gap-2 hover:opacity-80 transition-opacity">
                  <Upload size={14} /> Upload de foto
                </button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {simulatorEnvironments.map(env => (
                  <button 
                    key={env.id}
                    onClick={() => setSimulatorEnvId(env.id)}
                    className={cn(
                      "group relative aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-500",
                      simulatorEnvId === env.id ? "border-tomik-accent ring-4 ring-tomik-accent/20 scale-95" : "border-transparent hover:border-white/20"
                    )}
                  >
                    <img src={env.img} alt={env.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-center pb-3">
                      <span className="text-[10px] font-bold text-white uppercase tracking-widest">{env.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-tomik-accent/20 text-tomik-accent flex items-center justify-center text-[10px]">2</span>
                Selecione a Película
              </h4>
              <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
                {films.slice(0, 10).map(film => (
                  <button 
                    key={film.id}
                    onClick={() => {
                      setSimulatorFilm(film);
                      setSimulatorDarkness(100 - film.vlt);
                      setSimulatorOpacity(film.uvr);
                    }}
                    className={cn(
                      "min-w-[160px] p-5 rounded-2xl border transition-all text-left space-y-3 relative overflow-hidden group",
                      simulatorFilm?.id === film.id ? "bg-tomik-accent/10 border-tomik-accent shadow-[0_0_20px_rgba(0,255,255,0.1)]" : "bg-white/5 border-white/5 hover:border-white/20"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                        <div 
                          className="w-5 h-5 rounded-full shadow-inner transition-all duration-500" 
                          style={{ 
                            backgroundColor: film.vlt < 20 ? '#050505' : film.vlt < 40 ? '#1a1a1a' : film.vlt < 60 ? '#333' : '#666',
                            boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.1)'
                          }} 
                        />
                      </div>
                      {simulatorFilm?.id === film.id && <Check size={14} className="text-tomik-accent" />}
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-white uppercase line-clamp-1 tracking-tight">{film.name}</p>
                      <p className="text-[9px] text-tomik-text-muted uppercase font-bold tracking-widest">VLT: {film.vlt}%</p>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-tomik-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-8 pt-4 border-t border-white/5">
              <h4 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-tomik-accent/20 text-tomik-accent flex items-center justify-center text-[10px]">3</span>
                Ajustes de Precisão
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-tomik-text-muted">Nível de Proteção</span>
                    <span className="text-tomik-accent">{simulatorOpacity}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" max="100" 
                    value={simulatorOpacity}
                    onChange={(e) => setSimulatorOpacity(parseInt(e.target.value))}
                    className="w-full accent-tomik-accent h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer" 
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-tomik-text-muted">Escurecimento</span>
                    <span className="text-tomik-accent">{simulatorDarkness}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" max="100" 
                    value={simulatorDarkness}
                    onChange={(e) => setSimulatorDarkness(parseInt(e.target.value))}
                    className="w-full accent-tomik-accent h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer" 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Preview */}
          <div className="tomik-card p-2 relative min-h-[600px] flex items-center justify-center overflow-hidden bg-tomik-bg/50">
            <div 
              className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl group/preview select-none"
              onMouseMove={(e) => {
                if (simulatorCompare) {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 100;
                  setSliderPosition(Math.max(0, Math.min(100, x)));
                }
              }}
            >
              {/* BASE LAYER: Tinted Version (Visible on the right side of the slider) */}
              <div className="absolute inset-0">
                <img src={simulatorImage} alt="Preview Tinted Base" className="w-full h-full object-cover" />
                
                {/* Glass Mask Container - ONLY THIS PART GETS THE TINT */}
                <div 
                  className="absolute inset-0"
                  style={{
                    clipPath: currentEnv.mask,
                  }}
                >
                  {/* Simulation Layer (The actual film tint) */}
                  <motion.div 
                    initial={false}
                    animate={{ 
                      opacity: (simulatorOpacity / 100),
                      backgroundColor: `rgba(5, 10, 20, ${simulatorDarkness / 100})`
                    }}
                    className="absolute inset-0 transition-all duration-500"
                    style={{
                      mixBlendMode: 'multiply'
                    }}
                  />

                  {/* Glass Reflection/Material Effect (Glossy finish) */}
                  <motion.div 
                    initial={false}
                    animate={{ 
                      opacity: 0.2 + (simulatorDarkness / 200) // More reflection as it gets darker
                    }}
                    className="absolute inset-0 mix-blend-screen pointer-events-none"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 40%, rgba(255,255,255,0.1) 60%, rgba(255,255,255,0.3) 100%)',
                    }}
                  />

                  {/* Specular Highlight (The "shine" on the glass) */}
                  <motion.div 
                    initial={false}
                    animate={{ 
                      opacity: 0.1 + (simulatorDarkness / 300)
                    }}
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.8) 0%, transparent 60%)',
                    }}
                  />
                  
                  {/* Privacy Effect (Subtle blur for low VLT) */}
                  <motion.div 
                    initial={false}
                    animate={{ 
                      backdropFilter: `blur(${simulatorDarkness > 70 ? (simulatorDarkness - 70) / 10 : 0}px)`
                    }}
                    className="absolute inset-0 pointer-events-none"
                  />
                  
                  {/* Subtle Inner Depth Shadow */}
                  <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.5)] pointer-events-none" />
                </div>
              </div>

              {/* TOP LAYER: Original Version (Visible on the left side of the slider) */}
              <div 
                className="absolute inset-0 pointer-events-none overflow-hidden"
                style={{ 
                  clipPath: simulatorCompare ? `inset(0 ${100 - sliderPosition}% 0 0)` : 'inset(0 100% 0 0)',
                  transition: simulatorCompare ? 'none' : 'clip-path 0.5s ease-in-out'
                }}
              >
                <img 
                  src={simulatorImage} 
                  alt="Preview Original Top" 
                  className="absolute inset-0 w-full h-full object-cover" 
                />
              </div>

              {/* Slider Handle */}
              {simulatorCompare && (
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_20px_rgba(255,255,255,1)] z-40 cursor-ew-resize"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.3)] border-4 border-tomik-bg">
                    <ArrowLeftRight size={20} className="text-tomik-bg" />
                  </div>
                  
                  {/* Labels */}
                  <div className="absolute top-8 left-6 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold text-white uppercase tracking-widest whitespace-nowrap shadow-xl">
                    Sem Película
                  </div>
                  <div className="absolute top-8 right-6 bg-tomik-accent px-4 py-2 rounded-full text-[10px] font-bold text-white uppercase tracking-widest whitespace-nowrap shadow-xl">
                    Com Película
                  </div>
                </div>
              )}

              {/* Comparison Toggle Button */}
              <div className="absolute top-6 right-6 z-50">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSimulatorCompare(!simulatorCompare);
                  }}
                  className={cn(
                    "px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all backdrop-blur-xl border flex items-center gap-3 shadow-2xl",
                    simulatorCompare ? "bg-tomik-accent text-white border-tomik-accent" : "bg-black/60 text-white border-white/10 hover:bg-white/10"
                  )}
                >
                  {simulatorCompare ? <EyeOff size={14} /> : <Eye size={14} />}
                  {simulatorCompare ? 'Fixar Visualização' : 'Ativar Comparador'}
                </button>
              </div>

              {/* Active Film Card */}
              <AnimatePresence>
                {simulatorFilm && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="absolute bottom-24 left-6 z-30 p-5 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl space-y-4 max-w-[240px] shadow-2xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-tomik-accent/20 rounded-lg text-tomik-accent">
                        <Zap size={16} />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-white uppercase tracking-widest leading-none">{simulatorFilm.name}</p>
                        <p className="text-[8px] text-tomik-text-muted uppercase font-bold tracking-widest mt-1">Simulação Ativa</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                      <div className="space-y-1">
                        <p className="text-[8px] text-tomik-text-muted uppercase font-bold">VLT</p>
                        <p className="text-xs font-bold text-white">{simulatorFilm.vlt}%</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] text-tomik-text-muted uppercase font-bold">Proteção UV</p>
                        <p className="text-xs font-bold text-emerald-400">{simulatorFilm.uvr}%</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom Action Bar */}
              <div className="absolute bottom-6 left-6 right-6 p-5 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-between shadow-2xl z-30">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5">
                    <Sliders size={20} className="text-tomik-accent" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-white uppercase tracking-widest">Controle de Privacidade</p>
                    <p className="text-[9px] text-tomik-text-muted uppercase font-bold tracking-widest">Arraste o slider para comparar</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="tomik-button-primary px-8 py-3 text-[10px]">Adicionar ao Carrinho</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Catalog with Sidebar */}
      <div id="catalog-start" className="pt-12 space-y-8">
        <div className="flex items-center justify-between border-b border-white/5 pb-6">
          <div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              {selectedCategory ? `Categoria: ${selectedCategory}` : searchQuery ? `Resultados para: ${searchQuery}` : 'Catálogo Completo'}
            </h3>
            <p className="text-xs text-tomik-text-muted mt-1 uppercase tracking-widest font-bold">{filteredFilms.length} Produtos encontrados</p>
          </div>
          <div className="flex gap-3">
            <button className="tomik-button-secondary p-3"><Filter size={18} /></button>
            <button className="tomik-button-secondary p-3"><Grid size={18} /></button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-72 space-y-8 shrink-0">
            <div className="tomik-card p-6 space-y-8">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-white uppercase tracking-widest">Filtros Avançados</h4>
                <button 
                  onClick={() => {
                    setPriceRange(500);
                    setUvFilter(0);
                    setTechFilter(null);
                    setSelectedCategory(null);
                  }}
                  className="text-[9px] font-bold text-tomik-accent uppercase tracking-widest hover:underline"
                >
                  Limpar
                </button>
              </div>

              {/* Price Filter */}
              <div className="space-y-4">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-tomik-text-muted">Preço Máximo</span>
                  <span className="text-white">R$ {priceRange}</span>
                </div>
                <input 
                  type="range" 
                  min="50" max="1000" step="50"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full accent-tomik-accent" 
                />
              </div>

              {/* UV Protection Filter */}
              <div className="space-y-4">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-tomik-text-muted">Proteção UV Mín.</span>
                  <span className="text-white">{uvFilter}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="100" step="5"
                  value={uvFilter}
                  onChange={(e) => setUvFilter(parseInt(e.target.value))}
                  className="w-full accent-tomik-accent" 
                />
              </div>

              {/* Technology Filter */}
              <div className="space-y-4">
                <h5 className="text-[10px] font-bold text-tomik-text-muted uppercase tracking-widest">Tecnologia</h5>
                <div className="flex flex-wrap gap-2">
                  {['Cerâmica', 'Nano', 'Carbono', 'Metalizada'].map(tech => (
                    <button 
                      key={tech}
                      onClick={() => setTechFilter(techFilter === tech ? null : tech)}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-widest border transition-all",
                        techFilter === tech ? "bg-tomik-accent text-white border-tomik-accent" : "bg-white/5 border-white/5 text-tomik-text-muted hover:border-white/20"
                      )}
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </div>

              {/* Privacy/VLT Filter */}
              <div className="space-y-4">
                <h5 className="text-[10px] font-bold text-tomik-text-muted uppercase tracking-widest">Privacidade (VLT)</h5>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Alta (5-20%)', value: 'high' },
                    { label: 'Média (35-50%)', value: 'medium' },
                    { label: 'Baixa (70%+)', value: 'low' },
                  ].map(priv => (
                    <button 
                      key={priv.value}
                      className="px-3 py-2 rounded-lg bg-white/5 border border-white/5 text-[9px] font-bold text-tomik-text-muted uppercase tracking-widest hover:border-white/20 transition-all text-left"
                    >
                      {priv.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Promo Banner in Sidebar */}
            <div className="tomik-card p-6 bg-gradient-to-br from-tomik-accent/20 to-tomik-purple/20 border-tomik-accent/30 relative overflow-hidden group">
              <div className="relative z-10 space-y-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-widest">Frete Grátis</h4>
                <p className="text-[10px] text-tomik-text-muted leading-relaxed">Em compras acima de R$ 500,00 para todo o Brasil.</p>
                <button className="w-full py-3 bg-white text-black text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-tomik-accent hover:text-white transition-all">Saiba mais</button>
              </div>
              <Truck className="absolute -bottom-4 -right-4 text-white/5 w-24 h-24 group-hover:translate-x-2 transition-transform" />
            </div>
          </aside>

          {/* Catalog Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredFilms.map((film) => (
                <ProductCard 
                  key={film.id} 
                  film={film} 
                  onSelect={() => { setSelectedFilm(film); setView('product'); }} 
                  onFavorite={() => toggleFavorite(film.id)} 
                  onCompare={() => toggleCompare(film.id)} 
                  isFavorite={favorites.includes(film.id)} 
                  isComparing={compareList.includes(film.id)} 
                />
              ))}
            </div>
            {filteredFilms.length === 0 && (
              <div className="h-[400px] flex flex-col items-center justify-center text-center space-y-4">
                <div className="p-6 bg-white/5 rounded-full">
                  <Search size={40} className="text-tomik-text-muted" />
                </div>
                <h4 className="text-lg font-bold text-white uppercase tracking-widest">Nenhum produto encontrado</h4>
                <p className="text-sm text-tomik-text-muted">Tente ajustar seus filtros ou buscar por outro termo.</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setPriceRange(500);
                    setUvFilter(0);
                    setTechFilter(null);
                    setSelectedCategory(null);
                  }}
                  className="tomik-button-primary px-6 py-3 text-xs"
                >
                  Limpar todos os filtros
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProductCardProps {
  film: Film;
  onSelect: () => void;
  onFavorite: () => void;
  onCompare: () => void;
  isFavorite: boolean;
  isComparing: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ film, onSelect, onFavorite, onCompare, isFavorite, isComparing }) => {
  return (
    <div className="tomik-card group flex flex-col relative overflow-hidden h-full">
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {film.isFeatured && (
          <div className="bg-rose-500 text-white text-[8px] font-bold px-2 py-1 rounded shadow-lg uppercase tracking-widest">
            Destaque
          </div>
        )}
        <div className="bg-tomik-bg/80 backdrop-blur-md border border-white/10 text-white text-[8px] font-bold px-2 py-1 rounded uppercase tracking-widest">
          {film.type}
        </div>
      </div>

      {/* Actions Overlay */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
        <button 
          onClick={(e) => { e.stopPropagation(); onFavorite(); }}
          className={cn(
            "p-2.5 rounded-xl backdrop-blur-md border transition-all shadow-xl",
            isFavorite ? "bg-rose-500 text-white border-rose-400" : "bg-black/40 text-white border-white/10 hover:bg-rose-500"
          )}
        >
          <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onCompare(); }}
          className={cn(
            "p-2.5 rounded-xl backdrop-blur-md border transition-all shadow-xl",
            isComparing ? "bg-tomik-cyan text-white border-tomik-cyan/50" : "bg-black/40 text-white border-white/10 hover:bg-tomik-cyan"
          )}
        >
          <ArrowLeftRight size={16} />
        </button>
      </div>

      {/* Image */}
      <div 
        className="aspect-[4/3] overflow-hidden cursor-pointer relative"
        onClick={onSelect}
      >
        <img 
          src={film.image} 
          alt={film.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
          referrerPolicy="no-referrer" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-tomik-panel/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
          <span className="text-[10px] font-bold text-white uppercase tracking-[0.2em] bg-tomik-accent px-4 py-2 rounded-full shadow-xl">Ver Detalhes</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col space-y-4">
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-tomik-accent uppercase tracking-widest">{film.category}</span>
            <div className="flex items-center gap-1.5">
              <div className={cn("w-1.5 h-1.5 rounded-full shadow-[0_0_5px_currentColor]", film.stock > 10 ? "text-emerald-500 bg-emerald-500" : "text-amber-500 bg-amber-500")} />
              <span className="text-[9px] text-tomik-text-muted uppercase font-bold">{film.stock > 10 ? 'Em estoque' : 'Baixo estoque'}</span>
            </div>
          </div>
          <h4 className="text-base font-bold text-white group-hover:text-tomik-accent transition-colors line-clamp-1">{film.name}</h4>
        </div>
        
        {/* Specs */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white/5 p-2.5 rounded-xl text-center border border-white/5 group-hover:border-tomik-accent/20 transition-colors">
            <p className="text-[7px] text-tomik-text-muted uppercase tracking-tighter mb-1">VLT</p>
            <p className="text-xs font-bold text-white">{film.vlt}%</p>
          </div>
          <div className="bg-white/5 p-2.5 rounded-xl text-center border border-white/5 group-hover:border-tomik-accent/20 transition-colors">
            <p className="text-[7px] text-tomik-text-muted uppercase tracking-tighter mb-1">IRR</p>
            <p className="text-xs font-bold text-tomik-cyan">{film.irr}%</p>
          </div>
          <div className="bg-white/5 p-2.5 rounded-xl text-center border border-white/5 group-hover:border-tomik-accent/20 transition-colors">
            <p className="text-[7px] text-tomik-text-muted uppercase tracking-tighter mb-1">UVR</p>
            <p className="text-xs font-bold text-tomik-purple">{film.uvr}%</p>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
          <div>
            <p className="text-[9px] text-tomik-text-muted uppercase font-medium">A partir de</p>
            <p className="text-xl font-bold text-white glow-text">R$ {film.price}</p>
          </div>
          <button 
            onClick={onSelect}
            className="p-3 bg-tomik-accent/10 text-tomik-accent rounded-xl hover:bg-tomik-accent hover:text-white transition-all shadow-lg group/btn"
          >
            <Plus size={20} className="group-hover/btn:rotate-90 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

const MetricsFunnelView = () => {
  const stages = [
    { label: 'Visitantes', value: 1240, color: 'bg-tomik-accent', width: 'w-full' },
    { label: 'Contatos', value: 450, color: 'bg-tomik-cyan', width: 'w-[80%]' },
    { label: 'Orçamentos', value: 180, color: 'bg-tomik-purple', width: 'w-[60%]' },
    { label: 'Agendamentos', value: 54, color: 'bg-indigo-500', width: 'w-[40%]' },
    { label: 'Vendas', value: 32, color: 'bg-emerald-500', width: 'w-[20%]' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight glow-text">Funil de Conversão</h2>
          <p className="text-xs text-tomik-text-muted uppercase tracking-widest mt-1">Análise de Eficiência Operacional</p>
        </div>
        <div className="p-2 bg-tomik-accent/10 rounded-lg border border-tomik-accent/20">
          <Activity size={20} className="text-tomik-accent" />
        </div>
      </div>

      <div className="tomik-card p-10 flex flex-col items-center">
        <div className="w-full max-w-2xl space-y-2">
          {stages.map((stage, i) => (
            <div key={stage.label} className="relative group">
              <div className="flex items-center justify-between mb-1 px-4">
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">{stage.label}</span>
                <span className="text-[10px] font-mono text-tomik-text-muted">{stage.value}</span>
              </div>
              <div className="flex justify-center">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  className={cn("h-12 relative flex items-center justify-center overflow-hidden rounded-lg border border-white/5 group-hover:border-white/10 transition-colors", stage.width)}
                >
                  <div className={cn("absolute inset-0 opacity-20", stage.color)} />
                  <div className={cn("absolute bottom-0 left-0 h-1", stage.color, "shadow-[0_0_10px_currentColor]")} style={{ width: '100%' }} />
                  <span className="relative z-10 text-xs font-bold text-white">{stage.value}</span>
                </motion.div>
              </div>
              {i < stages.length - 1 && (
                <div className="flex justify-center py-1">
                  <div className="w-px h-4 bg-gradient-to-b from-white/20 to-transparent" />
                  <div className="absolute left-1/2 -translate-x-1/2 top-14 bg-tomik-panel border border-tomik-border px-2 py-0.5 rounded text-[8px] font-bold text-tomik-cyan z-20">
                    {Math.round((stages[i+1].value / stage.value) * 100)}% Conv.
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="tomik-card p-6 border-tomik-accent/20">
          <p className="text-[10px] text-tomik-text-muted uppercase tracking-widest mb-2">Taxa de Conversão Geral</p>
          <p className="text-2xl font-bold text-white glow-text">2.58%</p>
          <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full w-[2.58%] bg-tomik-accent shadow-[0_0_8px_#3B82F6]" />
          </div>
        </div>
        <div className="tomik-card p-6 border-tomik-cyan/20">
          <p className="text-[10px] text-tomik-text-muted uppercase tracking-widest mb-2">Tempo Médio de Fechamento</p>
          <p className="text-2xl font-bold text-white glow-text">4.2 dias</p>
          <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full w-[42%] bg-tomik-cyan shadow-[0_0_8px_#22D3EE]" />
          </div>
        </div>
        <div className="tomik-card p-6 border-tomik-purple/20">
          <p className="text-[10px] text-tomik-text-muted uppercase tracking-widest mb-2">CAC (Custo de Aquisição)</p>
          <p className="text-2xl font-bold text-white glow-text">R$ 42,50</p>
          <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full w-[65%] bg-tomik-purple shadow-[0_0_8px_#8B5CF6]" />
          </div>
        </div>
      </div>
    </div>
  );
};

const AtomAnimation = () => (
  <div className="relative w-80 h-80 flex items-center justify-center">
    {/* Background Glow */}
    <div className="absolute inset-0 bg-tomik-accent/5 rounded-full blur-3xl animate-pulse" />
    
    {/* 3D Holographic Sphere Core (AI Processor) */}
    <div className="relative z-10">
      <motion.div 
        animate={{ 
          rotate: 360,
          scale: [1, 1.05, 1],
          boxShadow: [
            "0 0 40px rgba(59, 130, 246, 0.4)",
            "0 0 60px rgba(59, 130, 246, 0.6)",
            "0 0 40px rgba(59, 130, 246, 0.4)"
          ]
        }}
        transition={{ 
          rotate: { duration: 40, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          boxShadow: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
        className="w-24 h-24 rounded-full relative overflow-hidden flex items-center justify-center border border-white/20"
        style={{
          background: 'radial-gradient(circle at 30% 30%, #22D3EE 0%, #3B82F6 50%, #8B5CF6 100%)',
        }}
      >
        {/* Volumetric Lighting & Reflections */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(255,255,255,0.4)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,_rgba(0,0,0,0.4)_0%,_transparent_60%)]" />
        
        {/* Internal "Processor" Grid Overlay */}
        <div className="absolute inset-0 opacity-20" 
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '6px 6px'
          }} 
        />
        
        {/* Core Energy Pulse */}
        <motion.div 
          animate={{ 
            opacity: [0.2, 0.5, 0.2],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-16 h-16 bg-white rounded-full blur-2xl"
        />
        
        {/* Central Icon */}
        <div className="relative z-10 flex flex-col items-center">
          <Zap size={24} className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
        </div>

        {/* Glass Shine Effect */}
        <div className="absolute top-2 left-4 w-8 h-4 bg-white/20 rounded-full blur-sm rotate-[-30deg]" />
      </motion.div>
      
      {/* Halo Effects (Depth) */}
      <div className="absolute inset-0 -m-4 rounded-full border border-tomik-cyan/20 blur-sm animate-pulse" />
      <div className="absolute inset-0 -m-8 rounded-full border border-tomik-purple/10 blur-md animate-pulse" style={{ animationDelay: '1s' }} />
    </div>
    
    {/* Orbits & Particles (Enhanced Data Lines) */}
    {/* Orbit 1 - Cyan */}
    <motion.div 
      animate={{ rotate: 360 }}
      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      className="absolute w-72 h-32 border border-tomik-cyan/10 rounded-[100%] rotate-[30deg]"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-tomik-cyan rounded-full shadow-[0_0_15px_#22D3EE]" />
      <div className="absolute bottom-0 left-1/4 -translate-x-1/2 w-1 h-1 bg-tomik-cyan/40 rounded-full" />
    </motion.div>
    
    {/* Orbit 2 - Purple */}
    <motion.div 
      animate={{ rotate: -360 }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="absolute w-72 h-32 border border-tomik-purple/10 rounded-[100%] rotate-[-30deg]"
    >
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-tomik-purple rounded-full shadow-[0_0_15px_#8B5CF6]" />
      <div className="absolute top-0 right-1/4 -translate-x-1/2 w-1 h-1 bg-tomik-purple/40 rounded-full" />
    </motion.div>
    
    {/* Orbit 3 - Blue */}
    <motion.div 
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute w-32 h-72 border border-tomik-accent/10 rounded-[100%]"
    >
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-tomik-accent rounded-full shadow-[0_0_15px_#3B82F6]" />
      <div className="absolute right-0 bottom-1/4 -translate-y-1/2 w-1 h-1 bg-tomik-accent/40 rounded-full" />
    </motion.div>

    {/* Technical HUD Rings */}
    <div className="absolute inset-0 border border-white/5 rounded-full" />
    <motion.div 
      animate={{ rotate: -360 }}
      transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      className="absolute inset-[-30px] border border-dashed border-white/10 rounded-full" 
    />
    <motion.div 
      animate={{ rotate: 360 }}
      transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      className="absolute inset-[-50px] border border-white/5 rounded-full" 
    />
  </div>
);

const AdvancedDashboard = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {/* Left Column: System & Security */}
        <div className="space-y-6">
          <div className="tomik-card p-6 border-tomik-accent/20">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-tomik-accent/10 rounded-lg">
                  <Cpu size={18} className="text-tomik-accent" />
                </div>
                <h3 className="text-xs font-bold text-white uppercase tracking-widest">Processamento de Dados</h3>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-1 h-1 rounded-full bg-emerald-500 shadow-[0_0_5px_#10b981]" />
                <span className="text-[8px] font-bold text-emerald-500 uppercase">Sistema Ativo</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] uppercase tracking-tighter">
                  <span className="text-tomik-text-muted">Carga da CPU</span>
                  <span className="text-white font-bold">84.5%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "84.5%" }}
                    className="h-full bg-gradient-to-r from-tomik-accent to-tomik-cyan"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] uppercase tracking-tighter">
                  <span className="text-tomik-text-muted">Memória Alocada</span>
                  <span className="text-white font-bold">12.4 GB</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "62%" }}
                    className="h-full bg-gradient-to-r from-tomik-purple to-tomik-accent"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="tomik-card p-6 border-rose-500/20">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-rose-500/10 rounded-lg">
                  <ShieldCheck size={18} className="text-rose-500" />
                </div>
                <h3 className="text-xs font-bold text-white uppercase tracking-widest">Proteção de Dados</h3>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-1 h-1 rounded-full bg-rose-500 shadow-[0_0_5px_#f43f5e] animate-pulse" />
                <span className="text-[8px] font-bold text-rose-500 uppercase">Seguro</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                <p className="text-[8px] text-tomik-text-muted uppercase mb-1">Firewall</p>
                <p className="text-xs font-bold text-emerald-400 glow-text">ATIVO</p>
              </div>
              <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                <p className="text-[8px] text-tomik-text-muted uppercase mb-1">Ameaças</p>
                <p className="text-xs font-bold text-white">0 BLOQUEADAS</p>
              </div>
            </div>
          </div>

          <div className="tomik-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-tomik-purple/10 rounded-lg">
                <Zap size={18} className="text-tomik-purple" />
              </div>
              <h3 className="text-xs font-bold text-white uppercase tracking-widest">Sincronização de Vendas</h3>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-tomik-text-muted uppercase">Atualização</span>
              <span className="text-[10px] font-mono text-tomik-purple">98%</span>
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="h-full w-1/3 bg-tomik-purple shadow-[0_0_10px_#8B5CF6]"
              />
            </div>
          </div>
        </div>

        {/* Center Column: Atom Animation */}
        <div className="flex flex-col items-center justify-center py-10 relative">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[400px] h-[400px] border border-tomik-accent/5 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="w-[500px] h-[500px] border border-tomik-accent/5 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
            <div className="absolute w-full h-full bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.05)_0%,_transparent_70%)]" />
          </div>
          <AtomAnimation />
          <div className="mt-8 text-center relative z-10">
            <h2 className="text-lg font-bold text-white tracking-[0.2em] uppercase glow-text">Central de Inteligência</h2>
            <p className="text-[10px] text-tomik-text-muted uppercase tracking-[0.5em] mt-2">Status Operacional: Sistema Ativo</p>
          </div>
        </div>

        {/* Right Column: Connectivity & Database */}
        <div className="space-y-6">
          <div className="tomik-card p-6 border-tomik-cyan/20">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-tomik-cyan/10 rounded-lg">
                  <Globe size={18} className="text-tomik-cyan" />
                </div>
                <h3 className="text-xs font-bold text-white uppercase tracking-widest">Conectividade Global</h3>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-1 h-1 rounded-full bg-tomik-cyan shadow-[0_0_5px_#22D3EE] animate-pulse" />
                <span className="text-[8px] font-bold text-tomik-cyan uppercase">Online</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                <span className="text-[10px] text-tomik-text-muted uppercase">Latência de Rede</span>
                <span className="text-xs font-mono text-white animate-pulse">12ms</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <p className="text-[8px] text-tomik-text-muted uppercase mb-1">N8N Link</p>
                  <p className="text-xs font-bold text-tomik-cyan">ESTÁVEL</p>
                </div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <p className="text-[8px] text-tomik-text-muted uppercase mb-1">MCP Protocol</p>
                  <p className="text-xs font-bold text-tomik-cyan">ATIVO</p>
                </div>
              </div>
            </div>
          </div>

          <div className="tomik-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-lg">
                  <Database size={18} className="text-white" />
                </div>
                <h3 className="text-xs font-bold text-white uppercase tracking-widest">Base de Dados</h3>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-[10px]">
                <span className="text-tomik-text-muted uppercase">Integridade</span>
                <span className="text-emerald-400 font-bold">100%</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-full bg-emerald-500 shadow-[0_0_5px_#10b981]" />
              </div>
              <div className="flex justify-between pt-2">
                <div className="text-center flex-1">
                  <p className="text-[8px] text-tomik-text-muted uppercase">Consultas</p>
                  <p className="text-xs font-bold text-white">1.2k</p>
                </div>
                <div className="text-center flex-1 border-l border-white/10">
                  <p className="text-[8px] text-tomik-text-muted uppercase">Backup</p>
                  <p className="text-xs font-bold text-white">2h ago</p>
                </div>
              </div>
            </div>
          </div>

          <div className="tomik-card p-4 flex items-center justify-between bg-gradient-to-r from-tomik-accent/10 to-transparent border-tomik-accent/30">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Bell size={18} className="text-tomik-accent" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full border border-tomik-panel" />
              </div>
              <span className="text-xs font-bold text-white uppercase tracking-widest">Alertas do Sistema</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-tomik-accent">12</span>
              <ChevronRight size={14} className="text-tomik-text-muted" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <div className="flex flex-wrap items-center justify-center gap-8 py-6 border-t border-white/5 bg-white/2 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-tomik-accent shadow-[0_0_8px_#3B82F6]" />
          <span className="text-[10px] text-tomik-text-muted uppercase tracking-widest">Uptime:</span>
          <span className="text-[10px] font-mono text-white">99.99%</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-tomik-cyan shadow-[0_0_8px_#22D3EE]" />
          <span className="text-[10px] text-tomik-text-muted uppercase tracking-widest">Threads:</span>
          <span className="text-[10px] font-mono text-white">1,024</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-tomik-purple shadow-[0_0_8px_#8B5CF6]" />
          <span className="text-[10px] text-tomik-text-muted uppercase tracking-widest">Encrypted:</span>
          <span className="text-[10px] font-mono text-white">AES-256</span>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentUser, setCurrentUser] = useState<User>({
    id: 'admin-1',
    name: 'Administrador',
    email: 'admin@filmtech.com',
    role: 'Admin'
  });
  const [isAdvancedMode, setIsAdvancedMode] = useState(false);
  const [activeTab, setActiveTab] = useState('Loja');
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
  const [films] = useState<Film[]>(MOCK_FILMS);
  const [clients, setClients] = useState<Client[]>(MOCK_CLIENTS);
  const [collaborators] = useState<Collaborator[]>(MOCK_COLLABORATORS);
  const [agenda] = useState<AgendaEvent[]>(MOCK_AGENDA);

  const addLead = (newLead: Omit<Lead, 'id'>) => {
    const lead: Lead = {
      ...newLead,
      id: Math.random().toString(36).substr(2, 9),
      status: 'new',
      date: new Date().toISOString().split('T')[0],
      value: newLead.value || 0,
    };
    setLeads([lead, ...leads]);
  };

  const convertToClient = (lead: Lead) => {
    const newClient: Client = {
      id: lead.id,
      name: lead.name,
      email: lead.email || '',
      phone: lead.phone,
      totalSpent: lead.value,
      lastService: new Date().toISOString().split('T')[0],
    };
    setClients(prev => [...prev, newClient]);
    setLeads(prev => prev.filter(l => l.id !== lead.id));
  };

  const updateLeadStatus = (id: string, status: Lead['status']) => {
    setLeads(leads.map(l => l.id === id ? { ...l, status } : l));
    if (status === 'done') {
      const lead = leads.find(l => l.id === id);
      if (lead) convertToClient(lead);
    }
  };

  const handleToggleAdvanced = (val: boolean) => {
    setIsAdvancedMode(val);
    if (!val) {
      setActiveTab('Loja');
    } else {
      setActiveTab('Leads CRM');
    }
  };

  const sidebarItems = currentUser.role === 'Admin' && isAdvancedMode ? [
    { icon: Users, label: 'Leads CRM' },
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: FileText, label: 'Financeiro' },
    { icon: Activity, label: 'Funil de métricas' },
    { icon: Globe, label: 'Clientes' },
    { icon: Calendar, label: 'Agenda' },
    { icon: Users, label: 'Colaboradores' },
  ] : [
    { icon: ShoppingBag, label: 'Loja' },
    { icon: Sliders, label: 'Simulador de película' },
    { icon: ShoppingCart, label: 'Carrinho' },
    { icon: Package, label: 'Pedidos' },
    { icon: Heart, label: 'Favoritos' },
    { icon: Users, label: 'Perfil' },
    { icon: FileText, label: 'Pagamentos' },
  ];

  return (
    <div className="flex h-screen bg-tomik-bg overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-tomik-border flex flex-col p-4 space-y-6 hidden lg:flex">
        <div className="px-4 py-2 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            Tomik
          </h1>
          <div className="p-1.5 bg-tomik-panel border border-tomik-border rounded-lg">
            <Grid size={16} className="text-tomik-text-muted" />
          </div>
        </div>

        <div className="flex-1 space-y-1">
          <div className="tomik-sidebar-item active mb-4">
            <Zap size={18} className="text-tomik-accent" />
            <span className="text-sm font-bold text-white">Eixo</span>
          </div>

          {sidebarItems.map(item => (
            <SidebarItem 
              key={item.label}
              icon={item.icon} 
              label={item.label} 
              active={activeTab === item.label} 
              onClick={() => setActiveTab(item.label)} 
            />
          ))}
        </div>

        <div className="pt-4 border-t border-tomik-border space-y-1">
          {/* User Switcher (Demo Only) */}
          <button 
            onClick={() => {
              const nextRole = currentUser.role === 'Admin' ? 'Client' : 'Admin';
              setCurrentUser({
                id: nextRole === 'Admin' ? 'admin-1' : 'client-1',
                name: nextRole === 'Admin' ? 'Administrador' : 'Cliente Demo',
                email: nextRole === 'Admin' ? 'admin@filmtech.com' : 'cliente@email.com',
                role: nextRole
              });
              setIsAdvancedMode(false);
              setActiveTab('Loja');
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-white/5 group mb-2"
          >
            <ArrowLeftRight size={18} className="text-tomik-text-muted group-hover:text-tomik-accent transition-colors" />
            <span className="text-[10px] font-bold text-white uppercase tracking-widest">Trocar Perfil</span>
          </button>
          <SidebarItem icon={Settings} label="Configurações" />
          <SidebarItem icon={LogOut} label="Sair" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 border-b border-tomik-border flex items-center justify-between px-6 bg-tomik-bg/50 backdrop-blur-md z-10">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-tomik-text-muted">
              <LayoutDashboard size={16} />
              <span className="text-xs font-medium">Painel de Controle FilmTech</span>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-tomik-text-muted" size={14} />
              <input 
                type="text" 
                placeholder="Buscar..." 
                className="w-full bg-tomik-panel border border-tomik-border rounded-lg pl-9 pr-4 py-1.5 text-xs focus:outline-none focus:border-tomik-accent/50"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {currentUser.role === 'Admin' && (
              <div className="flex items-center bg-tomik-panel border border-tomik-border rounded-lg p-1">
                <button 
                  onClick={() => handleToggleAdvanced(true)}
                  className={cn(
                    "px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-all",
                    isAdvancedMode ? "bg-tomik-accent text-black" : "text-tomik-text-muted"
                  )}
                >
                  Avançado
                </button>
                <button 
                  onClick={() => handleToggleAdvanced(false)}
                  className={cn(
                    "px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-all",
                    !isAdvancedMode ? "bg-tomik-accent text-black" : "text-tomik-text-muted"
                  )}
                >
                  Loja
                </button>
              </div>
            )}
            
            <div className="flex items-center gap-3 pl-4 border-l border-tomik-border">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-white">{currentUser.name}</p>
                <p className="text-[10px] text-tomik-text-muted uppercase tracking-widest">{currentUser.role}</p>
              </div>
              <div className="w-8 h-8 rounded-lg bg-tomik-accent flex items-center justify-center text-black font-bold text-xs">
                {currentUser.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'Dashboard' && isAdvancedMode && (
                  <div className="space-y-8 animate-in fade-in duration-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <StatCard label="Receita Total" value={`R$ ${clients.reduce((acc, c) => acc + c.totalSpent, 0)}`} trend="+0%" icon={Zap} subValue="vs. mês anterior" />
                      <StatCard label="Leads Ativos" value={leads.length.toString()} trend="+0%" icon={Users} subValue="Oportunidades" />
                      <StatCard label="Conversão" value={leads.length > 0 ? `${Math.round((clients.length / (leads.length + clients.length)) * 100)}%` : '0%'} trend="+0%" icon={Activity} subValue="Lead to Client" />
                      <StatCard label="Clientes" value={clients.length.toString()} trend="+0%" icon={Globe} subValue="Base fiel" />
                    </div>
                    <FinanceView />
                  </div>
                )}

                {activeTab === 'Leads CRM' && isAdvancedMode && <StoreView leads={leads} onUpdateStatus={updateLeadStatus} />}
                {activeTab === 'Agenda' && isAdvancedMode && <AgendaView agenda={agenda} />}
                {activeTab === 'Clientes' && isAdvancedMode && <ClientsView clients={clients} />}
                {activeTab === 'Colaboradores' && isAdvancedMode && <CollaboratorsView collaborators={collaborators} />}
                {activeTab === 'Financeiro' && isAdvancedMode && <FinanceView />}
                {activeTab === 'Funil de métricas' && isAdvancedMode && (
                  <div className="tomik-card p-12 text-center space-y-4">
                    <Activity size={48} className="text-tomik-accent mx-auto" />
                    <h2 className="text-xl font-bold text-white">Funil de Métricas Avançado</h2>
                    <p className="text-tomik-text-muted">Visualize o desempenho de cada etapa do seu processo de vendas.</p>
                  </div>
                )}
                
                {activeTab === 'Loja' && <ProductsView films={films} onOrder={addLead} />}
                {activeTab === 'Simulador de película' && <ProductsView films={films} onOrder={addLead} initialView="simulator" />}
                {activeTab === 'Carrinho' && <ProductsView films={films} onOrder={addLead} initialView="cart" />}
                
                {activeTab === 'Pedidos' && (
                  <div className="tomik-card p-12 text-center space-y-4">
                    <Package size={48} className="text-tomik-accent mx-auto" />
                    <h2 className="text-xl font-bold text-white">Meus Pedidos</h2>
                    <p className="text-tomik-text-muted">Acompanhe o status das suas solicitações e instalações.</p>
                  </div>
                )}

                {activeTab === 'Favoritos' && (
                  <div className="tomik-card p-12 text-center space-y-4">
                    <Heart size={48} className="text-rose-500 mx-auto" />
                    <h2 className="text-xl font-bold text-white">Meus Favoritos</h2>
                    <p className="text-tomik-text-muted">Produtos que você marcou para ver depois.</p>
                  </div>
                )}

                {activeTab === 'Perfil' && (
                  <div className="tomik-card p-12 text-center space-y-4">
                    <Users size={48} className="text-tomik-accent mx-auto" />
                    <h2 className="text-xl font-bold text-white">Meu Perfil</h2>
                    <p className="text-tomik-text-muted">Gerencie suas informações e preferências.</p>
                  </div>
                )}

                {activeTab === 'Pagamentos' && (
                  <div className="tomik-card p-12 text-center space-y-4">
                    <FileText size={48} className="text-tomik-accent mx-auto" />
                    <h2 className="text-xl font-bold text-white">Pagamentos</h2>
                    <p className="text-tomik-text-muted">Histórico de faturas e métodos de pagamento.</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
      {/* Mobile Nav Overlay (Simplified) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-tomik-panel border-t border-tomik-border flex items-center justify-around px-4 z-50">
        <button className="p-2 text-tomik-accent"><LayoutDashboard size={20} /></button>
        <button className="p-2 text-tomik-text-muted"><Users size={20} /></button>
        <button className="p-2 text-tomik-text-muted"><ShoppingBag size={20} /></button>
        <button className="p-2 text-tomik-text-muted"><Settings size={20} /></button>
      </div>
    </div>
  );
}
