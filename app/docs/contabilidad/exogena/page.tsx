import type { Metadata } from "next";
import type { ReactNode } from "react";
import Callout from "@/components/Callout";
import Breadcrumbs from "@/components/Breadcrumbs";
import TableOfContents from "@/components/TableOfContents";
import DocNav from "@/components/DocNav";

const title = "Información exógena: formatos 1001 a 1012, XML para MUISCA y Excel para el prevalidador";
const description =
  "Arma la información exógena (medios magnéticos) de tu empresa con tus facturas, compras y libros: revisa los 11 formatos básicos, completa los datos de tus terceros, genera el XML para MUISCA o el Excel para el prevalidador de la DIAN y marca lo presentado.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["información exógena", "exógena", "medios magnéticos", "formato 1001", "formato 1005", "formato 1007", "formato 1008", "formato 1009", "formato 1010", "formato 1012", "prevalidador DIAN", "MUISCA", "cuantías menores", "222222222", "XML exógena"],
  alternates: { canonical: "/docs/contabilidad/exogena" },
  openGraph: {
    title,
    description,
    url: "/docs/contabilidad/exogena",
    siteName: "FusionCRM Docs",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "FusionCRM Docs: el CRM para negocios que venden por WhatsApp" }],
    type: "website",
  },
};

const toc = [
  { id: "overview", label: "Qué es" },
  { id: "quien", label: "Quién debe presentarla" },
  { id: "donde", label: "Dónde está" },
  { id: "pestanas", label: "Las cuatro pestañas" },
  { id: "formatos", label: "Los 11 formatos" },
  { id: "cifras", label: "De dónde salen las cifras" },
  { id: "terceros", label: "Completar los terceros" },
  { id: "no-identificados", label: "Consumidor final y cuantías menores" },
  { id: "datos-del-anio", label: "Lo que se escribe a mano" },
  { id: "mapeo", label: "Configurar el mapeo" },
  { id: "nit-banco", label: "NIT del banco" },
  { id: "generar", label: "Generar XML y Excel" },
  { id: "muisca", label: "Presentar en MUISCA" },
  { id: "presentado", label: "Presentado y reemplazos" },
  { id: "anio-2026", label: "Año gravable 2026" },
  { id: "roles", label: "Quién puede hacer qué" },
  { id: "api-y-mcp", label: "Por la API y un asistente" },
  { id: "faq", label: "Preguntas frecuentes" },
];

const fg = { color: "var(--foreground)" };
const muted = { color: "var(--muted-foreground)" };
const link = { color: "#d1345b" };

const DIAN_EXOGENA = "https://www.dian.gov.co/impuestos/sociedades/ExogenaTributaria/Presentacion/Paginas/default.aspx";
const DIAN_PREVALIDADORES = "https://www.dian.gov.co/Transaccional/Paginas/Prevalidadores-Informacion-Tributaria.aspx";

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

