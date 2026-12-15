import type { Metadata } from "next";
import type { ReactNode } from "react";
import Callout from "@/components/Callout";
import Breadcrumbs from "@/components/Breadcrumbs";
import TableOfContents from "@/components/TableOfContents";
import DocNav from "@/components/DocNav";

// Guía para el cliente (15-dic-2026): qué camino usar para cada correo. Nace de
// un caso real: un asistente de IA mandaba ~1.000 correos de prospección uno por
// uno con send_email desde el Outlook de la empresa, sin métricas ni baja, y
// terminaban en spam. Desde api #478 existen las campañas de correo por API y MCP.

const title = "Cómo mandar correos desde FusionCRM: campañas, correos 1:1 y con un asistente de IA";
const description =
  "Qué camino usar para cada correo: campañas de email masivo desde Email Marketing para muchos contactos, correos uno a uno desde tu buzón, y cómo pedirle a un asistente de IA (MCP) que arme y programe una campaña en vez de mandar correos uno por uno.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["enviar correos", "email masivo", "campaña de correo", "mass email", "correo 1 a 1", "MCP", "send_email", "create_email_campaign_draft", "spam", "variables", "personalizar correo", "lista de contactos"],
  alternates: { canonical: "/docs/enviar-correos" },
  openGraph: {
    title,
    description,
    url: "/docs/enviar-correos",
    siteName: "FusionCRM Docs",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "FusionCRM Docs: el CRM para negocios que venden por WhatsApp" }],
    type: "website",
  },
};

const toc = [
  { id: "cual-usar", label: "¿Qué camino uso?" },
  { id: "antes", label: "Antes del primer envío" },
  { id: "campana", label: "Campaña paso a paso" },
  { id: "lista", label: "La lista", depth: 3 },
  { id: "variables", label: "Personalizar con variables", depth: 3 },
  { id: "programar", label: "Programar o enviar ya", depth: 3 },
  { id: "resultados", label: "Resultados", depth: 3 },
  { id: "uno-a-uno", label: "Correos 1:1" },
  { id: "asistente", label: "Con un asistente de IA (MCP)" },
  { id: "pedirle", label: "Cómo pedírselo", depth: 3 },
  { id: "send-email", label: "send_email es solo 1:1", depth: 3 },
  { id: "buenas-practicas", label: "Buenas prácticas" },
  { id: "limites", label: "Límites" },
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

function C({ children }: { children: ReactNode }) {
  return <code style={{ color: "#d1345b" }}>{children}</code>;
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

function Quote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="border-l-4 pl-4 py-1 mb-4 italic" style={{ borderColor: "#d1345b", ...muted }}>
      {children}
    </blockquote>
  );
}

