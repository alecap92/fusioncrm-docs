import type { Metadata } from "next";
import type { ReactNode } from "react";
import Callout from "@/components/Callout";
import Breadcrumbs from "@/components/Breadcrumbs";
import TableOfContents from "@/components/TableOfContents";
import DocNav from "@/components/DocNav";

// Guía para el cliente (15-dic-2026): autenticar el dominio de correo desde
// Ajustes → Correo → Remitente y dominio (api #476, fcrm #315). Caso real que la
// originó: una empresa con Microsoft 365 y Cloudflare cuyos masivos caían en spam
// porque salían firmados por la plataforma y su dominio no tenía DMARC.

const title = "Autentica el dominio de tu correo: registros DNS, Cloudflare, DMARC y DKIM";
const description =
  "Paso a paso para que tus campañas, cotizaciones y automatizaciones salgan firmadas por el dominio de tu empresa y lleguen a la bandeja principal: remitente, registros DNS, Cloudflare con la nube gris, DMARC, DKIM de Microsoft 365 o Google y correo de prueba.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["autenticar dominio", "DKIM", "SPF", "DMARC", "registros DNS", "Cloudflare", "correo en spam", "Microsoft 365 DKIM", "Google Workspace DKIM", "remitente", "email marketing", "entregabilidad"],
  alternates: { canonical: "/docs/correo-dominio" },
  openGraph: {
    title,
    description,
    url: "/docs/correo-dominio",
    siteName: "FusionCRM Docs",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "FusionCRM Docs: el CRM para negocios que venden por WhatsApp" }],
    type: "website",
  },
};

const toc = [
  { id: "por-que", label: "Por qué hacerlo" },
  { id: "antes", label: "Antes de empezar" },
  { id: "remitente", label: "1. Quién envía" },
  { id: "dominio", label: "2. Registra tu dominio" },
  { id: "registros", label: "3. Crea los registros DNS" },
  { id: "cloudflare", label: "Cloudflare: nube gris", depth: 3 },
  { id: "otros-paneles", label: "GoDaddy, Hostinger, cPanel", depth: 3 },
  { id: "tecnico", label: "Si lo maneja otra persona", depth: 3 },
  { id: "verificar", label: "4. Verifica" },
  { id: "estados", label: "Qué dice cada estado", depth: 3 },
  { id: "dmarc", label: "5. DMARC" },
  { id: "dkim-correo-diario", label: "6. DKIM de Microsoft 365 o Google" },
  { id: "prueba", label: "7. Envíate una prueba" },
  { id: "sin-dns", label: "Si no puedes tocar el DNS" },
  { id: "faq", label: "Preguntas frecuentes" },
];

const fg = { color: "var(--foreground)" };
const muted = { color: "var(--muted-foreground)" };
const link = { color: "#d1345b" };

function B({ children }: { children: ReactNode }) {
  return <strong style={fg}>{children}</strong>;
}

function H2({ children }: { children: ReactNode }) {
  return <h2 className="text-2xl font-bold mb-4" style={fg}>{children}</h2>;
}

function H3({ id, children }: { id?: string; children: ReactNode }) {
  return <h3 id={id} className="text-lg font-semibold mb-3 mt-6" style={fg}>{children}</h3>;
}

function P({ children }: { children: ReactNode }) {
  return <p className="mb-4" style={muted}>{children}</p>;
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={link}>
      {children}
    </a>
  );
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2 pl-4 mb-4" style={muted}>
      {items.map((item, i) => (
        <li key={i}>• {item}</li>
      ))}
    </ul>
  );
}

