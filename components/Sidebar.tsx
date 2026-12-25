"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home, Users, Briefcase, GitBranch, MessageSquare, Mail, FileText,
  BarChart2, Settings, Code2, Puzzle, Zap, Star, Package, ShoppingCart,
  FileBarChart, Calendar, FolderKanban, ChevronDown, ChevronRight, X, Menu,
  BookOpen, Send, LifeBuoy, CreditCard, TrendingUp, LayoutTemplate, Activity, Library, Target, Truck, Calculator } from "lucide-react";

interface NavItem {
  title: string;
  href?: string;
  icon?: React.ReactNode;
  children?: NavItem[];
  badge?: string;
  group?: string;
}

const navigation: NavItem[] = [
  {
    title: "Primeros Pasos",
    group: "Primeros pasos",
    icon: <Home size={16} />,
    children: [
      { title: "¿Qué es FusionCRM?", href: "/docs" },
      { title: "¿Qué es un CRM?", href: "/docs/que-es-un-crm" },
      { title: "Ruta para empezar", href: "/docs/getting-started" },
      { title: "Cómo acceder", href: "/docs/getting-started#acceder" },
      { title: "Navegación general", href: "/docs/getting-started#navegacion" },
    ],
  },
  {
    title: "Contactos",
    group: "Contactos",
    icon: <Users size={16} />,
    children: [
      { title: "Directorio de contactos", href: "/docs/contacts" },
      { title: "Crear y editar contactos", href: "/docs/contacts#crud" },
      { title: "Pestañas de la ficha", href: "/docs/contacts#detail-tabs" },
      { title: "Ciudad y departamento", href: "/docs/contacts#city" },
      { title: "Campos personalizados", href: "/docs/contacts#custom-fields" },
      { title: "Listas y segmentos", href: "/docs/contacts#lists" },
      { title: "Importar contactos", href: "/docs/contacts#import" },
      { title: "Filtros avanzados", href: "/docs/contacts#filters" },
    ],
  },
  {
    title: "Empresas",
    group: "Contactos",
    icon: <Briefcase size={16} />,
    children: [
      { title: "Personas y cuentas", href: "/docs/companies" },
      { title: "Crear y vincular", href: "/docs/companies#create" },
      { title: "La ficha de la empresa", href: "/docs/companies#detail" },
    ],
  },
  {
    title: "Negocios",
    group: "Negocio",
    icon: <Briefcase size={16} />,
    children: [
      { title: "Vista Kanban", href: "/docs/deals" },
      { title: "Crear y editar negocios", href: "/docs/deals#crud" },
      { title: "Etapas y movimiento", href: "/docs/deals#stages" },
      { title: "Filtros y búsqueda", href: "/docs/deals#filters" },
      { title: "Productos en negocios", href: "/docs/deals#products" },
      { title: "Requisitos por etapa", href: "/docs/deals#requirements" },
      { title: "Fecha de cierre", href: "/docs/deals#close-dates" },
      { title: "Actividades y próximo paso", href: "/docs/deals#activities" },
    ],
  },
  {
    title: "Pipelines",
    group: "Negocio",
    icon: <GitBranch size={16} />,
    children: [
      { title: "Pipelines de negocios", href: "/docs/pipelines" },
      { title: "Crear pipeline", href: "/docs/pipelines#create" },
      { title: "Configurar etapas", href: "/docs/pipelines#stages" },
    ],
  },
  {
    title: "Cotizaciones",
    group: "Negocio",
    icon: <FileText size={16} />,
    children: [
      { title: "Gestión de cotizaciones", href: "/docs/quotes" },
      { title: "Crear cotización", href: "/docs/quotes#create" },
      { title: "Productos y precios", href: "/docs/quotes#products" },
    ],
  },
  {
    title: "Productos",
    group: "Negocio",
    icon: <Package size={16} />,
    children: [
      { title: "Catálogo de productos", href: "/docs/products" },
      { title: "Crear producto", href: "/docs/products#create" },
    ],
  },
  {
    title: "Envíos",
    group: "Negocio",
    icon: <Truck size={16} />,
    children: [
      { title: "Qué puedes hacer", href: "/docs/shipments" },
      { title: "Antes de empezar", href: "/docs/shipments#setup" },
      { title: "Cotizar y generar una guía", href: "/docs/shipments#quote" },
      { title: "Estados del envío", href: "/docs/shipments#statuses" },
      { title: "Rastrear, etiqueta y cancelar", href: "/docs/shipments#actions" },
      { title: "Configuración de envíos", href: "/docs/shipments#settings" },
      { title: "Etiquetas y rótulos", href: "/docs/shipments#labels" },
      { title: "Errores comunes", href: "/docs/shipments#errors" },
    ],
  },
  {
    title: "Reportes",
    group: "Negocio",
    icon: <BarChart2 size={16} />,
    children: [
      { title: "Mis Reportes", href: "/docs/reports" },
      { title: "Ventas de un mes", href: "/docs/reports#sales" },
      { title: "Crear tus propios reportes", href: "/docs/reports#custom" },
      { title: "Previsión de ventas", href: "/docs/reports#forecast" },
      { title: "Lead Scoring", href: "/docs/lead-scoring" },
    ],
  },
  {
    title: "Facturación",
    group: "Facturación",
    icon: <CreditCard size={16} />,
    children: [
      { title: "Facturas electrónicas", href: "/docs/invoices" },
      { title: "Crear factura", href: "/docs/invoices#create" },
      { title: "Recepción de facturas", href: "/docs/invoices#incoming" },
      { title: "Notas crédito", href: "/docs/invoices#credit-notes" },
      { title: "Notas débito", href: "/docs/invoices#debit-notes" },
      { title: "Cuentas por cobrar", href: "/docs/invoices#receivables" },
      { title: "Retenciones del cliente", href: "/docs/invoices#customer-withholdings" },
      { title: "Documentos soporte", href: "/docs/invoices#support-documents" },
      { title: "Retenciones a proveedores", href: "/docs/invoices#withholdings-config" },
      { title: "Certificados de retención", href: "/docs/invoices#certificates" },
      { title: "Informes de facturación", href: "/docs/invoices#reports" },
      { title: "Verificador CUFE", href: "/docs/invoices#verify-cufe" },
      { title: "Configuración DIAN", href: "/docs/invoices#config" },
      { title: "Alta en la DIAN", href: "/docs/alta-dian" },
      { title: "Habilitar documento soporte", href: "/docs/alta-dian#documento-soporte" },
    ],
  },
  {
    title: "Contabilidad",
    group: "Facturación",
    icon: <Calculator size={16} />,
    children: [
      { title: "Qué es y cómo se activa", href: "/docs/contabilidad" },
      { title: "Dónde está cada cosa en el menú", href: "/docs/contabilidad#menu" },
      { title: "Configura tu contabilidad", href: "/docs/contabilidad#configurar" },
      { title: "Documento interno de venta", href: "/docs/contabilidad#documento-interno" },
      { title: "Comprobantes", href: "/docs/contabilidad#comprobantes" },
      { title: "Bancos y caja", href: "/docs/contabilidad#bancos-y-caja" },
      { title: "Transferencias entre cuentas", href: "/docs/contabilidad#transferencias" },
      { title: "Recibos de caja y egresos", href: "/docs/contabilidad#recibos-y-egresos" },
      { title: "Registrar pago y compras", href: "/docs/contabilidad#registrar-pago" },
      { title: "Cobros por API y asistente", href: "/docs/contabilidad#api-y-mcp" },
      { title: "Conciliación bancaria", href: "/docs/contabilidad#conciliacion" },
      { title: "Inventario", href: "/docs/contabilidad#inventario" },
      { title: "Importar desde otro software", href: "/docs/contabilidad#importar" },
      { title: "Libros", href: "/docs/contabilidad#libros" },
      { title: "Estados financieros", href: "/docs/contabilidad#estados-financieros" },
      { title: "Revisión y registro de cambios", href: "/docs/contabilidad#revision" },
      { title: "Impuestos: borradores de IVA, retención y Simple", href: "/docs/contabilidad#impuestos" },
      { title: "Información exógena", href: "/docs/contabilidad/exogena" },
      { title: "Cierre del año", href: "/docs/contabilidad#cierre-anual" },
      { title: "Quién puede hacer qué", href: "/docs/contabilidad#roles" },
      { title: "Lo que todavía no hay", href: "/docs/contabilidad#pendiente" },
    ],
  },
  {
    title: "Conversaciones",
    group: "Comunicación",
    icon: <MessageSquare size={16} />,
    children: [
      { title: "Vista general", href: "/docs/conversations" },
      { title: "Cómo escribirle a un cliente (WhatsApp)", href: "/docs/conversations#iniciar-whatsapp" },
      { title: "Tipos de mensajes", href: "/docs/conversations#message-types" },
      { title: "WhatsApp", href: "/docs/conversations#whatsapp" },
      { title: "Reenviar mensajes", href: "/docs/conversations#forward" },
      { title: "Respuestas rápidas", href: "/docs/conversations#quick-replies" },
      { title: "Asignación de chats", href: "/docs/conversations#assignment" },
      { title: "Kanban, líneas y pipelines", href: "/docs/conversations#kanban" },
      { title: "Pipelines de conversación", href: "/docs/conversation-pipelines" },
      { title: "Líneas de WhatsApp (varios números)", href: "/docs/whatsapp-lines" },
      { title: "Perfil de negocio (foto y datos)", href: "/docs/whatsapp-lines#profile" },
    ],
  },
  {
    title: "Plantillas de WhatsApp",
    group: "Comunicación",
    icon: <BookOpen size={16} />,
    children: [
      { title: "Gestión de plantillas", href: "/docs/whatsapp-templates" },
      { title: "Crear template", href: "/docs/whatsapp-templates#create" },
      { title: "Variables y parámetros", href: "/docs/whatsapp-templates#variables" },
      { title: "Envío masivo", href: "/docs/whatsapp-templates#mass-send" },
      { title: "Límites de mensajes de Meta", href: "/docs/whatsapp-templates#limits" },
      { title: "Plantillas por línea", href: "/docs/whatsapp-templates#lines" },
      { title: "Crear por API o MCP", href: "/docs/whatsapp-templates#api" },
    ],
  },
  {
    title: "Correo",
    group: "Comunicación",
    icon: <Mail size={16} />,
    children: [
      { title: "Bandeja de entrada", href: "/docs/email" },
      { title: "Conectar cuenta de correo", href: "/docs/email#connect" },
      { title: "Quién ve cada buzón", href: "/docs/email#mailbox-access" },
      { title: "Autenticar tu dominio", href: "/docs/correo-dominio" },
      { title: "Cómo mandar correos", href: "/docs/enviar-correos" },
      { title: "Asignar correos al equipo", href: "/docs/email#assign" },
      { title: "Redactar correo", href: "/docs/email#compose" },
      { title: "Correos programados", href: "/docs/email#scheduled" },
      { title: "Fragmentos", href: "/docs/email#snippets" },
    ],
  },
  {
    title: "Campañas Masivas",
    group: "Comunicación",
    icon: <Send size={16} />,
    children: [
      { title: "Email masivo", href: "/docs/mass-campaigns" },
      { title: "WhatsApp masivo", href: "/docs/mass-campaigns#whatsapp" },
      { title: "Segmentación", href: "/docs/mass-campaigns#segmentation" },
    ],
  },
  {
    title: "Formularios web",
    group: "Comunicación",
    icon: <Send size={16} />,
    children: [
      { title: "Para qué sirven", href: "/docs/forms" },
      { title: "Link, embed o webhook", href: "/docs/forms#share" },
      { title: "Qué pasa con cada envío", href: "/docs/forms#submit" },
      { title: "Después del envío", href: "/docs/forms#after" },
    ],
  },
  {
    title: "Páginas de aterrizaje",
    group: "Comunicación",
    icon: <LayoutTemplate size={16} />,
    children: [
      { title: "Para qué sirven", href: "/docs/landing-pages" },
      { title: "Crear una en 10 minutos", href: "/docs/landing-pages#create" },
      { title: "Los 8 bloques", href: "/docs/landing-pages#blocks" },
      { title: "Publicar y compartir", href: "/docs/landing-pages#publish" },
      { title: "Estadísticas", href: "/docs/landing-pages#stats" },
    ],
  },
  {
    title: "Biblioteca",
    group: "Comunicación",
    icon: <Library size={16} />,
    children: [
      { title: "Para qué sirve", href: "/docs/biblioteca" },
      { title: "Subir archivos", href: "/docs/biblioteca#upload" },
      { title: "Usar archivos en la IA", href: "/docs/biblioteca#ai" },
    ],
  },
  {
    title: "Agentes IA",
    group: "Comunicación",
    icon: <Star size={16} />,
    badge: "IA",
    children: [
      { title: "¿Qué es un agente IA?", href: "/docs/agentes-ia" },
      { title: "Crear un agente", href: "/docs/agentes-ia#setup" },
      { title: "Habilidades (tools)", href: "/docs/agentes-ia#tools" },
      { title: "Base de conocimiento", href: "/docs/agentes-ia#knowledge" },
    ],
  },
  {
    title: "Calendario",
    group: "Planeación",
    icon: <Calendar size={16} />,
    children: [
      { title: "Vista de calendario", href: "/docs/calendar" },
      { title: "Crear eventos", href: "/docs/calendar#events" },
    ],
  },
  {
    title: "Proyectos",
    group: "Planeación",
    icon: <FolderKanban size={16} />,
    children: [
      { title: "Gestión de proyectos", href: "/docs/projects" },
    ],
  },
  {
    title: "Estrategia",
    group: "Planeación",
    icon: <Target size={16} />,
    children: [
      { title: "Para qué sirve", href: "/docs/estrategia" },
      { title: "Funnel de Marketing", href: "/docs/estrategia#funnel" },
      { title: "Audiencia y buyer persona", href: "/docs/estrategia#audience" },
      { title: "Palabras Claves", href: "/docs/estrategia#keywords" },
    ],
  },
  {
    title: "Automatizaciones",
    group: "Planeación",
    icon: <Zap size={16} />,
    children: [
      { title: "Automatizaciones", href: "/docs/workflows" },
      { title: "Disparadores", href: "/docs/workflows#triggers" },
      { title: "Acciones disponibles", href: "/docs/workflows#actions" },
      { title: "Historial de ejecución", href: "/docs/workflows#history" },
    ],
  },
  {
    title: "Configuración",
    group: "Configuración",
    icon: <Settings size={16} />,
    children: [
      { title: "Organización", href: "/docs/settings" },
      { title: "Usuarios y permisos", href: "/docs/settings#users" },
      { title: "WhatsApp (líneas)", href: "/docs/settings#whatsapp" },
      { title: "Conversaciones (pipelines)", href: "/docs/settings#conversations" },
      { title: "Integraciones", href: "/docs/settings#integrations" },
      { title: "Envío masivo (remitente)", href: "/docs/settings#mass-email" },
      { title: "Dominios de correo", href: "/docs/settings#email-domains" },
      { title: "Campos personalizados", href: "/docs/settings#fields" },
      { title: "Lead Scoring config", href: "/docs/settings#lead-scoring" },
      { title: "Seguridad y 2FA", href: "/docs/settings#security" },
      { title: "Notificaciones", href: "/docs/settings#notifications" },
      { title: "Plantillas PDF", href: "/docs/settings#plantillas-pdf" },
      { title: "Historial de importaciones", href: "/docs/settings#import-history" },
      { title: "Conectores MCP", href: "/docs/settings#mcp" },
      { title: "Tokens de API", href: "/docs/settings#api-keys" },
      { title: "Plan, precios y usuarios", href: "/docs/settings#plan" },
    ],
  },
  {
    title: "Actividad del equipo",
    group: "Configuración",
    icon: <Activity size={16} />,
    children: [
      { title: "Revisa qué hacen tus empleados", href: "/docs/team-activity" },
      { title: "Qué se registra", href: "/docs/team-activity#what-counts" },
      { title: "Resumen, Rendimiento y Log", href: "/docs/team-activity#tabs" },
      { title: "Informe automático", href: "/docs/team-activity#report" },
    ],
  },
  {
    title: "Integraciones",
    group: "Configuración",
    icon: <Puzzle size={16} />,
    children: [
      { title: "WhatsApp Business", href: "/docs/integrations" },
      { title: "N8N, Make, Zapier", href: "/docs/integrations#n8n" },
      { title: "Webhooks y datos entrantes", href: "/docs/integrations#webhooks" },
      { title: "Redes sociales", href: "/docs/integrations#social" },
    ],
  },
  {
    title: "API REST",
    group: "Desarrolladores",
    icon: <Code2 size={16} />,
    badge: "REST",
    children: [
      { title: "Autenticación y tokens", href: "/docs/api#auth" },
      { title: "Permisos", href: "/docs/api#permissions" },
      { title: "Referencia de endpoints", href: "/docs/api#reference" },
      { title: "Webhooks salientes", href: "/docs/api#webhooks" },
      { title: "Errores y límites", href: "/docs/api#errors" },
      { title: "Ciudades (catálogo DANE)", href: "/docs/ciudades" },
      { title: "Envíos por API", href: "/docs/envios" },
    ],
  },
  {
    title: "MCP (IA)",
    group: "Desarrolladores",
    icon: <Star size={16} />,
    badge: "MCP",
    children: [
      { title: "Qué es MCP", href: "/docs/mcp" },
      { title: "Conectar Claude, Cursor…", href: "/docs/mcp#connect" },
      { title: "Permisos y seguridad", href: "/docs/mcp#security" },
      { title: "Herramientas disponibles", href: "/docs/mcp#tools" },
    ],
  },
  {
    title: "Soporte",
    group: "Soporte",
    icon: <LifeBuoy size={16} />,
    children: [
      { title: "Contactar a soporte", href: "/docs/soporte" },
      { title: "Antes de escribirnos", href: "/docs/soporte#before" },
    ],
  },

];

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Auto-open section that matches current path
    const newOpen: Record<string, boolean> = {};
    navigation.forEach((item) => {
      if (item.children?.some((child) => child.href && pathname.startsWith(child.href))) {
        newOpen[item.title] = true;
      }
    });
    setOpenSections(newOpen);
  }, [pathname]);

  const toggle = (title: string) => {
    setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const isActive = (href: string) => pathname === href || (href !== "/docs" && pathname.startsWith(href));

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        style={{ backgroundColor: "var(--sidebar-bg)" }}
        className={`
          fixed top-0 left-0 z-50 h-screen w-72 flex flex-col
          transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:h-full
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 flex-shrink-0">
          <Link href="/docs" className="flex items-center gap-3" aria-label="FusionCRM Documentación">
            {/* Logo blanco de la app: el fondo del sidebar es oscuro en ambos temas. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-fusion-white.png"
              alt="FusionCRM"
              width={640}
              height={135}
              className="h-7 w-auto"
            />
            <span className="text-white/75 text-xs border-l border-white/20 pl-3 leading-tight">
              Documentación
            </span>
          </Link>
          <button
            onClick={onClose}
            className="lg:hidden text-white/50 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {navigation.map((section, i) => {
            const showGroup = section.group && section.group !== navigation[i - 1]?.group;
            const isOpen = openSections[section.title] ?? false;
            const hasActive = section.children?.some(
              (child) => child.href && isActive(child.href)
            );

            return (
              <div key={section.title} className="mb-1">
                {showGroup && (
                  <p className={`px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white/45 ${i === 0 ? "pt-0" : "pt-5"}`}>
                    {section.group}
                  </p>
                )}
                <button
                  onClick={() => toggle(section.title)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    hasActive
                      ? "text-white"
                      : "text-white/75 hover:text-white"
                  }`}
                  style={hasActive ? { backgroundColor: "var(--sidebar-hover)" } : {}}
                >
                  <span className="flex items-center gap-2">
                    <span className={hasActive ? "text-[#d1345b]" : "text-white/60"}>
                      {section.icon}
                    </span>
                    {section.title}
                    {section.badge && (
                      <span
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                        style={{ background: "#d1345b", color: "white" }}
                      >
                        {section.badge}
                      </span>
                    )}
                  </span>
                  <span className="text-white/30">
                    {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                  </span>
                </button>

                {isOpen && section.children && (
                  <div className="mt-0.5 ml-5 border-l border-white/10 pl-3 space-y-0.5">
                    {section.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href!}
                        onClick={onClose}
                        className={`block py-1.5 px-2 text-sm rounded-md transition-colors ${
                          child.href && isActive(child.href)
                            ? "text-white font-medium"
                            : "text-white/80 hover:text-white"
                        }`}
                        style={
                          child.href && isActive(child.href)
                            ? { backgroundColor: "var(--sidebar-active)" }
                            : {}
                        }
                      >
                        {child.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-white/10 flex-shrink-0">
          <p className="text-white/30 text-xs">v1.0 · docs.fusioncol.com</p>
        </div>
      </aside>
    </>
  );
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="lg:hidden p-2 rounded-md transition-colors"
      style={{ color: "var(--foreground)" }}
    >
      <Menu size={20} />
    </button>
  );
}