export default function EnviarCorreosPage() {
  return (
    <div className="flex gap-8 max-w-6xl mx-auto px-6 py-10">
      <article className="flex-1 min-w-0">
        <Breadcrumbs />
        <h1 className="text-3xl font-bold mb-2" style={fg}>Cómo mandar correos</h1>
        <p className="text-lg mb-8" style={muted}>
          FusionCRM tiene dos caminos para el correo y cada uno sirve para una cosa: la <B>campaña</B> para mandar el
          mismo mensaje a muchos contactos, y el <B>correo 1:1</B> para conversar con un cliente. Usar el camino
          equivocado (cientos de correos uno por uno desde tu Outlook) es la forma más rápida de terminar en spam.
        </p>

        <section id="cual-usar" className="mb-10">
          <H2>¿Qué camino uso?</H2>
          <Table
            head={["Quiero…", "Usa", "Sale por"]}
            rows={[
              [
                "Mandar el mismo correo a varios contactos: prospección, boletín, invitación, promoción",
                <><B>Campaña de correo</B> en Email Marketing (<C>/mass-email</C>), o pedírsela a tu asistente de IA</>,
                "El envío masivo de la plataforma, firmado por tu dominio autenticado, con enlace de baja y métricas",
              ],
              [
                "Responder a un cliente, mandar una propuesta, seguir una conversación",
                <><B>Correo 1:1</B> desde la bandeja (<C>/email</C>) o la ficha del contacto</>,
                "Tu buzón (tu cuenta SMTP): queda en tus enviados y la respuesta te llega a ti",
              ],
              [
                "Enviar una cotización",
                <>El botón de enviar de la <a href="/docs/quotes" style={link}>cotización</a></>,
                "El envío de la plataforma con tu remitente y tu dominio autenticado (como las campañas)",
              ],
              [
                "Un correo que se dispare solo (bienvenida, recordatorio, cambio de etapa)",
                <><a href="/docs/workflows" style={link}>Automatizaciones</a></>,
                "El envío masivo de la plataforma, con tu remitente",
              ],
            ]}
          />
          <Callout type="tip" title="La regla">
            Si el mismo texto va para más de unas pocas personas, es una campaña. Aunque cambies el nombre de cada
            uno: para eso están las <a href="#variables" style={link}>variables</a>.
          </Callout>
        </section>

        <section id="antes" className="mb-10">
          <H2>Antes del primer envío</H2>
          <P>
            Configura una sola vez el remitente y autentica tu dominio en <B>Ajustes → Correo → Remitente y
            dominio</B>. Sin eso las campañas salen con el remitente de la plataforma y es mucho más probable que
            caigan en spam. Está explicado paso a paso en{" "}
            <a href="/docs/correo-dominio" style={link}>Autentica el dominio de tu correo</a>.
          </P>
          <P>
            Para los correos 1:1, cada usuario conecta su cuenta en <B>Ajustes → Correo → Cuentas de correo</B> (ver{" "}
            <a href="/docs/email#connect" style={link}>Correo</a>).
          </P>
        </section>

        <section id="campana" className="mb-10">
          <H2>Campaña de correo paso a paso</H2>
          <Steps
            items={[
              <>Ve a <B>Comunicación → Email Marketing</B> y pulsa <B>Nueva campaña</B>.</>,
              <>Revisa el aviso de arriba: te dice desde qué remitente va a salir y si tu dominio está autenticado. Si está en ámbar o rojo, arréglalo antes en Remitente y dominio.</>,
              <>Escribe el <B>asunto</B> y el <B>texto de vista previa</B>.</>,
              <>Arma el contenido con el editor de bloques (logo, encabezado, texto, imagen, botón, redes, pie…).</>,
              <>Elige la <B>lista de contactos</B>.</>,
              <>Programa la fecha y hora y pulsa <B>Guardar campaña</B>, o usa <B>Enviar ahora</B> desde la lista de campañas.</>,
            ]}
          />

          <H3 id="lista">La lista</H3>
          <Bullets
            items={[
              <>Una campaña siempre va a una <a href="/docs/contacts#lists" style={link}>lista de contactos</a>: <B>estática</B> (los contactos que agregaste) o <B>dinámica</B> (los que cumplen unos filtros en el momento del envío, hasta 10.000).</>,
              <>Se manda <B>un correo por dirección</B>: si dos contactos comparten correo, sale una sola vez.</>,
              <>Quedan fuera solos los que se dieron de baja, los que rebotaron o marcaron spam, y los que no tienen correo.</>,
            ]}
          />

          <H3 id="variables">Personalizar con variables</H3>
          <P>
            En el asunto y en el contenido puedes escribir variables entre llaves dobles y cada contacto recibe su
            valor: <C>{"{{firstName}}"}</C>, <C>{"{{lastName}}"}</C>, <C>{"{{companyName}}"}</C> o cualquier
            propiedad del contacto, incluidas las personalizadas, con su clave. Ejemplo de asunto:
          </P>
          <Quote>Hola {"{{firstName}}"}, te invitamos a la feria 2027</Quote>
          <P>
            Si a un contacto le falta esa propiedad, la variable queda <B>vacía</B> (nunca sale el texto entre
            llaves). Escribe frases que se lean bien aunque falte, o completa los datos antes.
          </P>
          <Callout type="note">
            El enlace de baja se agrega solo al pie. Si tu plantilla lo quiere en otro lugar, usa{" "}
            <C>{"{{unsubscribe_url}}"}</C>. Las campañas no llevan adjuntos: sube el archivo a la{" "}
            <a href="/docs/biblioteca" style={link}>Biblioteca</a> o a tu web y enlázalo.
          </Callout>

          <H3 id="programar">Programar o enviar ya</H3>
          <P>
            Una campaña programada sale sola a la hora elegida (hora de Colombia). Mientras no haya salido puedes
            quitar la programación y vuelve a borrador. Una campaña de 500 correos tarda alrededor de un minuto en
            salir completa.
          </P>
          <P>
            Antes de un envío grande, mándate una prueba desde{" "}
            <a href="/docs/correo-dominio#prueba" style={link}>Remitente y dominio</a> y, mejor aún, haz una campaña
            a una lista de prueba con tu propio correo para ver el diseño real con las variables llenas.
          </P>

          <H3 id="resultados">Resultados</H3>
          <P>
            Cada campaña muestra enviados, entregados, aperturas, clics, rebotes y bajas, contados por contacto. Las
            cifras llegan en los minutos siguientes al envío. Las aperturas son aproximadas: algunos correos (Apple
            Mail, por ejemplo) abren las imágenes solos y otros las bloquean. Los clics y las bajas sí son exactos.
          </P>
        </section>

        <section id="uno-a-uno" className="mb-10">
          <H2>Correos 1:1</H2>
          <P>
            Son los correos de conversación: los escribes desde <B>Comunicación → Correo → Redactar</B>, desde la ficha
            de un contacto. Salen por tu propia cuenta (la de{" "}
            <B>Desde dónde envías</B>, en Configuración → Correo → Cuentas de correo), así que el cliente ve tu correo de siempre y su respuesta llega a tu bandeja. Quedan
            en la actividad del contacto.
          </P>
          <P>
            Cada buzón conectado es de su dueño: solo esa persona lo ve en la bandeja, salvo que el propietario de la
            cuenta decida compartirlo (ver <a href="/docs/email#mailbox-access" style={link}>Quién ve cada buzón</a>).
          </P>
          <Callout type="warning">
            No uses el correo 1:1 para envíos masivos, ni copiando a muchos en CCO. Tu Outlook o Gmail tiene topes
            diarios y, si detecta un envío masivo, manda a spam o bloquea la cuenta, y con ella tu correo de todos
            los días.
          </Callout>
        </section>

        <section id="asistente" className="mb-10">
          <H2>Con un asistente de IA (MCP)</H2>
          <P>
            Si conectaste FusionCRM a Claude, ChatGPT u otro asistente por <a href="/docs/mcp" style={link}>MCP</a>,
            el asistente tiene los dos caminos y debe usar el correcto. Desde diciembre de 2026 puede crear y
            programar campañas de correo, las mismas de Email Marketing:
          </P>
          <Table
            head={["Herramienta", "Qué hace"]}
            rows={[
              [<C key="a">create_email_campaign_draft</C>, "Crea la campaña como borrador: nombre, asunto, lista y contenido (una plantilla guardada o un HTML). No envía nada."],
              [<C key="b">get_email_campaign_preflight</C>, "Revisa antes de enviar: a cuántos les llega, cuántos quedan fuera y por qué, desde qué remitente sale y si a alguien le faltan variables."],
              [<C key="c">schedule_email_campaign</C>, "La programa para una fecha y hora, o la manda ya."],
              [<C key="d">unschedule_email_campaign</C>, "Le quita la programación si todavía no salió."],
              [<C key="e">list_email_campaigns</C>, "Lista tus campañas con su estado y métricas."],
              [<C key="f">get_email_campaign_stats</C>, "Resultados de una campaña y sus últimos rebotes, para limpiar la lista."],
            ]}
          />

          <H3 id="pedirle">Cómo pedírselo</H3>
          <P>Pídele una campaña, no «manda este correo a todos»:</P>
          <Quote>
            Crea una campaña de correo para la lista «Prospectos feria 2027» con el asunto «{"{{firstName}}"}, te
            invitamos a la feria 2027» y este texto. Muéstrame el preflight antes de programarla para mañana a las
            9 a. m.
          </Quote>
          <Bullets
            items={[
              <>Si los contactos todavía no están en una lista, el asistente la puede crear (<C>create_static_contact_list</C>) o agregarlos a una existente.</>,
              <>Para un diseño con tu logo, pídele primero una plantilla de correo (<C>create_email_template</C>) y que la use en la campaña.</>,
              <>Programar o enviar manda correos reales a toda la lista: el asistente debe confirmarte la lista, el asunto y la hora antes de hacerlo.</>,
            ]}
          />

          <H3 id="send-email">send_email es solo para correos 1:1</H3>
          <P>
            Las herramientas <C>send_email</C> y <C>send_email_template</C> mandan un correo desde el buzón del
            usuario, igual que si lo escribieras tú: sirven para responder a un cliente o mandar una propuesta. Si el
            asistente las usa para un envío masivo, FusionCRM le responde con un aviso (desde el décimo correo en 30
            minutos, o cuando un correo lleva 5 o más destinatarios) que le dice que se detenga y cree una campaña. El
            aviso no bloquea el envío, así que si ves que tu asistente está mandando correos uno por uno a una lista,
            pídele que pare y lo haga como campaña.
          </P>
        </section>

        <section id="buenas-practicas" className="mb-10">
          <H2>Buenas prácticas</H2>
          <Bullets
            items={[
              <><B>Autentica tu dominio</B> antes de la primera campaña. Es lo que más pesa para llegar a la bandeja principal.</>,
              <><B>Empieza pequeño</B> si tu dominio nunca ha enviado campañas: unos cientos de contactos que te conocen el primer día, y sube de a poco en las semanas siguientes.</>,
              <><B>Cuida la lista</B>: no compres bases ni uses correos de hace años. Los rebotes y las quejas de spam bajan la reputación de tu dominio para todos tus correos.</>,
              <><B>Un asunto claro</B>, sin mayúsculas sostenidas ni exceso de signos. Que se entienda quién escribe y por qué.</>,
              <><B>Poco peso en imágenes</B>: un correo que es solo una imagen grande suele ir a spam. Combina texto e imágenes.</>,
              <><B>Revisa los rebotes</B> después de cada campaña y saca esos correos de tus listas.</>,
              <>Que caiga en la pestaña <B>Promociones</B> de Gmail es normal para un correo de campaña; no es spam.</>,
            ]}
          />
        </section>

        <section id="limites" className="mb-10">
          <H2>Límites</H2>
          <Bullets
            items={[
              <>Tu plan incluye un cupo mensual de correos de marketing. La campaña no sale si excede el cupo que te queda, y te dice por qué.</>,
              <>Hasta 5.000 destinatarios por campaña. Para más, divide la lista en varias campañas.</>,
              <>Las listas dinámicas llegan hasta 10.000 contactos.</>,
            ]}
          />
        </section>

        <section id="faq" className="mb-10">
          <H2>Preguntas frecuentes</H2>
          <Faq q="¿Las campañas salen por mi Outlook o Gmail?">
            No. Salen por el envío masivo de FusionCRM, firmadas por tu dominio si lo autenticaste. Las respuestas sí
            llegan al correo del remitente que configuraste.
          </Faq>
          <Faq q="¿Por qué mis correos de prospección iban a spam si los mandaba uno por uno?">
            Porque salían todos desde tu buzón personal en ráfaga, sin enlace de baja, a gente que no te conoce.
            Outlook y Gmail lo reconocen como envío masivo. Como campaña, con tu dominio autenticado y la baja
            incluida, llegan mucho mejor y además ves quién abrió y quién hizo clic.
          </Faq>
          <Faq q="¿Puedo mandar una campaña con un adjunto?">
            No. Enlaza el archivo desde el correo: pesa menos, llega mejor y sabes quién lo abrió por los clics.
          </Faq>
          <Faq q="¿Qué pasa si alguien se da de baja?">
            Deja de recibir campañas de correo, y lo ves en su ficha. Los correos 1:1 que le escribas sí le siguen
            llegando.
          </Faq>
        </section>

        <DocNav
          prev={{ href: "/docs/correo-dominio", title: "Autentica tu dominio de correo" }}
          next={{ href: "/docs/mass-campaigns", title: "Campañas masivas" }}
        />
      </article>

      <aside className="hidden xl:block w-56 flex-shrink-0">
        <TableOfContents items={toc} />
      </aside>
    </div>
  );
}