export default function ExogenaPage() {
  return (
    <div className="flex gap-8 max-w-6xl mx-auto px-6 py-10">
      <article className="flex-1 min-w-0">
        <Breadcrumbs />
        <h1 className="text-3xl font-bold mb-2" style={fg}>Información exógena</h1>
        <p className="text-lg mb-8" style={muted}>
          FusionCRM arma la información exógena de tu empresa con lo que ya registraste durante el año: facturas,
          compras, gastos, recibos, egresos y, si los tienes encendidos, tus libros. Tú y tu contador revisan el
          borrador, completan lo que falte y descargan los archivos listos para presentar en la DIAN.
        </p>

        <section id="overview" className="mb-10">
          <H2>Qué es</H2>
          <P>
            La información exógena (también la llaman «medios magnéticos») es un reporte que se le envía a la DIAN una
            vez al año sobre las operaciones que hiciste con otras personas y empresas: a quién le pagaste, de quién
            recibiste ingresos, qué IVA cobraste y cuál descontaste, qué retenciones hiciste o te hicieron, cuánto te
            debían y cuánto debías al 31 de diciembre, y quiénes son tus socios.
          </P>
          <P>
            No es una declaración y no se paga nada con ella: es <B>informativa</B>. La DIAN la usa para cruzar lo que
            tú reportas de un tercero con lo que ese tercero reporta de ti y con tus declaraciones de renta, IVA y
            retención. Por eso tiene que cuadrar con tu contabilidad.
          </P>
          <Callout type="note" title="FusionCRM arma los archivos; la presentación la haces tú">
            La DIAN no tiene un servicio para recibir la exógena desde otro programa. FusionCRM te entrega el XML listo
            y te dice cómo subirlo, pero subirlo y firmarlo en el portal de la DIAN (MUISCA) lo hace una persona con la
            firma electrónica de la empresa. Los pasos están en <a href="#muisca" style={link}>Presentar en MUISCA</a>.
          </Callout>
        </section>

        <section id="quien" className="mb-10">
          <H2>Quién debe presentarla</H2>
          <P>
            Depende de tus ingresos y de tu situación. Por ejemplo, para el año gravable 2025 estaban obligadas las
            sociedades con ingresos brutos de más de 2.400 UVT en ese año o en el anterior, y quienes fueron agentes de
            retención durante el año, entre otros. La lista completa, los plazos y los formatos de cada año los
            publica la DIAN en su página de{" "}
            <Ext href={DIAN_EXOGENA}>información exógena</Ext>. Confírmalo con tu contador.
          </P>
          <P>
            Se presenta el año siguiente, en una fecha que depende de los últimos dígitos de tu NIT: la del año
            gravable 2025 venció entre mayo y junio de 2026. El <a href="#resumen" style={link}>Resumen</a> te muestra
            la fecha que corresponde a tu NIT.
          </P>
          <Callout type="warning" title="Presentarla tarde o con errores tiene sanción">
            La sanción es un porcentaje de las sumas que no se informaron, se informaron mal o se enviaron tarde
            (desde el 0,5 % hasta el 1 %), y además la DIAN puede no aceptarte costos, deducciones o IVA descontable de
            lo que no reportaste. Corregir antes del vencimiento no tiene sanción, y después se puede reducir si
            corriges pronto. Tu contador te dice cuánto aplica en tu caso.
          </Callout>
        </section>

        <section id="donde" className="mb-10">
          <H2>Dónde está</H2>
          <P>
            En el menú, <B>Contabilidad → Impuestos → Información exógena</B>, junto a los{" "}
            <a href="/docs/contabilidad#impuestos" style={link}>borradores de IVA, retención y Simple</a>. Arriba eliges
            el <B>año gravable</B>: el año de las operaciones, no el año en que presentas.
          </P>
          <P>
            Es parte del <B>paquete de contabilidad</B>: la ves si tu empresa lo tiene, aunque tus libros todavía no
            estén encendidos. Si no aparece en tu menú, mira{" "}
            <a href="/docs/contabilidad#activar" style={link}>cómo se activa la contabilidad</a> o escríbele a{" "}
            <a href="/docs/soporte" style={link}>soporte</a>.
          </P>
        </section>

        <section id="pestanas" className="mb-10">
          <H2>Las cuatro pestañas</H2>
          <Table
            head={["Pestaña", "Para qué sirve"]}
            rows={[
              [<B key="b">Resumen</B>, "Los 11 formatos en una tabla, con cuántos registros tiene cada uno, su valor total y su estado. Arriba, la fecha de vencimiento y los avisos del año."],
              [<B key="b">Formatos</B>, "El borrador de un formato, una fila por tercero y concepto, con los documentos detrás de cada valor. Desde aquí descargas el Excel, generas el XML y marcas lo presentado."],
              [<B key="b">Terceros por completar</B>, "Los clientes, proveedores, bancos y socios a los que les falta algún dato que pide la DIAN. Se corrigen ahí mismo."],
              [<B key="b">Datos del año</B>, "Lo que no sale del sistema y se escribe a mano: tus socios (formato 1010) y las casillas de los formatos 1004 y 1011."],
            ]}
          />

          <H3 id="resumen">Resumen</H3>
          <P>Cada formato aparece con:</P>
          <Bullets
            items={[
              <><B>Registros</B> y <B>valor total</B>, como los vería la DIAN.</>,
              <><B>Errores</B> y <B>avisos</B>. Un error impide generar el XML de ese formato hasta que se corrija; un aviso es para que lo revises, pero no lo bloquea.</>,
              <><B>De dónde sale</B>: automático, semiautomático (parte sale del sistema y parte la escribes) o a mano.</>,
              <><B>Estado de la presentación</B>: sin generar, generado o presentado.</>,
            ]}
          />
          <P>
            Debajo están los avisos del año, en lenguaje llano. Por ejemplo, si tus libros no están encendidos (las
            cifras salen solo de tus documentos) o desde qué fecha hay libros, si los encendiste a mitad de año.
          </P>

          <H3 id="pestana-formatos">Formatos</H3>
          <P>
            Eliges un formato y ves su borrador: una fila por tercero y concepto, con las columnas que pide la DIAN. Puedes
            buscar por nombre o número y ver solo las filas con algún problema. Al abrir una fila ves los documentos que
            forman cada valor (facturas, compras, notas, recibos o egresos), con su número y su fecha, igual que en los
            borradores de IVA y retención.
          </P>
          <P>
            Si el año está marcado como <B>provisional</B>, la pantalla lo dice y explica por qué: mira{" "}
            <a href="#anio-2026" style={link}>año gravable 2026</a>.
          </P>
        </section>

        <section id="formatos" className="mb-10">
          <H2>Los 11 formatos</H2>
          <P>
            Son los formatos básicos que presenta normalmente una empresa obligada. Cada uno tiene su versión y sus
            conceptos para cada año gravable; FusionCRM usa los del año que elegiste.
          </P>
          <Table
            head={["Formato", "Qué reporta", "De dónde sale"]}
            rows={[
              ["1001", "Pagos o abonos en cuenta y retenciones que practicaste (compras, gastos, servicios)", "Automático: compras, documentos soporte, gastos y egresos, según el mapeo de tus conceptos de gasto"],
              ["1003", "Retenciones que te practicaron tus clientes", "Automático: las retenciones anotadas en tus facturas"],
              ["1004", "Descuentos tributarios", <>A mano, en <a key="a" href="#datos-del-anio" style={link}>Datos del año</a> (salen de tu declaración de renta)</>],
              ["1005", "IVA descontable, por proveedor", "Automático: el IVA de tus compras, documentos soporte y gastos"],
              ["1006", "IVA generado, por cliente", "Automático: tus facturas, documentos internos y notas"],
              ["1007", "Ingresos recibidos, por cliente", "Automático: tus facturas, documentos internos y notas"],
              ["1008", "Cuentas por cobrar al 31 de diciembre", "Automático: tu cartera a esa fecha (de los libros, si están encendidos)"],
              ["1009", "Cuentas por pagar al 31 de diciembre", "Automático: tus cuentas por pagar a esa fecha (de los libros, si están encendidos)"],
              ["1010", "Socios o accionistas", <>A mano, en <a key="a" href="#datos-del-anio" style={link}>Datos del año</a>. Se copia al año siguiente</>],
              ["1011", "Información de las declaraciones", <>Semiautomático: los saldos de las cuentas mapeadas salen del balance de prueba y las demás casillas se escriben en <a key="a" href="#datos-del-anio" style={link}>Datos del año</a></>],
              ["1012", "Saldos en bancos al 31 de diciembre", <>Automático desde los libros, con el <a key="a" href="#nit-banco" style={link}>NIT de cada banco</a></>],
            ]}
          />
          <P>
            Otros formatos, como el de ingresos recibidos para terceros (1647), los ingresos no constitutivos de renta
            (2275) o los certificados de ingresos y retenciones de tus empleados (2276), no están en el módulo.
          </P>
        </section>

        <section id="cifras" className="mb-10">
          <H2>De dónde salen las cifras</H2>
          <P>
            La base son siempre tus <B>documentos</B>, que FusionCRM tiene desde el primer día del año aunque no
            lleves la contabilidad completa:
          </P>
          <Bullets
            items={[
              <><B>Ventas:</B> facturas electrónicas, documentos internos de venta, notas débito y notas crédito (las notas crédito van como devoluciones), con las retenciones que te practicaron.</>,
              <><B>Compras y gastos:</B> compras, documentos soporte, gastos y notas crédito de proveedores, cada uno con su concepto de gasto, su IVA y sus retenciones.</>,
              <><B>Recibos de caja y egresos:</B> según la cuenta de cada concepto que usaste.</>,
              <><B>Cartera y cuentas por pagar</B> al 31 de diciembre, cuando no hay libros.</>,
            ]}
          />
          <P>Con los <B>libros encendidos</B> se suma:</P>
          <Bullets
            items={[
              "Los comprobantes manuales registrados en cuentas que tengan formato asignado en el mapeo.",
              "Los saldos al 31 de diciembre de cartera, cuentas por pagar y bancos, tomados de los libros (incluidos tus saldos iniciales).",
              "El balance de prueba, para las casillas del formato 1011 que salen de cuentas.",
            ]}
          />
          <Table
            head={["Tu situación", "Qué recibes"]}
            rows={[
              ["Libros sin encender", "Los formatos que salen de documentos. El 1010, el 1004 y el 1011 se escriben a mano, y el Resumen te avisa que las cifras salen solo de tus documentos."],
              ["Libros encendidos todo el año", "Los 11 formatos, con lo manual de tus libros y los saldos al 31 de diciembre desde los libros."],
              ["Libros encendidos a mitad de año", "Los documentos de todo el año; de los libros solo lo manual desde la fecha en que los encendiste. Los saldos al 31 de diciembre salen de los libros. Un aviso dice desde qué fecha hay libros."],
            ]}
          />
          <Bullets
            items={[
              "El tercero de cada valor es siempre el del documento: el cliente de la factura o el proveedor de la compra.",
              "Los valores se suman con todos sus decimales y se redondean al peso al final, como pide la DIAN.",
              "Si un tercero tiene más devoluciones que ventas en el año, su valor queda en cero con un aviso, y lo negativo pasa a la columna de devoluciones cuando el formato la tiene.",
              "Nada de esta pantalla cambia tus facturas, tus compras ni tus libros.",
            ]}
          />
        </section>

        <section id="terceros" className="mb-10">
          <H2>Completar los terceros</H2>
          <P>
            La DIAN pide de cada tercero datos que muchas veces no guardamos completos: tipo y número de documento,
            dígito de verificación, los nombres en cuatro partes (primer apellido, segundo apellido, primer nombre y
            otros nombres) para las personas o la razón social para las empresas, dirección, departamento, municipio y
            país. La pestaña <B>Terceros por completar</B> te muestra a quién le falta algo, en qué formatos aparece y
            por cuánto.
          </P>
          <Callout type="tip" title="Las correcciones se guardan en el contacto o la empresa">
            Lo que corriges aquí se escribe en el contacto o la empresa del CRM, así que sirve también para el año
            siguiente y para tus facturas. Si el tercero no existe en el CRM (por ejemplo, un proveedor que solo está
            en una compra), la corrección se guarda solo para la exógena de ese año.
          </Callout>

          <H3 id="traer-del-crm">Traer del CRM</H3>
          <P>
            El botón <B>Traer del CRM</B> busca cada número de identificación del año entre tus contactos y empresas y
            trae sus datos fiscales. Si el número está en un contacto y en una empresa, gana la empresa. Úsalo la
            primera vez que abres el año y cada vez que hayas completado datos directamente en los contactos.
          </P>
          <P>
            Cuando un dato falta en el CRM, se usa el de la factura o la compra. Si los dos dicen cosas distintas (por
            ejemplo, el nombre del CRM no es el de la factura que la DIAN ya vio), te sale un aviso con los dos para
            que elijas.
          </P>
          <P>
            Para tenerlo al día durante el año, el contacto y la empresa tienen en sus datos fiscales los campos{" "}
            <B>primer apellido</B>, <B>segundo apellido</B>, <B>primer nombre</B>, <B>otros nombres</B>,{" "}
            <B>tipo de persona</B> (natural o jurídica) y <B>país</B> con su código de la DIAN.
          </P>

          <H3 id="alertas">Las alertas</H3>
          <P>
            <B>Nada se corrige solo:</B> FusionCRM propone y tú confirmas. Cada alerta trae el enlace al contacto o la
            empresa.
          </P>
          <Table
            head={["Alerta", "Cuándo sale", "Qué hacer"]}
            rows={[
              [<B key="b">Nombre y apellido juntos</B>, "El contacto no tiene apellido y el nombre tiene dos o más palabras (por ejemplo, todo quedó en «Nombre»).", "Revisa la propuesta de partición y confírmala."],
              [<B key="b">Apellido repetido</B>, "La misma palabra está en el nombre y en el apellido.", "Quita la repetición."],
              [<B key="b">Persona sin apellido</B>, "Una persona natural no tiene primer apellido. El prevalidador lo rechaza.", "Escribe el apellido."],
              [<B key="b">Razón social en una persona</B>, "El nombre trae «SAS», «LTDA», «S.A.»… pero el documento no es NIT.", "Revisa el tipo de documento: probablemente es una empresa."],
              [<B key="b">¿Persona natural o jurídica?</B>, "Tiene NIT, no está vinculado a una empresa y su nombre parece de persona.", "Indica si es persona natural (se reportan sus nombres) o jurídica (su razón social)."],
              [<B key="b">Caracteres no válidos</B>, "Números, símbolos, comillas o dobles espacios que la DIAN no acepta en nombres y direcciones.", "Los que el prevalidador no acepta se limpian en el archivo, con aviso."],
              [<B key="b">Faltan datos</B>, "Falta el tipo de documento, el dígito de verificación, la dirección, el departamento, el municipio o el país, o el municipio no es de ese departamento.", "Complétalos. Con país Colombia, la dirección, el departamento y el municipio son obligatorios."],
            ]}
          />

          <H3 id="nombres">La propuesta de nombres</H3>
          <P>
            Cuando el nombre completo quedó en un solo campo, la pantalla propone cómo partirlo y te lo muestra en las
            cuatro columnas que pide la DIAN antes de guardar:
          </P>
          <Table
            head={["Palabras", "Qué propone"]}
            rows={[
              ["2 (por ejemplo «Ana Gómez»)", "Primer nombre y primer apellido."],
              ["4 (por ejemplo «Ana María Gómez Ruiz»)", "Dos nombres y dos apellidos."],
              ["3 (por ejemplo «Ana Gómez Ruiz»)", "Dos opciones, porque puede ser un nombre y dos apellidos o dos nombres y un apellido. Tú eliges."],
            ]}
          />
          <Bullets
            items={[
              <>Respeta las partículas como «de», «del», «de la», «de los» o «san»: «Ana de la Cruz» no se parte en tres.</>,
              <>Puedes aceptar las propuestas una por una, o <B>aceptar en bloque</B> todas las de 2 y 4 palabras. Las de 3 palabras nunca se aceptan en bloque.</>,
              "Si la propuesta no es correcta, escribe los nombres tú mismo.",
            ]}
          />
        </section>

        <section id="no-identificados" className="mb-10">
          <H2>Consumidor final, cuantías menores y extranjeros</H2>
          <P>
            La DIAN tiene un número genérico, <B>222222222</B> (tipo de documento 43), para lo que se puede reportar
            sin identificar a la persona. FusionCRM lo usa solo donde la norma lo permite:
          </P>
          <Table
            head={["Formato", "Sin identificación…", "Qué hace FusionCRM"]}
            rows={[
              ["1006 y 1007", "Se admite para los clientes que no se identificaron.", <>Las facturas a <B key="b">consumidor final</B> y las ventas sin cédula se suman en 222222222: en el 1007 con el nombre «CONSUMIDOR FINAL» y en el 1006 con «CUANTÍAS MENORES», como lo pide la norma.</>],
              ["1001", <>Se admite para los pagos de <B key="b">menos de 3 UVT</B> por tercero en el año, sumando todos sus conceptos.</>, "Esos pagos van a 222222222 «CUANTÍAS MENORES», concepto por concepto. Los que tienen retención siempre van con el tercero. Por encima del tope, un pago sin identificar es un error que bloquea."],
              ["1008 y 1009", <>Se admite para los saldos de <B key="b">menos de 12 UVT</B> por tercero y concepto.</>, "Van a 222222222. Por encima del tope, un saldo sin identificar es un error que bloquea."],
              ["1005", "No se admite: cada proveedor va identificado. Solo el IVA de devoluciones a clientes no identificados va a 222222222.", "Una compra con IVA y sin NIT del proveedor es un error que bloquea el formato hasta que lo completes."],
              ["1003, 1010 y 1012", "No se admite: el cliente que te retuvo, el socio y el banco siempre van identificados.", "Si falta la identificación, es un error."],
            ]}
          />
          <P>
            Para el año gravable 2025, con la UVT de $49.799, 3 UVT son $149.397 y 12 UVT son $597.588. FusionCRM usa
            la UVT del año que elegiste.
          </P>
          <Callout type="warning" title="Mucho valor sin identificar llama la atención">
            Cuando lo que va a 222222222 en un formato pasa del 20 % de su total, la pantalla te avisa. No es un error,
            pero reportar mucho sin identificar llama la atención de la DIAN en sus cruces y, en el 1001 o el 1005,
            puede costarte la deducción o el IVA descontable. Pide la cédula o el NIT a tiempo, durante el año.
          </Callout>

          <H3 id="extranjeros">Clientes y proveedores del exterior</H3>
          <P>
            Un tercero del exterior sin NIT colombiano se reporta con un número 444444 seguido de un consecutivo
            (444444001, 444444002…), tipo de documento 43. FusionCRM le asigna uno a cada tercero del exterior y lo
            guarda, para que siempre tenga el mismo número en ese año. Revisa con tu contador que esta regla aplica a
            tu caso: está marcada como provisional hasta confirmarla con la DIAN.
          </P>
          <P>
            Para un tercero del exterior, el país es obligatorio. El departamento y el municipio solo se piden si el
            país es Colombia.
          </P>
        </section>

        <section id="datos-del-anio" className="mb-10">
          <H2>Lo que se escribe a mano: la pestaña Datos del año</H2>
          <P>Hay información que no está en tus facturas ni en tus compras. Se captura en esta pestaña:</P>
          <Table
            head={["Formato", "Qué escribes"]}
            rows={[
              [<B key="b">1010 Socios</B>, "Cada socio o accionista con sus datos (tipo y número de documento, nombres o razón social, dirección), el valor nominal de sus acciones o aportes, la prima en colocación de acciones y su porcentaje de participación. Se escribe una vez: el año siguiente arranca con la misma lista para que solo cambies lo que cambió."],
              [<B key="b">1004 Descuentos tributarios</B>, "Los descuentos tributarios que pediste en tu declaración de renta. No están en el sistema: te los da tu contador."],
              [<B key="b">1011 Información de las declaraciones</B>, "Las casillas que no salen de una cuenta contable. Las que sí salen (con los libros encendidos) se toman del balance de prueba según el mapeo."],
            ]}
          />
        </section>

        <section id="mapeo" className="mb-10">
          <H2>Configurar el mapeo</H2>
          <P>
            El mapeo dice a qué formato y a qué concepto de la DIAN va cada cosa de tu empresa. Está en{" "}
            <B>Ajustes → Contabilidad → Impuestos</B>, en la sección plegada <B>Información exógena</B>:
          </P>
          <Bullets
            items={[
              <><B>Conceptos de gasto → concepto del 1001.</B> Por ejemplo, honorarios, servicios, arrendamientos o «demás costos y deducciones».</>,
              <><B>Cuentas contables → formato y concepto.</B> Para lo que sale de tus libros (ingresos, saldos de cartera y por pagar, bancos y las casillas del 1011). Una cuenta toma la regla de la cuenta más parecida que esté en el mapeo: si mapeas la 5135, aplica a sus subcuentas.</>,
              <><B>Retenciones que te practicaron → concepto del 1003.</B> Según si fueron de renta, de IVA o de ICA.</>,
            ]}
          />
          <Bullets
            items={[
              <><B>Funciona sin configurar:</B> viene con un mapeo por defecto sobre el catálogo de cuentas y los conceptos de gasto que trae FusionCRM. Una empresa nueva abre la pantalla y ya ve su borrador.</>,
              "Cada año gravable tiene su mapeo. Un año nuevo arranca con el del año anterior.",
              <><B>Restaurar valores por defecto</B> vuelve al mapeo inicial del año.</>,
            ]}
          />
          <Callout type="tip" title="Revísalo con tu contador">
            El mapeo por defecto es un punto de partida razonable, no una asesoría. Antes de generar los archivos, pídele
            a tu contador que revise que cada concepto de gasto y cada cuenta vayan al concepto correcto para tu
            empresa: un concepto equivocado no lo detecta ni el prevalidador ni la DIAN al recibir el archivo, pero sí
            en sus cruces después.
          </Callout>
        </section>

        <section id="nit-banco" className="mb-10">
          <H2>El NIT del banco en tus cuentas de dinero</H2>
          <P>
            El formato 1012 reporta tus saldos en bancos al 31 de diciembre, y el 1001 el 4 por mil (GMF), con el banco
            como tercero. Por eso cada cuenta bancaria necesita el NIT de su banco.
          </P>
          <Steps
            items={[
              <>Entra a <B>Ajustes → Contabilidad → Bancos y caja</B> (mira <a href="/docs/contabilidad#bancos-y-caja" style={link}>Bancos y caja</a>).</>,
              <>Edita cada cuenta bancaria y escribe el <B>NIT del banco</B>, solo los números y sin el dígito de verificación: ese se calcula solo.</>,
              "Guarda.",
            ]}
          />
          <P>
            Si una cuenta no lo tiene, el 1012 te avisa «falta el NIT del banco». Las cajas no lo necesitan.
          </P>
        </section>

        <section id="generar" className="mb-10">
          <H2>Generar el XML y el Excel</H2>
          <P>
            En la pestaña <B>Formatos</B>, cada formato tiene dos salidas. Puedes usar la que prefieras: las dos sirven
            para presentar.
          </P>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {[
              { title: "XML listo para MUISCA", desc: "El archivo que se sube a la DIAN, con el nombre, el encabezado y la codificación que pide. No necesitas pasarlo por el prevalidador: MUISCA lo valida al recibirlo.", color: "#0d9488" },
              { title: "Excel para el prevalidador", desc: "Las columnas en el mismo orden y con los mismos títulos del prevalidador de la DIAN, para copiar y pegar. Es para quien prefiere validar con la herramienta oficial y generar allí el XML.", color: "#6366f1" },
            ].map((t) => (
              <div key={t.title} className="p-4 rounded-lg border" style={{ borderColor: t.color, backgroundColor: `${t.color}10` }}>
                <p className="font-bold" style={{ color: t.color }}>{t.title}</p>
                <p className="text-sm mt-1" style={muted}>{t.desc}</p>
              </div>
            ))}
          </div>

          <H3 id="excel">El Excel</H3>
          <Bullets
            items={[
              "Una hoja con el formato, una fila por registro, y una hoja «Avisos» con los errores y avisos del borrador.",
              "Los valores van como números enteros y todo lo demás como texto, para que los números de documento no pierdan ceros.",
              "Descargarlo no reserva ningún número de envío ni cuenta como presentado.",
              <>Para usarlo, descarga el prevalidador del año desde la <Ext href={DIAN_PREVALIDADORES}>página de prevalidadores de la DIAN</Ext> (es un Excel con macros para Windows), elige el formato y pega las filas. El prevalidador valida y genera sus propios XML.</>,
            ]}
          />

          <H3 id="xml">El XML</H3>
          <Steps
            items={[
              <>Corrige los <B>errores</B> del formato. Mientras tenga errores, el XML no se genera y la pantalla te dice cuáles son. Los avisos no lo impiden.</>,
              <>Pulsa <B>Generar XML</B> y elige si es una <B>inserción</B> (la primera vez que presentas ese formato del año) o un <B>reemplazo</B> (una corrección de algo ya presentado: mira <a href="#reemplazos" style={link}>reemplazos</a>).</>,
              <>Si ese año ya enviaste archivos de ese formato por fuera de FusionCRM, indica el número de envío con el que debe empezar. Si no, FusionCRM pone el siguiente.</>,
              <>Descarga el archivo. Si el formato tiene más de 5.000 registros, se parte en varios archivos de máximo 5.000, con números de envío seguidos, y se descargan juntos en un .zip.</>,
            ]}
          />
          <Bullets
            items={[
              <>El nombre del archivo es el que pide la DIAN, por ejemplo <B>Dmuisca_010100110202600000001.xml</B>: tipo de envío, formato, versión, año de envío y número de envío. No le cambies el nombre.</>,
              "Los números de envío van seguidos, sin saltos ni repetidos, por formato y año de envío, como exige la DIAN.",
              "Cada archivo generado queda guardado tal cual, con una foto de las filas y los terceros que llevaba, para poder explicar después lo que se reportó y hacer reemplazos. Lo puedes volver a descargar cuando quieras.",
              "Si un envío pasa de 10 archivos o de 50.000 registros, la pantalla te avisa que lo partas en varias solicitudes en MUISCA.",
            ]}
          />
        </section>

        <section id="muisca" className="mb-10">
          <H2>Presentar en MUISCA, paso a paso</H2>
          <P>
            Esto se hace en el portal de la DIAN, fuera de FusionCRM. Antes de empezar necesitas: el RUT de la empresa
            con la responsabilidad <B>14 (informante de exógena)</B>, el usuario de la empresa en los servicios en línea
            y la <B>firma electrónica</B> de quien firma (representante legal, contador o revisor fiscal autorizado).
          </P>
          <Steps
            items={[
              <>Entra a los servicios en línea de la DIAN con el usuario de la empresa y abre <B>Presentación de información por envío de archivos</B>.</>,
              <><B>Colocar archivos en su bandeja de entrada:</B> elige el formato y la versión, pulsa Examinar, escoge el XML que descargaste y pulsa Colocar. Repite con cada archivo.</>,
              <><B>Diligenciar solicitud de envío de archivos:</B> el año, el nombre del primer archivo, la cantidad de archivos y el total de registros. Una solicitud admite hasta 10 archivos o 50.000 registros.</>,
              <><B>Firmar</B> la solicitud con la firma electrónica y la clave que llega al correo registrado en el RUT.</>,
              <>Descarga el <B>acuse</B>: un PDF con la marca «RECIBIDO». Permite las ventanas emergentes del navegador para que se abra.</>,
              <>En <B>Consultar mis solicitudes</B> revisa el estado. Si sale «con error», abre el detalle, corrige en FusionCRM y genera de nuevo.</>,
            ]}
          />
          <Callout type="note" title="Solo cuenta lo aceptado y firmado">
            La obligación se cumple con los archivos recibidos y firmados. Guarda los XML y los acuses al menos cinco
            años. El portal suele ponerse lento cerca de los vencimientos: no lo dejes para el último día.
          </Callout>
          <P>
            La guía oficial y los cambios del portal los publica la DIAN en su página de{" "}
            <Ext href={DIAN_EXOGENA}>información exógena</Ext>.
          </P>
        </section>

        <section id="presentado" className="mb-10">
          <H2>Marcar como presentado y reemplazos</H2>
          <P>
            Cuando la DIAN reciba el archivo, vuelve a <B>Formatos</B> y pulsa <B>Marcar como presentado</B> en ese
            envío. El Resumen muestra el formato como presentado, con la fecha. Marcar no cambia tus documentos ni tus
            libros.
          </P>

          <H3 id="reemplazos">Corregir algo ya presentado: reemplazo</H3>
          <P>
            Si después de presentar encuentras un error (un tercero mal identificado, un valor que no iba), corrige en
            FusionCRM y genera de nuevo el XML del formato eligiendo <B>reemplazo</B>. Sale el formato completo, con un
            número de envío nuevo, para que lo subas a MUISCA como corrección. El envío anterior sigue guardado tal como
            lo presentaste.
          </P>

          <H3 id="anular">Anular un envío que no presentaste</H3>
          <Bullets
            items={[
              <>Un envío <B>generado</B> que no llegaste a presentar se puede <B>anular</B>, escribiendo el motivo.</>,
              "Si era el último envío de ese formato, su número queda libre para el siguiente. Si no, el número se queda usado, porque la DIAN no admite saltos.",
              <>Un envío <B>presentado</B> no se anula: se corrige con un reemplazo.</>,
            ]}
          />
        </section>

        <section id="anio-2026" className="mb-10">
          <H2>Año gravable 2026: provisional</H2>
          <P>
            La exógena del año gravable 2026 se presenta en 2027. Para ese año la DIAN ya publicó los cambios (por
            ejemplo, el 4 por mil pasa a reportarse en el 1001 con el banco como tercero, y el 1005 cambia de versión),
            pero todavía no ha publicado el <B>prevalidador 2026</B>, que normalmente sale entre febrero y marzo.
          </P>
          <Bullets
            items={[
              <>Mientras tanto, el año 2026 aparece marcado como <B>provisional</B>, con notas que explican qué falta confirmar.</>,
              "Ya lo puedes usar para revisar cifras y, sobre todo, para completar los datos de tus terceros con tiempo.",
              "Cuando la DIAN publique el prevalidador, actualizamos los formatos de 2026 y la marca desaparece. Genera los archivos para presentar después de eso.",
              "Las fechas de vencimiento de 2027 las fija el calendario tributario de ese año.",
            ]}
          />
          <P>
            El año gravable 2025 también está disponible, por si necesitas revisar lo presentado o hacer un reemplazo.
          </P>
        </section>

        <section id="roles" className="mb-10">
          <H2>Quién puede hacer qué</H2>
          <Table
            head={["Qué", "Propietario y contador", "Empleado", "Usuario de solo lectura"]}
            rows={[
              ["Ver el Resumen, los borradores, los terceros y los datos del año", "Sí", "No", "Sí"],
              ["Descargar el Excel y los XML ya generados", "Sí", "No", "Sí"],
              ["Corregir terceros, traer del CRM y aceptar propuestas de nombres", "Sí", "No", "No"],
              ["Escribir los datos del año (socios, 1004 y 1011)", "Sí", "No", "No"],
              ["Generar el XML, marcar como presentado y anular", "Sí", "No", "No"],
              ["Cambiar el mapeo en Ajustes", "Sí", "No", "No"],
            ]}
          />
          <P>
            Los roles se explican en <a href="/docs/settings#users" style={link}>Configuración → Usuarios</a>.
          </P>
        </section>

        <section id="api-y-mcp" className="mb-10">
          <H2>Por la API y un asistente</H2>
          <P>
            La exógena también se puede <B>consultar</B> desde una integración o un asistente de IA conectado por MCP,
            por ejemplo para revisar con tu contador qué va a reportarse. También se pueden <B>generar los XML</B>,
            descargarlos, marcarlos como presentados y anularlos. Corregir terceros se hace en la web, y presentar ante
            la DIAN lo haces tú en su portal.
          </P>
          <Table
            head={["Qué", "API", "Herramienta MCP"]}
            rows={[
              ["Resumen del año: filas, valor total, errores y avisos por formato, terceros incompletos y vencimiento", "GET /api/accounting/taxes/exogena/{año}/summary", "get_accounting_exogena_summary"],
              ["Borrador de un formato, con sus filas paginadas (buscar por tercero o ver solo las filas con problemas)", "GET /api/accounting/taxes/exogena/{año}/formats/{formato}", "get_accounting_exogena_format"],
              ["Generar los XML de un formato", "POST /api/accounting/taxes/exogena/{año}/formats/{formato}/files", "create_exogena_files"],
              ["Descargar un archivo generado", "GET /api/accounting/taxes/exogena/files/{id}/download", "download_exogena_file"],
            ]}
          />
          <P>
            Necesitan el módulo de contabilidad, un token con permisos de leer facturas y compras (y de escribirlas, para generar o marcar archivos), y que el token sea de
            una persona propietaria o contadora. El detalle está en la <a href="/docs/api" style={link}>referencia de la
            API</a> y en <a href="/docs/mcp" style={link}>las herramientas MCP</a>.
          </P>
        </section>

        <section id="faq" className="mb-10">
          <H2>Preguntas frecuentes</H2>
          <Faq q="¿FusionCRM presenta la exógena por mí?">
            No. Arma los archivos y te deja todo listo, pero subirlos y firmarlos en MUISCA lo hace una persona de tu
            empresa con la firma electrónica. La DIAN no tiene un servicio para recibirla desde otro programa.
          </Faq>
          <Faq q="¿Tengo que pasar el XML por el prevalidador?">
            No es obligatorio: MUISCA valida el archivo al recibirlo. Si prefieres validar con la herramienta oficial,
            descarga el Excel y pégalo en el prevalidador.
          </Faq>
          <Faq q="¿Por qué un cliente aparece como 222222222?">
            Porque se le facturó a consumidor final o la venta no tenía su identificación. En los formatos 1006 y 1007
            eso está permitido. Si sí tienes sus datos, complétalos en el contacto y vuelve a abrir el formato.
          </Faq>
          <Faq q="¿Por qué no puedo generar el XML?">
            Porque el formato tiene errores, por ejemplo un proveedor sin NIT en el 1005 o un tercero sin apellido.
            Filtra las filas con problemas en Formatos o abre Terceros por completar: ahí ves qué falta y dónde se
            arregla.
          </Faq>
          <Faq q="Corregí un contacto en el CRM. ¿Se actualiza la exógena?">
            Sí, al pulsar Traer del CRM en la pestaña Terceros por completar. Lo que corriges desde la exógena ya queda
            escrito en el contacto o la empresa.
          </Faq>
          <Faq q="No tengo la contabilidad encendida. ¿Me sirve?">
            Sí. Los formatos de ventas, compras, retenciones, cartera y cuentas por pagar salen de tus documentos. El
            1011 y el 1012 dependen más de los libros: revisa con tu contador cómo completarlos.
          </Faq>
          <Faq q="Un valor no me cuadra: ¿de dónde sale?">
            Abre la fila en Formatos: ves cada documento que forma el valor, con su número y su fecha. Si el documento
            está en el concepto equivocado, revisa el <a href="#mapeo" style={link}>mapeo</a> con tu contador.
          </Faq>
          <Faq q="¿Y la exógena de mi municipio (ICA)?">
            Es otra obligación, con otros formatos y plazos, y no está en FusionCRM. Esta página es sobre la exógena
            nacional que se presenta a la DIAN.
          </Faq>
          <Faq q="¿Y el certificado de ingresos y retenciones de mis empleados (2276)?">
            No está en el módulo, como tampoco la nómina. Tu contador lo prepara aparte.
          </Faq>
        </section>

        <DocNav
          prev={{ href: "/docs/contabilidad", title: "Contabilidad" }}
          next={{ href: "/docs/products", title: "Productos" }}
        />
      </article>

      <aside className="hidden xl:block w-56 flex-shrink-0">
        <TableOfContents items={toc} />
      </aside>
    </div>
  );
}
