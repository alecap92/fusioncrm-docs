import type { Metadata } from "next";
import Callout from "@/components/Callout";
import Breadcrumbs from "@/components/Breadcrumbs";
import TableOfContents from "@/components/TableOfContents";
import DocNav from "@/components/DocNav";

export const metadata: Metadata = {
  title: "Correo en el CRM: Gmail, Outlook, IMAP y plantillas",
  description:
    "Conecta Gmail, Outlook o tu correo IMAP al CRM, asigna correos al equipo, redacta con plantillas y fragmentos, programa envíos y ve la ficha de cada cliente.",
  keywords: ["correo en el CRM", "Gmail", "Outlook", "Microsoft 365", "IMAP", "plantillas de correo", "correos programados"],
  alternates: { canonical: "/docs/email" },
  openGraph: {
    title: "Correo en el CRM: Gmail, Outlook, IMAP y plantillas",
    description:
      "Conecta Gmail, Outlook o tu correo IMAP al CRM, asigna correos al equipo, redacta con plantillas y fragmentos, programa envíos y ve la ficha de cada cliente.",
    url: "/docs/email",
    siteName: "FusionCRM Docs",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "FusionCRM Docs: el CRM para negocios que venden por WhatsApp" }],
    type: "website",
  },
};

const toc = [
  { id: "overview", label: "Bandeja de entrada" },
  { id: "connect", label: "Conectar cuenta de correo" },
  { id: "mailbox-access", label: "Quién ve cada buzón" },
  { id: "assign", label: "Asignar correos al equipo" },
  { id: "compose", label: "Redactar correo" },
  { id: "scheduled", label: "Correos programados" },
  { id: "snippets", label: "Fragmentos" },
  { id: "templates", label: "Plantillas de correo" },
];