function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="space-y-2 pl-4 mb-4" style={muted}>
      {items.map((item, i) => (
        <li key={i}>{i + 1}. {item}</li>
      ))}
    </ol>
  );
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="rounded-lg overflow-x-auto border mb-4" style={{ borderColor: "var(--border)" }}>
      <table className="w-full text-sm">
        <thead style={{ backgroundColor: "var(--muted)" }}>
          <tr>
            {head.map((h) => (
              <th key={h} className="text-left p-3 border-b font-semibold" style={{ borderColor: "var(--border)", ...fg }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="p-3 border-b align-top"
                  style={{ borderColor: "var(--border)", color: j === 0 ? "var(--foreground)" : "var(--muted-foreground)" }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Faq({ q, children }: { q: string; children: ReactNode }) {
  return (
    <div className="mb-5">
      <p className="font-semibold mb-1" style={fg}>{q}</p>
      <p style={muted}>{children}</p>
    </div>
  );
}

function C({ children }: { children: ReactNode }) {
  return <code style={{ color: "#d1345b" }}>{children}</code>;
}

export default function CorreoDominioPage() {
  return (
    <div className="flex gap-8 max-w-6xl mx-auto px-6 py-10">
      <article className="flex-1 min-w-0">
        <Breadcrumbs />
        <h1 className="text-3xl font-bold mb-2" style={fg}>Autentica el dominio de tu correo</h1>
        <p className="text-lg mb-8" style={muted}>
          Para que tus campañas, cotizaciones y automatizaciones lleguen a la bandeja principal y no a spam, el
          dominio de tu empresa tiene que decirle a Gmail y Outlook que confía en FusionCRM. Se hace una sola vez, en{" "}
          <B>Ajustes → Correo → Remitente y dominio</B>, y toma unos 15 minutos si tienes acceso a tu DNS.
        </p>

        <section id="por-que" className="mb-10">
          <H2>Por qué hacerlo</H2>
          <P>
            Cada correo viaja con una firma (DKIM) que dice qué dominio lo respalda. Si tu correo dice venir de{" "}
            <C>ventas@tuempresa.com</C> pero la firma es de la plataforma de envío, Gmail y Outlook lo ven como un
            posible suplantador: lo mandan a Promociones, a spam o, si tu dominio tiene una política estricta, lo
            rechazan. Outlook es especialmente duro cuando el correo llega a buzones de tu propio dominio.
          </P>
          <P>
            Al autenticar tu dominio, los correos salen <B>firmados por tuempresa.com</B> y pasan las tres revisiones
            que hacen los proveedores: SPF, DKIM y DMARC. El envío ya viene incluido en tu plan; no necesitas
            contratar ningún servicio de email marketing aparte.
          </P>
          <Callout type="note">
            Esto aplica a lo que FusionCRM envía <B>por ti</B>: campañas de{" "}
            <a href="/docs/mass-campaigns" style={link}>email masivo</a>, cotizaciones y facturas enviadas desde el
            CRM sin cuenta SMTP propia, y los correos de tus automatizaciones. Los correos que mandas uno a uno desde
            tu buzón conectado salen por tu propio Outlook o Gmail (ver{" "}
            <a href="/docs/enviar-correos" style={link}>Cómo mandar correos</a>).
          </Callout>
        </section>

        <section id="antes" className="mb-10">
          <H2>Antes de empezar</H2>
          <Bullets
            items={[
              <>Debes ser <B>propietario</B> de la cuenta de FusionCRM: solo el propietario registra o desconecta el dominio. Los demás ven el estado.</>,
              <>Necesitas un correo con <B>dominio propio</B> (ventas@tuempresa.com). Con Gmail, Hotmail o Yahoo no se puede autenticar nada: tus campañas salen con el remitente de la plataforma y las respuestas llegan a tu correo.</>,
              <>Necesitas entrar al panel donde se administra el DNS de tu dominio (Cloudflare, GoDaddy, Hostinger, cPanel…). Si no sabes cuál es, FusionCRM lo detecta y te lo dice. Si lo maneja otra persona, le puedes <a href="#tecnico" style={link}>mandar las instrucciones</a>.</>,
            ]}
          />
        </section>

        <section id="remitente" className="mb-10">
          <H2>1. Quién envía</H2>
          <P>En <B>Ajustes → Correo → Remitente y dominio</B>, paso 1:</P>
          <Steps
            items={[
              <><B>Nombre del remitente</B>: lo primero que ve quien recibe el correo. Escribe el nombre de tu empresa como quieres que aparezca (ej. «Cámara de Comercio Ejemplo»). Si lo dejas vacío se usa el nombre de tu organización.</>,
              <><B>Correo del remitente</B>: un correo de tu dominio donde quieres recibir las respuestas (ej. <C>comercial@tuempresa.com</C>).</>,
              <>Mira la línea «Así se verá» y pulsa <B>Guardar</B>.</>,
            ]}
          />
          <P>
            Arriba de los pasos hay un aviso que dice cómo salen <B>hoy</B> tus correos: en verde solo cuando salen
            firmados por tu propio dominio; en ámbar o rojo te dice qué falta (dominio sin autenticar, solo el buzón
            verificado, DMARC faltante o estricto…). Ese mismo aviso aparece al crear una campaña en{" "}
            <B>Email Marketing → Nueva campaña</B>.
          </P>
        </section>

        <section id="dominio" className="mb-10">
          <H2>2. Registra tu dominio</H2>
          <P>
            En el paso 2, <B>Autentica tu dominio</B>, aparece el dominio de tu correo ya escrito (lo que va después
            de la @). Pulsa <B>Autenticar tuempresa.com</B>. FusionCRM genera los registros DNS que tienes que crear
            y detecta en qué proveedor está tu DNS.
          </P>
        </section>

        <section id="registros" className="mb-10">
          <H2>3. Crea los registros DNS</H2>
          <P>
            Abre <B>Registros DNS a crear</B>. Cada fila tiene un botón para copiar el host y el valor. Créalos en tu
            panel de DNS tal cual:
          </P>
          <Table
            head={["Registro", "Tipo", "Para qué", "¿Obligatorio?"]}
            rows={[
              ["3 registros de firma", "CNAME", "Son la firma DKIM de tu dominio. Con ellos el dominio queda verificado.", "Sí"],
              [<>mail.tuempresa.com</>, "MX", "Dirección de rebotes propia (MAIL FROM). Hace que SPF quede alineado con tu dominio.", "Recomendado"],
              [<>mail.tuempresa.com</>, "TXT", "El SPF de esa dirección de rebotes.", "Recomendado"],
              [<>_dmarc.tuempresa.com</>, "TXT", <>Tu política DMARC. Solo aparece si tu dominio no tiene una (ver <a href="#dmarc" style={link}>DMARC</a>).</>, "Recomendado"],
            ]}
          />
          <Callout type="warning" title="Usa el host corto">
            Casi todos los paneles completan el dominio solos. En «Nombre» o «Host» pega solo la parte corta (por
            ejemplo <C>abc123._domainkey</C> o <C>mail</C>), no el nombre completo: si pegas{" "}
            <C>abc123._domainkey.tuempresa.com</C> queda <C>abc123._domainkey.tuempresa.com.tuempresa.com</C> y no
            funciona. FusionCRM lo detecta y te avisa «Quedó con el dominio repetido». Si tu panel sí pide el nombre
            completo, está debajo, en gris.
          </Callout>

          <H3 id="cloudflare">Cloudflare: la nube tiene que estar gris</H3>
          <Steps
            items={[
              <>En Cloudflare entra a tu dominio → <B>DNS → Records → Add record</B>.</>,
              <>Elige el tipo (CNAME, MX o TXT), pega el host corto en <B>Name</B> y el valor en <B>Target</B> o <B>Content</B>. En el MX usa la prioridad que muestra la tabla.</>,
              <>En los CNAME, haz clic en la nube naranja para que quede <B>gris («DNS only» / «Solo DNS»)</B>. Con la nube naranja Cloudflare responde con su propia dirección y la firma no se puede leer: FusionCRM marca esa fila como «Nube naranja: ponlo en Solo DNS».</>,
              <>Guarda. En Cloudflare los cambios se ven en uno o dos minutos.</>,
            ]}
          />
          <Callout type="tip">
            Ya que estás en Cloudflare: los registros que usa tu correo diario (por ejemplo <C>autodiscover</C> de
            Microsoft 365) también deben ir en gris. Un registro de correo con la nube naranja suele causar fallas
            difíciles de rastrear.
          </Callout>

          <H3 id="otros-paneles">GoDaddy, Hostinger, cPanel y otros</H3>
          <Bullets
            items={[
              <><B>GoDaddy</B>: Mis productos → tu dominio → DNS → Agregar registro nuevo. En «Nombre» va el host corto.</>,
              <><B>Hostinger</B>: Dominios → tu dominio → DNS / Nameservers → Gestionar registros DNS. Host corto en «Nombre».</>,
              <><B>cPanel</B>: Zone Editor → Administrar → Agregar registro. Host corto; si el panel muestra el dominio completo al guardar, está bien.</>,
              <>Si tu DNS está en otro lado, la regla es la misma: tipo, host corto y valor exactos, sin comillas extra ni espacios.</>,
            ]}
          />

          <H3 id="tecnico">Si el DNS lo maneja otra persona</H3>
          <P>
            Debajo de la tabla, pulsa <B>¿Lo maneja otra persona? Envíale estas instrucciones</B>, escribe el correo
            de tu proveedor o de tu área de sistemas y, si quieres, un mensaje. Le llega la tabla con los registros y
            cómo crearlos. No necesita entrar a FusionCRM.
          </P>
        </section>

        <section id="verificar" className="mb-10">
          <H2>4. Verifica</H2>
          <P>
            Pulsa <B>Verificar ahora</B>. FusionCRM revisa cada registro en vivo y te dice, fila por fila, si está
            bien o qué tiene mal. No tienes que quedarte esperando: revisamos solos cada pocos minutos y te avisamos
            con una notificación y un correo cuando el dominio quede listo (los primeros 7 días). Una vez verificado lo
            seguimos revisando a diario y, si deja de estar verificado (por ejemplo porque se borró un registro), te
            avisamos.
          </P>
          <H3 id="estados">Qué dice cada estado</H3>
          <Table
            head={["Estado de la fila", "Qué significa y qué hacer"]}
            rows={[
              ["Encontrado", "El registro está como debe."],
              ["No aparece todavía", "Todavía no existe o no ha propagado. Revisa el host; en la mayoría de paneles tarda minutos, en algunos hasta unas horas."],
              ["Tiene otro valor", "El registro existe pero con un valor distinto. Te mostramos lo que encontramos: corrígelo con el botón de copiar."],
              ["Nube naranja: ponlo en «Solo DNS»", "Cloudflare está haciendo de proxy. Haz clic en la nube para dejarla gris."],
              ["Quedó con el dominio repetido", "Pegaste el nombre completo. Borra el registro y créalo con el host corto."],
              ["No se pudo revisar", "Falló la consulta DNS en ese momento. Vuelve a pulsar Verificar ahora."],
            ]}
          />
          <P>
            Cuando los 3 CNAME están bien, el dominio pasa a <B>Verificado</B> y tus correos ya salen firmados por él.
            Si además falta el MX y el TXT de <C>mail</C> o el DMARC, verás una etiqueta gris recordándolo: el dominio
            funciona, pero vale la pena completarlo.
          </P>
        </section>

        <section id="dmarc" className="mb-10">
          <H2>5. DMARC</H2>
          <P>
            DMARC es un TXT en <C>_dmarc.tuempresa.com</C> que le dice a Gmail y Outlook qué hacer con correos que
            dicen ser de tu dominio y no pasan la revisión. Gmail y Yahoo ya lo exigen a quien envía correos en
            volumen. Si no tienes uno, FusionCRM te propone este para empezar (última fila de la tabla):
          </P>
          <pre className="rounded-lg p-3 mb-4 text-xs overflow-x-auto" style={{ backgroundColor: "var(--muted)", ...fg }}>
            v=DMARC1; p=none; rua=mailto:tu-correo@tuempresa.com
          </pre>
          <Bullets
            items={[
              <><C>p=none</C> solo observa: no bloquea nada. Es el punto de partida seguro.</>,
              <><C>rua</C> es a dónde te llegan los reportes diarios de quién envía en nombre de tu dominio.</>,
              <>Si ya tienes un DMARC, <B>no crees otro</B>: dos registros DMARC equivalen a ninguno.</>,
              <>Cuando tus campañas, tu correo diario (ver el paso 6) y cualquier otro sistema que envíe por ti pasen DMARC durante unas semanas, tu proveedor de TI puede subirlo a <C>p=quarantine</C>.</>,
            ]}
          />
          <Callout type="warning">
            Si tu dominio ya tiene DMARC con <C>p=quarantine</C> o <C>p=reject</C> y todavía no lo has autenticado,
            tus campañas pueden ser rechazadas. El aviso de Remitente y dominio lo marca en rojo: autentica el
            dominio antes de enviar.
          </Callout>
        </section>

        <section id="dkim-correo-diario" className="mb-10">
          <H2>6. DKIM de tu correo diario (Microsoft 365 o Google Workspace)</H2>
          <P>
            Esto no afecta tus campañas de FusionCRM, pero sí los correos que mandas desde Outlook o Gmail, y es lo
            que te permite endurecer el DMARC más adelante. Si FusionCRM detecta que tu correo está en Microsoft 365 o
            Google Workspace y todavía no firma con tu dominio, te muestra una tarjeta con estos pasos:
          </P>
          <H3>Microsoft 365</H3>
          <Steps
            items={[
              <>Entra a <Ext href="https://security.microsoft.com/authentication?viewid=DKIM">Microsoft Defender → Autenticación de correo → DKIM</Ext> y elige tu dominio.</>,
              <>Crea las claves. Microsoft te muestra dos CNAME: <C>selector1._domainkey</C> y <C>selector2._domainkey</C>.</>,
              <>Créalos en tu DNS igual que los de FusionCRM (en Cloudflare, nube gris).</>,
              <>Vuelve a Microsoft y activa <B>Firmar mensajes para este dominio con firmas DKIM</B>. Si dice que el CNAME no existe, espera unos minutos y vuelve a intentar: es normal mientras propaga.</>,
            ]}
          />
          <H3>Google Workspace</H3>
          <Steps
            items={[
              <>Entra a <Ext href="https://admin.google.com/ac/apps/gmail/authenticateemail">Consola de administración → Gmail → Autenticar correo</Ext>.</>,
              <>Genera el registro nuevo para tu dominio (selector «google»).</>,
              <>Crea ese TXT en tu DNS (<C>google._domainkey</C>) y vuelve a pulsar <B>Iniciar autenticación</B>.</>,
            ]}
          />
        </section>

        <section id="prueba" className="mb-10">
          <H2>7. Envíate una prueba</H2>
          <P>
            En el paso 3, <B>Envíate una prueba</B>, escribe tu correo (mejor uno de Gmail) y pulsa{" "}
            <B>Enviar prueba</B>. Sale por la misma ruta que tus campañas, así que es la forma real de comprobarlo.
          </P>
          <Steps
            items={[
              <>Abre el correo en Gmail → menú <B>⋮</B> → <B>Mostrar original</B>.</>,
              <>Con el dominio autenticado debes ver <B>SPF: PASS</B>, <B>DKIM: PASS con el dominio tuempresa.com</B> y <B>DMARC: PASS</B>.</>,
              <>Si DKIM dice PASS pero con otro dominio, el tuyo todavía no está verificado: vuelve al paso 4.</>,
            ]}
          />
          <Callout type="tip">
            Que la prueba caiga en <B>Promociones</B> en Gmail es normal para un correo con diseño de campaña: no es
            spam. Lo que importa es que DKIM y DMARC digan PASS con tu dominio.
          </Callout>
        </section>

        <section id="sin-dns" className="mb-10">
          <H2>Si no puedes tocar el DNS</H2>
          <P>
            Debajo del paso 2 está la <B>salida rápida (no recomendada)</B>: <B>Verificar solo este buzón</B>. Te
            llega un enlace a ese correo; al abrirlo las campañas salen desde tu dirección, pero firmadas por la
            plataforma. Gmail y Outlook desconfían de eso y, si tu dominio tiene DMARC estricto, las rechazan. Úsala
            solo mientras consigues acceso al DNS. Si luego autenticas el dominio, el buzón queda cubierto sin hacer
            nada más.
          </P>
        </section>

        <section id="faq" className="mb-10">
          <H2>Preguntas frecuentes</H2>
          <Faq q="¿Esto cambia algo de mi correo de todos los días?">
            No. Los registros nuevos solo agregan firmas; no tocan tu MX principal ni dónde recibes el correo. El MX
            que se crea es para <C>mail.tuempresa.com</C>, un subdominio aparte para los rebotes.
          </Faq>
          <Faq q="Ya tengo un SPF. ¿Lo tengo que editar?">
            No. FusionCRM usa su propio subdominio de rebotes (<C>mail.tuempresa.com</C>) con su propio SPF, así que
            tu SPF principal se queda como está.
          </Faq>
          <Faq q="¿Cuánto tarda en verificarse?">
            En Cloudflare, minutos. En otros paneles, de minutos a unas horas. Puedes cerrar la página: te avisamos
            cuando quede listo.
          </Faq>
          <Faq q="Ya está verificado, pero mis correos siguen en spam.">
            Revisa la prueba (paso 7). Si todo dice PASS, el problema ya no es la autenticación sino la reputación:
            dominio nuevo enviando mucho de golpe, listas con correos viejos o comprados, o contenido que parece spam.
            Empieza con lotes pequeños a contactos que te conocen y crece de a poco. Ver{" "}
            <a href="/docs/enviar-correos#buenas-practicas" style={link}>buenas prácticas</a>.
          </Faq>
          <Faq q="¿Puedo autenticar más de un dominio?">
            Una organización autentica un dominio: el del correo del remitente. Si cambias de remitente a otro
            dominio, desconecta el actual y registra el nuevo.
          </Faq>
          <Faq q="¿Qué pasa si desconecto el dominio?">
            Tus campañas vuelven a salir con el remitente de la plataforma (tu nombre y Reply-To a tu correo). Puedes
            borrar luego los registros DNS.
          </Faq>
        </section>

        <DocNav
          prev={{ href: "/docs/email", title: "Correo" }}
          next={{ href: "/docs/enviar-correos", title: "Cómo mandar correos" }}
        />
      </article>

      <aside className="hidden xl:block w-56 flex-shrink-0">
        <TableOfContents items={toc} />
      </aside>
    </div>
  );
}
