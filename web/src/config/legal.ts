/**
 * datos legales del titular de la web (lssi-ce art. 10 y rgpd art. 13).
 *
 * todo lo que va entre corchetes es un dato de ejemplo PENDIENTE de rellenar:
 * se pinta resaltado en las paginas legales y el build avisa por consola mientras quede alguno.
 * no publiques la web con datos pendientes.
 */
export const legalConfig = {
  /** fecha de la ultima revision de los textos (aaaa-mm-dd) */
  updated: "2026-12-17",

  owner: {
    /** nombre y apellidos completos (autonomo) o razon social (sociedad) */
    name: "Sergio Estellés [segundo apellido]",
    tradeName: "Zoi Agency",
    nif: "[NIF]",
    address: "[Calle, número, código postal, municipio y provincia]",
    email: "[correo@tudominio.es]",
    phone: "+34 697 377 586",
    activity: "Consultoría de estrategia de contenidos y captación de clientes con YouTube",
    /**
     * solo si es una sociedad: "Registro Mercantil de [provincia], tomo X, folio X, hoja X".
     * dejalo en null si eres autonomo.
     */
    registry: null as string | null,
    /** municipio cuyos juzgados se fijan para los contratos con profesionales */
    jurisdiction: "[municipio del domicilio del titular]",
  },

  /**
   * proveedores que tratan datos por cuenta del titular (encargados del tratamiento).
   * revisalo si cambias de hosting, de correo o de herramienta de formularios.
   */
  processors: [
    {
      name: "[Proveedor de alojamiento web]",
      purpose:
        "Alojar la web y guardar los registros técnicos del servidor (dirección IP, fecha y página visitada).",
      location: "[País / Unión Europea]",
    },
    {
      name: "WhatsApp Ireland Ltd. (grupo Meta)",
      purpose: "Recibir y responder los mensajes que me envías por WhatsApp.",
      location:
        "Irlanda (UE). Puede transferir datos a EE. UU. bajo el Marco de Privacidad de Datos UE-EE. UU.",
    },
    {
      name: "Systeme.io",
      purpose: "Alojar el formulario de contacto y recibir los datos que escribes en él.",
      location: "Francia (UE) [confirmar en la política de privacidad de Systeme.io]",
    },
    {
      name: "[Proveedor de correo electrónico]",
      purpose: "Enviar y recibir correos con clientes y personas interesadas.",
      location: "[País / Unión Europea]",
    },
    {
      name: "[Asesoría fiscal y contable]",
      purpose: "Llevar la facturación y las obligaciones fiscales (solo datos de clientes).",
      location: "España",
    },
  ],
} as const;

/** un dato es de ejemplo mientras siga entre corchetes */
export const isPending = (value: string): boolean => /\[[^\]]+\]/.test(value);

/** lista de campos aun pendientes, para avisar en el build */
export function pendingLegalFields(): string[] {
  const pending: string[] = [];
  for (const [key, value] of Object.entries(legalConfig.owner)) {
    if (typeof value === "string" && isPending(value)) pending.push(`owner.${key}`);
  }
  legalConfig.processors.forEach((p, i) => {
    if (isPending(p.name) || isPending(p.location)) pending.push(`processors[${i}]`);
  });
  return pending;
}

/** "17 de diciembre de 2026" */
export const formatLegalDate = (iso: string): string =>
  new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${iso}T12:00:00`),
  );