export default function EmailPage() {
  return (
    <div className="flex gap-8 max-w-6xl mx-auto px-6 py-10">
      <article className="flex-1 min-w-0">
        <Breadcrumbs />
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>Correo / Email</h1>
        <p className="text-lg mb-8" style={{ color: "var(--muted-foreground)" }}>
          FusionCRM trae tu correo al CRM: lees los buzones de la empresa, respondes, asignas cada
          correo a un asesor y ves la ficha del cliente al lado, sin salir de la plataforma. Lo
          encuentras en <strong style={{ color: "var(--foreground)" }}>Comunicación → Correo</strong>.
        </p>

        <section id="overview" className="mb-10">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Bandeja de entrada</h2>
          <p className="mb-4" style={{ color: "var(--muted-foreground)" }}>
            A la izquierda ves las carpetas de tu buzón, las mismas que tienes en tu proveedor de
            correo (Recibidos, Enviados, Spam, etc.), cada una con su contador de no leídos. En la
            lista puedes filtrar para ver solo los no leídos, marcar varios como leídos o no leídos,
            eliminarlos en lote o marcar todos como leídos.
          </p>
          <p className="mb-4" style={{ color: "var(--muted-foreground)" }}>
            Al abrir un correo, el CRM busca al remitente entre tus contactos y te muestra su ficha y
            su actividad reciente al lado, con un acceso para abrir el contacto.
          </p>
          <h3 className="text-lg font-semibold mb-3" style={{ color: "var(--foreground)" }}>Atajos de teclado</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {[
              { key: "j / k", desc: "Siguiente / anterior" },
              { key: "c", desc: "Redactar" },
              { key: "r", desc: "Responder" },
              { key: "f", desc: "Reenviar" },
              { key: "#", desc: "Eliminar" },
              { key: "Shift + U", desc: "Marcar no leído" },
              { key: "/", desc: "Buscar" },
              { key: "?", desc: "Ver todos los atajos" },
            ].map((s) => (
              <div key={s.key} className="p-2 rounded border text-sm text-center" style={{ backgroundColor: "var(--muted)", borderColor: "var(--border)" }}>
                <p className="font-mono font-medium" style={{ color: "var(--foreground)" }}>{s.key}</p>
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <Callout type="note">
            El rol contador no tiene acceso al módulo de correo.
          </Callout>
        </section>

        <section id="connect" className="mb-10">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Conectar cuenta de correo</h2>
          <p className="mb-4" style={{ color: "var(--muted-foreground)" }}>
            Todo se configura en{" "}
            <strong style={{ color: "var(--foreground)" }}>Configuración → Correo → Cuentas de correo</strong>,
            que tiene dos pestañas:
          </p>
          <div className="space-y-3 mb-6">
            {[
              { tab: "Cuentas de correo", desc: "Arriba, la tarjeta Desde dónde envías: tu cuenta personal para ENVIAR (por ahí salen los correos que redactas, las cotizaciones y las respuestas; cada usuario elige la suya). Debajo, los buzones conectados que el CRM lee y muestra en Comunicación → Correo. Cada buzón lo ve solo su dueño, salvo que el propietario lo comparta (ver Quién ve cada buzón)." },
              { tab: "Firmas", desc: "Tus firmas reutilizables. Puedes tener varias (comercial, soporte, personal) y marcar una como predeterminada." },
            ].map((t) => (
              <div key={t.tab} className="flex gap-3 p-3 rounded-lg border" style={{ borderColor: "var(--border)" }}>
                <span style={{ color: "#3b82f6" }}>✦</span>
                <div>
                  <span className="font-medium text-sm" style={{ color: "var(--foreground)" }}>{t.tab}:</span>
                  <span className="text-sm ml-1" style={{ color: "var(--muted-foreground)" }}>{t.desc}</span>
                </div>
              </div>
            ))}
          </div>
          <h3 className="text-lg font-semibold mb-3" style={{ color: "var(--foreground)" }}>Agregar un buzón</h3>
          <ol className="space-y-2 pl-4 mb-4" style={{ color: "var(--muted-foreground)" }}>
            <li>1. En la pestaña <strong style={{ color: "var(--foreground)" }}>Cuentas de correo</strong>, pulsa <strong style={{ color: "var(--foreground)" }}>Conectar cuenta</strong> (lo hace el propietario).</li>
            <li>2. Elige tu proveedor: Gmail, Outlook, Yahoo, iCloud, Zoho, Hostinger u Otro. Al escribir el correo, el CRM intenta encontrar solo el servidor.</li>
            <li>3. Con <strong style={{ color: "var(--foreground)" }}>Gmail o Outlook</strong>, elige cuánto historial traer y pulsa <strong style={{ color: "var(--foreground)" }}>Conectar con Google</strong> o <strong style={{ color: "var(--foreground)" }}>Conectar con Microsoft</strong>: se abre la página del proveedor, inicias sesión y autorizas al CRM a leer y enviar correo. El CRM nunca ve tu contraseña.</li>
            <li>4. Con los demás proveedores, escribe tu correo completo y la contraseña (en Yahoo e iCloud es una contraseña de aplicación; el asistente te da el enlace para crearla), prueba la conexión y guarda.</li>
          </ol>
          <Callout type="tip">
            <strong>Outlook, Hotmail y Microsoft 365</strong> se conectan solo con <strong>Conectar con Microsoft</strong>:
            Microsoft ya no acepta usuario y contraseña por IMAP. Sirve para cuentas personales (outlook.com,
            hotmail.com, live.com) y para correos de empresa con dominio propio en Microsoft 365. Si tu empresa
            no deja autorizar apps externas, el administrador de Microsoft 365 tiene que aprobar el permiso la
            primera vez.
          </Callout>
          <Callout type="note">
            <strong>Gmail y Google Workspace</strong> también se conectan con <strong>Conectar con Google</strong>, sin
            contraseña de aplicación. Si prefieres la contraseña, en el mismo paso está{" "}
            <em>Prefiero usar una contraseña de aplicación</em>: activa la verificación en dos pasos en tu cuenta
            de Google, crea la contraseña de aplicación (16 letras) y pégala. En Google Workspace, el
            administrador debe tener IMAP habilitado.
          </Callout>
          <p className="mb-4" style={{ color: "var(--muted-foreground)" }}>
            <strong style={{ color: "var(--foreground)" }}>Historial:</strong> al conectar eliges traer solo los correos
            nuevos, el último mes (por defecto), los últimos 3 meses o el último año. Lo anterior se queda en tu
            correo y lo puedes traer después con <strong style={{ color: "var(--foreground)" }}>Traer más historial</strong>{" "}
            en la tarjeta de la cuenta. Los correos importados no generan notificaciones.
          </p>
          <p className="mb-4" style={{ color: "var(--muted-foreground)" }}>
            <strong style={{ color: "var(--foreground)" }}>Enviar desde esa cuenta:</strong> en la tarjeta{" "}
            <strong style={{ color: "var(--foreground)" }}>Desde dónde envías</strong> (misma pestaña) elige la cuenta
            de Google o Microsoft que conectaste, y tus correos del CRM salen por ella con ese remitente. Cada usuario
            elige la suya.
          </p>
          <Callout type="warning">
            Si la bandeja de una cuenta de Microsoft 365 lee bien pero el envío falla, casi siempre es que la empresa
            tiene apagado el <strong>SMTP autenticado</strong>. El administrador lo activa en el Centro de
            administración de Microsoft 365 → Usuarios → el buzón → Correo → Administrar aplicaciones de correo. Si
            una cuenta pide <em>volver a conectar</em> (por ejemplo, porque cambiaste la contraseña en Microsoft o
            quitaste el permiso), pulsa de nuevo Conectar con Microsoft con el mismo correo: conserva sus correos.
          </Callout>
        </section>

        <section id="mailbox-access" className="mb-10">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Quién ve cada buzón</h2>
          <p className="mb-4" style={{ color: "var(--muted-foreground)" }}>
            Desde el 15 de diciembre de 2026 cada buzón es de su dueño: un vendedor ve su correo, no el de gerencia.
            En <strong style={{ color: "var(--foreground)" }}>Configuración → Correo → Cuentas de correo</strong> cada
            cuenta dice <em>Solo lo ve…</em> o <em>Lo ve todo el equipo</em>.
          </p>
          <ul className="space-y-2 pl-4 mb-4" style={{ color: "var(--muted-foreground)" }}>
            <li>• El <strong style={{ color: "var(--foreground)" }}>propietario</strong> ve siempre todos los buzones y, con <strong style={{ color: "var(--foreground)" }}>Cambiar quién lo ve</strong>, elige si un buzón lo ven ciertas personas (por ejemplo un jefe que revisa el de su equipo) o todo el equipo.</li>
            <li>• Un buzón nuevo nace visible solo para el usuario que tiene ese correo; si el correo no es de ningún usuario, solo para los propietarios hasta que lo compartan.</li>
            <li>• Los buzones de equipo (ventas@, comercial@…) que ya estaban conectados siguen siendo de todo el equipo, con su reparto automático.</li>
            <li>• Si te asignan un correo de un buzón que no ves, igual lo puedes abrir, responder y reasignar: aparece arriba de tu bandeja.</li>
          </ul>
        </section>

        <section id="assign" className="mb-10">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Asignar correos al equipo</h2>
          <p className="mb-4" style={{ color: "var(--muted-foreground)" }}>
            Cada correo se puede asignar a un asesor desde el correo abierto, y en la bandeja tienes un
            filtro por asesor para que cada uno vea lo suyo. En la pestaña{" "}
            <strong style={{ color: "var(--foreground)" }}>Cuentas de correo</strong> de la configuración
            decides qué pasa con los correos nuevos:{" "}
            <strong style={{ color: "var(--foreground)" }}>No asignar</strong>,{" "}
            <strong style={{ color: "var(--foreground)" }}>A un asesor</strong> (todos a la misma persona) o{" "}
            <strong style={{ color: "var(--foreground)" }}>Rotar entre asesores</strong> (por turnos entre los que elijas).
          </p>
        </section>

        <section id="compose" className="mb-10">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Redactar correo</h2>
          <p className="mb-4" style={{ color: "var(--muted-foreground)" }}>
            El redactor incluye:
          </p>
          <div className="space-y-3 mb-4">
            {[
              { feature: "Editor con formato", desc: "Negrita, cursiva, listas, tablas, colores y tamaño de letra. También puedes ver y editar el HTML del cuerpo." },
              { feature: "Adjuntos", desc: "Agrega archivos desde tu computador con el ícono del clip." },
              { feature: "Firma", desc: "Tu firma predeterminada entra sola; con el botón «Insertar firma» la cambias por otra de las que tengas en Configuración → Correo → Cuentas de correo → Firmas." },
              { feature: "CC / BCC", desc: "Agrega destinatarios en copia (CC) o copia oculta (BCC)." },
              { feature: "Responder / Reenviar", desc: "Desde el correo abierto, con los botones o con las teclas r y f." },
              { feature: "Fragmentos", desc: "Inserta textos guardados con el botón de la burbuja de mensaje (ver abajo)." },
            ].map((f) => (
              <div key={f.feature} className="flex gap-3 p-3 rounded-lg border" style={{ borderColor: "var(--border)" }}>
                <span style={{ color: "#3b82f6" }}>✦</span>
                <div>
                  <span className="font-medium text-sm" style={{ color: "var(--foreground)" }}>{f.feature}:</span>
                  <span className="text-sm ml-1" style={{ color: "var(--muted-foreground)" }}>{f.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="scheduled" className="mb-10">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Correos programados</h2>
          <p className="mb-4" style={{ color: "var(--muted-foreground)" }}>
            Puedes dejar un correo listo para que salga en una fecha y hora específica:
          </p>
          <ol className="space-y-2 pl-4 mb-4" style={{ color: "var(--muted-foreground)" }}>
            <li>1. Redacta el correo normalmente.</li>
            <li>2. Toca el ícono del reloj que está junto a <strong style={{ color: "var(--foreground)" }}>Enviar</strong>.</li>
            <li>3. Elige la fecha y la hora; el botón cambia a <strong style={{ color: "var(--foreground)" }}>Programar</strong>.</li>
            <li>4. Pulsa <strong style={{ color: "var(--foreground)" }}>Programar</strong>. Te sale un aviso confirmando cuándo se enviará.</li>
          </ol>
          <Callout type="note">
            Hoy no hay una carpeta ni una lista donde ver los correos programados: una vez programado,
            sale solo a la hora indicada. El rol contador no ve esta opción.
          </Callout>
          <Callout type="tip">
            Usa el envío programado para que tus propuestas y cotizaciones lleguen a primera hora de
            la mañana.
          </Callout>
        </section>

        <section id="snippets" className="mb-10">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Fragmentos</h2>
          <p className="mb-4" style={{ color: "var(--muted-foreground)" }}>
            Los fragmentos son textos guardados que insertas en segundos: saludos, datos de pago,
            condiciones de envío. Sirven tanto para el correo como para el chat de WhatsApp.
          </p>
          <h3 className="text-lg font-semibold mb-3" style={{ color: "var(--foreground)" }}>Crear un fragmento</h3>
          <ol className="space-y-2 pl-4 mb-4" style={{ color: "var(--muted-foreground)" }}>
            <li>1. Ve a <strong style={{ color: "var(--foreground)" }}>Comunicación → Fragmentos</strong></li>
            <li>2. Haz clic en <strong style={{ color: "var(--foreground)" }}>Nuevo Fragmento</strong></li>
            <li>3. Escribe un <strong style={{ color: "var(--foreground)" }}>Título</strong> y elige el <strong style={{ color: "var(--foreground)" }}>Tipo de formato</strong>: «Texto / WhatsApp» o «Correo (con formato)»</li>
            <li>4. Escribe el <strong style={{ color: "var(--foreground)" }}>Contenido</strong> (y un <strong style={{ color: "var(--foreground)" }}>Asunto</strong> si es para correo). Puedes agregar una imagen.</li>
            <li>5. Si quieres, ponle un <strong style={{ color: "var(--foreground)" }}>Atajo</strong> de una palabra y guarda</li>
          </ol>
          <h3 className="text-lg font-semibold mb-3" style={{ color: "var(--foreground)" }}>Usar un fragmento en un correo</h3>
          <p className="mb-3" style={{ color: "var(--muted-foreground)" }}>
            En el redactor, toca el botón de la burbuja de mensaje que está en la barra de abajo y
            elige el fragmento. Si el fragmento tiene asunto y todavía no escribiste uno, el asunto se
            rellena solo.
          </p>
          <Callout type="note">
            El atajo (<code style={{ color: "#d1345b" }}>#atajo</code> + Tab) funciona en el chat de
            WhatsApp; en el correo los fragmentos se insertan con el botón.
          </Callout>
        </section>

        <section id="templates" className="mb-10">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Plantillas de correo</h2>
          <p className="mb-4" style={{ color: "var(--muted-foreground)" }}>
            Las plantillas de correo (con el editor de arrastrar y soltar) se usan en{" "}
            <strong style={{ color: "var(--foreground)" }}>Email Marketing</strong>, para campañas a
            muchos contactos. En el redactor del correo uno a uno no hay selector de plantillas.
          </p>
          <Callout type="tip">
            Para correos que repites seguido (bienvenida, seguimiento después de una reunión, envío de
            propuesta), crea un fragmento de tipo «Correo (con formato)» con su asunto: lo insertas
            con un clic y el asunto se llena solo.
          </Callout>
          <Callout type="note">
            La respuesta automática fuera de horario existe solo para WhatsApp, en Configuración →
            Conversaciones. El correo no tiene respuesta automática.
          </Callout>
        </section>

        <DocNav
          prev={{ href: "/docs/whatsapp-templates", title: "Templates WhatsApp" }}
          next={{ href: "/docs/correo-dominio", title: "Autentica tu dominio de correo" }}
        />
      </article>

      <aside className="hidden xl:block w-56 flex-shrink-0">
        <TableOfContents items={toc} />
      </aside>
    </div>
  );
}
