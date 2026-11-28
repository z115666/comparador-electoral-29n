/**
 * Base de datos estructurada — Comparador Electoral 29N (España 2026)
 * Formato JSON limpio y fácilmente ampliable.
 * Todas las propuestas se presentan con tono estrictamente neutral y periodístico,
 * atribuidas a los programas electorales y declaraciones públicas de cada formación.
 */
window.ELECTORAL_DATA = {
  meta: {
    title: "Comparador Electoral 29N (España 2026)",
    electionDate: "29 de noviembre de 2026",
    lastUpdated: "27 de noviembre de 2026",
    disclaimer:
      "Información elaborada con fines estrictamente informativos y neutrales a partir de los programas electorales y documentos marco públicos de cada formación para las elecciones generales del 29N de 2026."
  },

  categories: [
    { id: "vivienda", name: "Vivienda y Alquiler", shortName: "Vivienda", icon: "home" },
    { id: "empleo", name: "Empleo, Salarios y Jornada Laboral", shortName: "Empleo y Jornada", icon: "briefcase" },
    { id: "economia", name: "Economía e Impuestos", shortName: "Economía e Impuestos", icon: "landmark" },
    { id: "pensiones", name: "Pensiones y Protección Social", shortName: "Pensiones", icon: "shield-check" },
    { id: "sanidad", name: "Sanidad y Salud Mental", shortName: "Sanidad", icon: "heart-pulse" },
    { id: "educacion", name: "Educación y Ciencia", shortName: "Educación y Ciencia", icon: "graduation-cap" },
    { id: "inmigracion", name: "Inmigración y Fronteras", shortName: "Inmigración", icon: "globe" },
    { id: "clima", name: "Clima, Energía y Medio Ambiente", shortName: "Clima y Energía", icon: "leaf" },
    { id: "territorial", name: "Modelo Territorial y Regeneración Democrática", shortName: "Modelo Territorial", icon: "scale" },
    { id: "exterior", name: "Política Exterior, Defensa y UE", shortName: "Exterior y Defensa", icon: "compass" }
  ],

  scopes: {
    estatal: { label: "Ámbito estatal", shortLabel: "Estatal" },
    autonomico: { label: "Autonómico con representación", shortLabel: "Autonómico" },
    extraparlamentario: { label: "Sin representación en el Congreso", shortLabel: "Extraparlamentario" }
  },

  // Sinónimos semánticos para el Buscador Global ("¿Qué dice cada partido?")
  topicSynonyms: {
    toros: ["toros", "tauromaquia", "taurino", "taurina", "festejos taurinos", "animal"],
    tauromaquia: ["tauromaquia", "toros", "taurino", "taurina", "animal"],
    feminismo: ["feminismo", "feminista", "igualdad", "violencia de genero", "violencia machista", "brecha salarial", "conciliacion", "cuidados", "coeducacion", "mujer", "mujeres"],
    igualdad: ["igualdad", "feminismo", "brecha salarial", "violencia de genero", "conciliacion", "mujeres"],
    okupacion: ["ocupacion", "okupacion", "okupa", "okupas", "desalojo", "desalojos", "allanamiento", "usurpacion"],
    okupas: ["ocupacion", "okupacion", "okupa", "okupas", "desalojo", "desalojos"],
    luz: ["luz", "electrica", "energia", "energetica", "nuclear", "renovables"],
    energia: ["energia", "energetica", "electrica", "nuclear", "renovables", "luz"],
    campo: ["campo", "agrario", "agricultura", "ganaderia", "pesca", "sector primario", "rural", "agua", "hidraulica"],
    corrupcion: ["corrupcion", "anticorrupcion", "aforamientos", "asesores", "puertas giratorias", "transparencia", "malversacion"],
    lenguas: ["lengua", "lenguas", "catalan", "euskera", "gallego", "valenciano", "espanol", "cooficiales"],
    impuestos: ["impuestos", "irpf", "iva", "sociedades", "fiscal", "fiscalidad", "tributos", "patrimonio", "sucesiones"]
  },

  // Posturas transversales documentadas para debates frecuentes (buscables junto a las 10 temáticas)
  transversalStances: [
    {
      topic: "Tauromaquia y Bienestar Animal",
      keywords: ["toros", "tauromaquia", "taurino", "bienestar animal", "caza", "animales"],
      stances: {
        pp: "Defiende la tauromaquia como patrimonio cultural de España y apoya el mantenimiento de la actividad cinegética y ganadera en el medio rural.",
        psoe: "Mantiene el marco legal de protección animal sin prohibir la tauromaquia a nivel estatal, dejándola a la regulación y sensibilidad de cada territorio.",
        vox: "Defiende activamente la tauromaquia, la caza y las tradiciones rurales, proponiendo protegerlas frente a restricciones normativas y derogar la Ley de Bienestar Animal.",
        "frente-amplio": "Propone retirar subvenciones públicas a la tauromaquia, eliminar su consideración como patrimonio cultural protegido y ampliar la Ley de Protección Animal incluyendo a los perros de caza.",
        podemos: "Propone la abolición progresiva de la tauromaquia, el fin de toda financiación pública a festejos taurinos y el endurecimiento de penas por maltrato animal.",
        erc: "Defiende el fin de la tauromaquia y la protección integral de los derechos de los animales en el ámbito estatal y autonómico.",
        junts: "Defiende las competencias autonómicas en materia de regulación de festejos y protección animal en Cataluña.",
        "eh-bildu": "Se opone a la financiación pública de la tauromaquia y defiende políticas avanzadas de bienestar y protección animal.",
        pnv: "Plantea el respeto a las competencias autonómicas y municipales en la regulación de espectáculos taurinos y bienestar animal.",
        bng: "Propone la supresión de ayudas públicas a la tauromaquia y el impulso a leyes de protección animal compatibles con el medio rural gallego.",
        compromis: "Aboga por retirar fondos públicos a espectáculos taurinos y reforzar la legislación de bienestar y protección animal.",
        cca: "Recuerda que en Canarias las corridas de toros están prohibidas desde 1991 y defiende el respeto a la normativa autonómica de protección animal.",
        d21: "No plantea prohibiciones estatales generales; aboga por reducir subvenciones discrecionales y aplicar criterios técnicos en bienestar animal.",
        plib: "Rechaza cualquier subvención pública a la tauromaquia (como a cualquier actividad privada) bajo el principio de no intervención estatal.",
        salf: "Defiende las tradiciones rurales, la caza y la tauromaquia frente a las regulaciones animalistas y ecologistas restrictivas.",
        pacma: "Su eje central es la abolición inmediata por ley de la tauromaquia, los festejos populares con animales, la caza deportiva y las macrogranjas.",
        "frente-obrero": "Prioriza la agenda socioeconómica y obrera; rechaza las agendas animalistas que considera desligadas de las necesidades materiales del mundo rural."
      }
    },
    {
      topic: "Feminismo, Igualdad y Conciliación",
      keywords: ["feminismo", "igualdad", "mujer", "mujeres", "brecha salarial", "violencia de genero", "conciliacion", "cuidados"],
      stances: {
        pp: "Defiende la igualdad de oportunidades entre mujeres y hombres, medidas de conciliación y corresponsabilidad, y la lucha contra la violencia machista con revisión de leyes que considera ideológicas.",
        psoe: "Impulsa una agenda feminista centrada en la igualdad retributiva, la ampliación de permisos de cuidados, la abolición de la prostitución y el refuerzo del Pacto de Estado contra la Violencia de Género.",
        vox: "Propone derogar la Ley de Violencia de Género para sustituirla por una Ley de Violencia Intrafamiliar y eliminar el Ministerio de Igualdad y subvenciones a asociaciones feministas.",
        "frente-amplio": "Sitúa el feminismo como eje transversal: ampliación de permisos remunerados de cuidados, reducción de la brecha salarial, coeducación y refuerzo de recursos contra violencias machistas.",
        podemos: "Defiende el feminismo institucional e interseccional, blindaje de la Ley del 'Solo sí es sí', inversión reforzada contra violencias machistas y derechos plenos de mujeres migrantes y LGTBI.",
        erc: "Promueve políticas feministas públicas, derecho efectivo al aborto en la sanidad pública, conciliación y erradicación de la brecha salarial.",
        junts: "Defiende la igualdad efectiva de oportunidades, el liderazgo femenino en la empresa y la lucha contra las violencias machistas desde competencias propias.",
        "eh-bildu": "Plantea un sistema público comunitario de cuidados para redistribuir el trabajo feminizado, igualdad salarial y políticas feministas soberanistas.",
        pnv: "Apoya políticas de igualdad institucional, conciliación laboral y familiar, y lucha contra la violencia machista en el marco vasco.",
        bng: "Defiende políticas feministas, recursos públicos suficientes contra la violencia machista y medidas contra la precariedad laboral femenina en Galicia.",
        compromis: "Impulsa la coeducación, la igualdad salarial, la ampliación de servicios públicos de cuidados y la protección frente a la violencia de género.",
        cca: "Respalda el Pacto de Estado contra la Violencia de Género, medidas de conciliación y el impulso al empleo femenino en Canarias.",
        d21: "Defiende una igualdad pragmática basada en el mérito, la corresponsabilidad real, el apoyo a la maternidad/paternidad y la eficacia judicial contra la violencia machista.",
        plib: "Defiende la igualdad estricta ante la ley sin cuotas obligatorias ni discriminación positiva estatal, y la supresión de subvenciones a entidades ideológicas.",
        salf: "Propone sustituir la legislación específica de violencia de género por endurecimiento penal general contra cualquier agresor y eliminar el Ministerio de Igualdad.",
        pacma: "Defiende la igualdad de derechos entre mujeres y hombres y la protección frente a la violencia machista desde una perspectiva de justicia social.",
        "frente-obrero": "Rechaza el feminismo institucional actual y plantea la igualdad de la mujer trabajadora exclusivamente desde la lucha de clases y la mejora salarial."
      }
    }
  ],

  parties: [
    // ========================
    // PARTIDOS ESTATALES
    // ========================
    {
      id: "pp",
      siglas: "PP",
      nombre: "Partido Popular",
      scope: "estatal",
      color: "#0055A5",
      candidato: "Alberto Núñez Feijóo",
      lemaPrograma: "Reconstrucción Nacional",
      ideologia: "Centroderecha conservador y liberal-reformista, defensor de la economía de mercado, la bajada fiscal y la unidad constitucional del Estado.",
      pdfUrl: "https://www.pp.es/wp-content/uploads/2026/11/LA-RECONSTRUCCION-NACIONAL.pdf",
      proposals: {
        vivienda: [
          "Derogar la Ley de Vivienda actual, eliminando las zonas tensionadas y el índice de referencia de precios del alquiler.",
          "Impulsar la construcción de un millón de viviendas en la legislatura mediante una nueva Ley del Suelo y movilización de suelo público y privado.",
          "Rebajar del 10% al 4% el IVA en la compra de primera vivienda para menores de 40 años.",
          "Desalojos exprés en un máximo de 48 horas por orden judicial frente a la ocupación ilegal y prohibición del empadronamiento de ocupantes."
        ],
        empleo: [
          "Incentivar la contratación indefinida y el emprendimiento mediante bonificaciones a las cotizaciones sociales para pymes y autónomos.",
          "Mantener la negociación colectiva sectorial para posibles ajustes de jornada laboral, rechazando reducciones impuestas por decreto.",
          "Reforzar la Formación Profesional dual y vincular las políticas activas de empleo con la demanda real de las empresas."
        ],
        economia: [
          "Bajada generalizada de impuestos orientada a rentas medias y bajas, incluyendo deflactación del IRPF.",
          "Auditoría integral del gasto público y simplificación administrativa para reducir trabas burocráticas a empresas y autónomos.",
          "Supresión de gravámenes extraordinarios a sectores estratégicos para atraer inversión privada."
        ],
        pensiones: [
          "Garantizar la sostenibilidad financiera del sistema público de pensiones mediante el crecimiento económico y la creación de empleo.",
          "Preservar el poder adquisitivo de los pensionistas con eficiencia en la gestión del gasto público.",
          "Fomentar incentivos fiscales al ahorro privado complementario y planes de pensiones de empleo."
        ],
        sanidad: [
          "Plan de choque contra las listas de espera reforzando la colaboración público-privada y ampliando conciertos sanitarios.",
          "Incentivos retributivos y laborales para fidelizar profesionales sanitarios y cubrir el déficit de especialistas en Atención Primaria.",
          "Refuerzo de recursos en salud mental en coordinación con las comunidades autónomas."
        ],
        educacion: [
          "Garantizar la libertad de elección de centro por parte de las familias, respaldando la red pública y la concertada.",
          "Estándares curriculares comunes en toda España basados en el mérito, el esfuerzo y la evaluación objetiva.",
          "Impulso a la transferencia tecnológica entre universidades, centros de investigación y tejido productivo."
        ],
        inmigracion: [
          "Gestión ordenada de flujos migratorios mediante cupos anuales vinculados al mercado laboral y condicionados al desempleo sectorial.",
          "Refuerzo del control fronterizo, lucha contra las mafias y acuerdos de cooperación con países de origen.",
          "Exigencia de integración legal y cumplimiento de la normativa vigente para el acceso a permisos de residencia."
        ],
        clima: [
          "Transición energética equilibrada que compatibilice la descarbonización con la competitividad industrial y agraria.",
          "Alargar la vida útil de las centrales nucleares existentes en lugar de proceder a su cierre programado.",
          "Flexibilizar normativas medioambientales que afecten al sector primario y promover la gestión hidráulica nacional."
        ],
        territorial: [
          "Defensa de la igualdad entre españoles y de un sistema de financiación autonómica multilateral en el Consejo de Política Fiscal y Financiera.",
          "Reforma de la elección del CGPJ para reforzar la independencia judicial y renovación de los órganos constitucionales.",
          "Reducción de cargos de libre designación y mayor transparencia en la contratación pública."
        ],
        exterior: [
          "Cumplimiento de los compromisos de España con la OTAN, aumentando progresivamente el gasto en defensa hacia los objetivos aliados.",
          "Refuerzo de la industria militar española y de la posición de España en la Unión Europea y el eje transatlántico.",
          "Política exterior enfocada en la cooperación con Iberoamérica y la estabilidad del Mediterráneo."
        ]
      }
    },
    {
      id: "psoe",
      siglas: "PSOE",
      nombre: "Partido Socialista Obrero Español",
      scope: "estatal",
      color: "#E30613",
      candidato: "Pedro Sánchez",
      lemaPrograma: "La fuerza de seguir avanzando",
      ideologia: "Socialdemocracia de centroizquierda, orientada al refuerzo del Estado del bienestar, la fiscalidad progresiva y la integración europea.",
      pdfUrl: "https://lafuerzadelagente.es/programa/PROGRAMA_PSOE_29N26.pdf",
      proposals: {
        vivienda: [
          "Destinar el equivalente al 1% del PIB anual a políticas públicas y construcción de vivienda social y asequible.",
          "Crear un parque público estatal de 100.000 viviendas en alquiler asequible.",
          "Mantener y reforzar la limitación de precios en zonas tensionadas e implantar un impuesto progresivo a grandes tenedores sobre viviendas vacías.",
          "Préstamos ICO sin intereses de hasta 50.000 euros para la entrada de primera vivienda para jóvenes (programa TUCASA)."
        ],
        empleo: [
          "Consolidar el crecimiento del Salario Mínimo Interprofesional (SMI) para mantenerlo en al menos el 60% del salario medio.",
          "Avanzar mediante diálogo social en la reducción progresiva de la jornada laboral hacia las 37,5 horas semanales.",
          "Mantener la reforma laboral de estabilidad en la contratación y modernizar los servicios públicos de empleo."
        ],
        economia: [
          "Profundizar en la fiscalidad progresiva manteniendo gravámenes sobre grandes fortunas, banca, energéticas y grandes tenedores inmobiliarios.",
          "Utilizar los fondos europeos y la inversión pública para reindustrializar sectores estratégicos y digitales.",
          "Alivios fiscales selectivos para pymes y autónomos vinculados a la digitalización y creación de empleo estable."
        ],
        pensiones: [
          "Blindar en la Constitución española la revalorización anual de las pensiones conforme al IPC real.",
          "Reforzar los ingresos de la Seguridad Social mediante cotizaciones de empleo de calidad y transferencias del Estado.",
          "Mejorar las pensiones mínimas y no contributivas, ampliando el alcance del Ingreso Mínimo Vital."
        ],
        sanidad: [
          "Defender la gestión pública directa del Sistema Nacional de Salud y limitar la derivación sistemática a centros privados.",
          "Aumentar la inversión en Atención Primaria para reducir listas de espera y ampliar plantillas médicas y de enfermería.",
          "Impulsar la Estrategia Estatal de Salud Mental con más plazas de psicología clínica en la red pública."
        ],
        educacion: [
          "Reforzar la escuela pública desde la etapa 0-3 años, ampliando plazas gratuitas y becas al estudio.",
          "Expandir la Formación Profesional pública y modernizar la dotación digital de los centros.",
          "Aumentar la financiación estable para universidades públicas e I+D+i."
        ],
        inmigracion: [
          "Promover vías de inmigración legal y ordenada vinculadas a las necesidades del mercado de trabajo.",
          "Agilizar la homologación de títulos extranjeros para facilitar la inserción laboral de migrantes cualificados.",
          "Políticas de integración social y cooperación europea en la gestión compartida de flujos migratorios."
        ],
        clima: [
          "Cumplir los compromisos de descarbonización de la UE mediante el despliegue de energías renovables e hidrógeno verde.",
          "Mantener el calendario de cierre de las centrales nucleares, rechazando su prórroga.",
          "Impulsar la electrificación del transporte, el ferrocarril y la protección de ecosistemas y biodiversidad."
        ],
        territorial: [
          "Consolidar el Estado autonómico mediante cogobernanza, diálogo institucional y reforma del sistema de financiación autonómica.",
          "Medidas de regeneración democrática centradas en la transparencia de medios, lucha contra la desinformación y rendición de cuentas.",
          "Reconocimiento de la pluralidad lingüística y cultural del Estado en las instituciones."
        ],
        exterior: [
          "Defender el multilateralismo, la autonomía estratégica europea y el papel activo de España en la UE y la OTAN.",
          "Incremento gradual del presupuesto en defensa vinculado a capacidades europeas y misiones de paz.",
          "Política exterior basada en el derecho internacional, los derechos humanos y la cooperación al desarrollo."
        ]
      }
    },
    {
      id: "vox",
      siglas: "Vox",
      nombre: "Vox",
      scope: "estatal",
      color: "#63BE21",
      candidato: "Santiago Abascal",
      lemaPrograma: "Es sentido común",
      ideologia: "Derecha conservadora y soberanista, defensora de rebajas fiscales drásticas, control estricto de fronteras y centralización de competencias.",
      pdfUrl: "https://www.voxespana.es/wp-content/uploads/2026/11/Programa-completo-A5-1.pdf",
      proposals: {
        vivienda: [
          "Derogar la Ley de Vivienda y reformar radicalmente la Ley del Suelo para liberalizar todo el terreno que no esté protegido.",
          "Reducir impuestos y trabas burocráticas ligados a la construcción y compraventa de vivienda.",
          "Aplicar el principio de prioridad nacional para ciudadanos españoles en el acceso a vivienda protegida y ayudas al alquiler."
        ],
        empleo: [
          "Cuota cero para autónomos cuyos ingresos no superen el SMI y cuotas progresivas a partir de ese umbral.",
          "Flexibilización del mercado laboral y reducción de cotizaciones empresariales para incentivar la contratación.",
          "Eliminación de subvenciones a sindicatos y patronales, financiándose exclusivamente por cuotas de afiliados."
        ],
        economia: [
          "Rebaja drástica y simplificación del IRPF con fuertes deducciones por número de hijos y apoyo a la familia.",
          "Reducción del IVA en productos esenciales y de primera necesidad, así como bajada del Impuesto de Sociedades.",
          "Recorte sustancial del gasto político, administraciones duplicadas y subvenciones ideológicas."
        ],
        pensiones: [
          "Vincular la viabilidad a largo plazo de las pensiones a un plan nacional de fomento de la natalidad y apoyo a la familia.",
          "Separar los gastos impropios de la Seguridad Social y redirigir el ahorro en gasto político al sistema de pensiones.",
          "Garantizar la protección de los pensionistas que han cotizado durante su vida laboral."
        ],
        sanidad: [
          "Recuperar una coordinación estatal única de la sanidad con tarjeta sanitaria común y ampliación de conciertos privados contra listas de espera.",
          "Mejorar condiciones laborales de sanitarios, facilitar el retorno de profesionales emigrados y crear una Red Nacional de Oncología.",
          "Limitar la asistencia sanitaria gratuita a extranjeros en situación irregular estrictamente a urgencias vitales."
        ],
        educacion: [
          "Currículo escolar común en toda España, implantación de reválidas y una prueba de acceso a la universidad (EVAU) única nacional.",
          "Garantizar la enseñanza en español en todo el territorio y implantar el cheque escolar para la libre elección de centro.",
          "Refuerzo de la autoridad docente y del mérito académico en todos los niveles educativos."
        ],
        inmigracion: [
          "Prohibición de regularizaciones masivas y endurecimiento de los requisitos para obtener la nacionalidad española.",
          "Política de remigración y deportación inmediata de inmigrantes en situación irregular o condenados por delitos.",
          "Refuerzo militar y policial de las fronteras terrestres y marítimas, especialmente en Ceuta, Melilla y Canarias."
        ],
        clima: [
          "Revisión y derogación de normativas climáticas europeas del Pacto Verde que consideren perjudiciales para la industria y el campo.",
          "Prolongar la vida útil de las centrales nucleares y explorar recursos energéticos propios para garantizar soberanía energética.",
          "Flexibilizar las restricciones a vehículos de combustión y aprobar un Plan Hidrológico Nacional con interconexión de cuencas."
        ],
        territorial: [
          "Devolución al Estado central de competencias clave como sanidad, educación, justicia y seguridad ciudadana.",
          "Reducción del número de diputados, eliminación de organismos autonómicos duplicados y prohibición de partidos separatistas.",
          "Elección directa de los vocales judiciales por jueces y magistrados para despolitizar la justicia."
        ],
        exterior: [
          "Aumento del gasto militar y modernización de las Fuerzas Armadas en línea con los compromisos de capacidades de la OTAN.",
          "Defensa de la soberanía nacional frente a cesiones competenciales a Bruselas, abogando por una Europa de naciones soberanas.",
          "Prioridad estratégica en la protección de Ceuta y Melilla y fortalecimiento de vínculos con la Iberosfera."
        ]
      }
    },
    {
      id: "frente-amplio",
      siglas: "Frente Amplio",
      nombre: "Frente Amplio (Sumar, IU, Más Madrid, Comuns)",
      scope: "estatal",
      color: "#E51C55",
      candidato: "Ada Colau",
      lemaPrograma: "Un programa como una casa",
      ideologia: "Coalición de izquierda plurinacional y ecosocialista centrada en el derecho a la vivienda, la reducción de jornada y la transición ecológica.",
      pdfUrl: "https://frenteamplio.info/pdf/ProgramaFrenteAmplio.pdf",
      proposals: {
        vivienda: [
          "Destinar el 1% del PIB anual para construir un parque público de 1,5 millones de viviendas en alquiler asequible en 12 años (20% del parque en 2035).",
          "Blindar el derecho a la vivienda en el artículo 47 de la Constitución y topar los alquileres al 25% de los ingresos del hogar.",
          "Expropiación progresiva del stock de grandes tenedores corporativos (desde 1.000 viviendas), freno a pisos turísticos y contratos indefinidos por defecto."
        ],
        empleo: [
          "Avanzar progresivamente hacia la jornada laboral máxima de 32 horas semanales sin reducción salarial, con paso inmediato a las 37,5 horas.",
          "Reforzar el Salario Mínimo Interprofesional, endurecer el despido improcedente y ampliar los derechos de conciliación y cuidados.",
          "Participación de los trabajadores en los consejos de administración de grandes empresas."
        ],
        economia: [
          "Reforma fiscal progresiva con impuesto permanente a grandes fortunas, mayores tipos al capital y fin de privilegios fiscales a SOCIMI.",
          "Fiscalidad verde progresiva que grave a grandes contaminadores y financie ayudas de transición a familias vulnerables.",
          "Banca pública de inversión para financiar vivienda social, reindustrialización verde y pymes."
        ],
        pensiones: [
          "Mantener la revalorización de las pensiones con el IPC y elevar de forma sustancial las pensiones mínimas y de viudedad.",
          "Prestación universal por crianza para reducir la pobreza infantil y refuerzo del sistema público de dependencia.",
          "Destope de las cotizaciones máximas para fortalecer los ingresos de la Seguridad Social."
        ],
        sanidad: [
          "Establecer por ley la gestión pública directa como vía general del Sistema Nacional de Salud y derogar la Ley 15/97.",
          "Acotar cualquier gestión indirecta a supuestos estrictamente excepcionales y reducir listas de espera con refuerzo de plantillas.",
          "Ampliar la cartera pública en salud mental, bucodental y atención primaria."
        ],
        educacion: [
          "Incrementar de forma sostenida la inversión en educación pública para equipararla a la media europea.",
          "Universalizar la educación pública gratuita de 0 a 3 años y reforzar la inclusión educativa y bajada de ratios.",
          "Estabilizar la carrera investigadora y aumentar la inversión pública en ciencia e innovación."
        ],
        inmigracion: [
          "Garantizar derechos sociales universales con independencia de la situación administrativa y rechazar discursos xenófobos.",
          "Reformar la Ley de Extranjería para agilizar permisos de trabajo, residencia y reconocimiento de títulos.",
          "Política migratoria basada en derechos humanos, vías legales seguras y cooperación al desarrollo."
        ],
        clima: [
          "Transición hacia un sistema energético 100% renovable, manteniendo la oposición explícita a la energía nuclear.",
          "Descarbonización industrial, impulso al transporte público ferroviario y planes de adaptación frente a olas de calor y sequía.",
          "Protección reforzada de parques nacionales, acuíferos y soberanía alimentaria sostenible."
        ],
        territorial: [
          "Reconocimiento del carácter plurinacional del Estado, fomento de las lenguas cooficiales y diálogo bilateral con los territorios.",
          "Reforma del sistema de financiación autonómica con criterios de equidad social y suficiencia financiera.",
          "Democratización de instituciones, mayor control contra puertas giratorias y reforma electoral más proporcional."
        ],
        exterior: [
          "Austeridad y máxima transparencia en el gasto militar, publicando el presupuesto real de defensa sin partidas opacas.",
          "Reconvertir progresivamente la industria militar hacia sectores productivos civiles y ecológicos, redirigiendo fondos a gasto social.",
          "Política exterior comprometida con la paz, el derecho internacional humanitario y la solidaridad europea."
        ]
      }
    },
    {
      id: "podemos",
      siglas: "Podemos",
      nombre: "Podemos",
      scope: "estatal",
      color: "#6B2D8F",
      candidato: "Irene Montero",
      lemaPrograma: "Así de básico: paz, casa y trabajo",
      ideologia: "Izquierda transformadora e intervencionista, enfocada en la regulación directa de precios, la ampliación del sector público y el antimilitarismo.",
      pdfUrl: "https://podemos.info/wp-content/uploads/2026/11/29N-programa-Podemos.-Paz-casa-y-trabajo.pdf",
      proposals: {
        vivienda: [
          "Bajada obligatoria por ley del 40% en los precios de los alquileres, aplicable a contratos nuevos y vigentes.",
          "Expropiación del uso de viviendas de grandes propietarios a partir del inmueble número 11 y contratos indefinidos por defecto.",
          "Prohibir durante cuatro años la compra de vivienda que no sea para residencia habitual o segunda residencia propia y erradicar desahucios sin alternativa."
        ],
        empleo: [
          "Reducir la jornada laboral a 30 horas semanales por ley sin reducción de salario.",
          "Subir el Salario Mínimo Interprofesional hasta los 1.800 euros mensuales.",
          "Recuperar las indemnizaciones por despido anteriores a 2012 y prohibir la subcontratación de actividades principales."
        ],
        economia: [
          "Intervención pública en sectores estratégicos: crear una banca pública, una distribuidora pública de alimentos y controlar márgenes abusivos.",
          "Aumentar el Impuesto de Sociedades a grandes corporaciones, gravar beneficios extraordinarios y reforzar el impuesto a las grandes fortunas.",
          "Eliminar beneficios fiscales a fondos de inversión inmobiliaria y rentas altas."
        ],
        pensiones: [
          "Garantizar por ley que ninguna pensión quede por debajo del salario mínimo y mantener la revalorización por encima del IPC.",
          "Restablecer la edad ordinaria de jubilación a los 65 años y facilitar jubilaciones anticipadas en profesiones penosas.",
          "Renta garantizada universal para erradicar la pobreza severa y ampliar permisos de cuidados remunerados."
        ],
        sanidad: [
          "Prohibir por ley la externalización y privatización sanitaria, revirtiendo a gestión pública directa los contratos al vencer.",
          "Blindar al menos el 25% del presupuesto sanitario para Atención Primaria y garantizar cita médica en un máximo de 48 horas hábiles.",
          "Incluir gratuitamente salud bucodental, oftalmológica, auditiva y atención psicológica universal."
        ],
        educacion: [
          "Blindar la financiación de la educación pública, gratuidad total de etapas y material escolar, y plan contra la segregación.",
          "Retirar conciertos públicos a centros privados que segreguen por sexo o por nivel socioeconómico.",
          "Gratuidad de las matrículas universitarias y mejora salarial para personal docente e investigador."
        ],
        inmigracion: [
          "Aprobar una Ley contra el Racismo estructural elaborada junto a colectivos migrantes y racializados.",
          "Regularización extraordinaria de personas migrantes en situación administrativa irregular.",
          "Cierre definitivo de los Centros de Internamiento de Extranjeros (CIE) y habilitación de vías legales y seguras."
        ],
        clima: [
          "Crear una Empresa Pública de Energía, adquirir una participación mayoritaria estatal en Repsol y fijar topes a los precios energéticos.",
          "Hacer gratuito todo el transporte público de viajeros para reducir el uso del coche privado y las emisiones.",
          "Acelerar el cierre de centrales nucleares y prohibir nuevos proyectos de combustibles fósiles."
        ],
        territorial: [
          "Defensa de un modelo plurinacional y republicano que reconozca el derecho a decidir mediante cauces democráticos.",
          "Reforma profunda del Poder Judicial y eliminación de aforamientos para cargos públicos.",
          "Democracia participativa con referéndums vinculantes y control estricto de lobbies."
        ],
        exterior: [
          "Plantear la salida de España de la OTAN y rechazar cualquier compromiso de aumento del gasto militar.",
          "Desmantelar bases militares extranjeras en territorio español y paralizar la compraventa de armamento.",
          "Política exterior pacifista, de no alineamiento militar y defensa activa de los derechos humanos."
        ]
      }
    },

    // ========================
    // PARTIDOS AUTONÓMICOS
    // ========================
    {
      id: "erc",
      siglas: "ERC",
      nombre: "Esquerra Republicana de Catalunya",
      scope: "autonomico",
      color: "#FFB232",
      candidato: "Gabriel Rufián",
      lemaPrograma: "Defensem Catalunya, avancem en drets",
      ideologia: "Izquierda republicana e independentista catalana, partidaria de la negociación política con el Estado y de políticas sociales progresistas.",
      pdfUrl: "https://esquerrarepublicana.cat/documents/e2026-programa.pdf",
      proposals: {
        vivienda: [
          "Consolidar y ampliar la regulación de precios del alquiler en zonas tensionadas con competencias plenas para Cataluña.",
          "Incrementar el parque público de alquiler social y gravar las viviendas vacías de bancos y fondos.",
          "Proteger a inquilinos frente a alquileres de temporada y turísticos fraudulentos."
        ],
        empleo: [
          "Apoyo a la reducción progresiva de la jornada laboral sin pérdida salarial y subida del SMI adaptada al coste de vida.",
          "Traspaso íntegro de la inspección de trabajo y políticas activas de empleo a la Generalitat.",
          "Refuerzo de los derechos laborales y lucha contra la precariedad juvenil."
        ],
        economia: [
          "Implementar un modelo de financiación singular para Cataluña con recaudación y gestión propia de impuestos para reducir el déficit fiscal.",
          "Fiscalidad progresiva sobre grandes patrimonios y beneficios corporativos.",
          "Ejecución íntegra de inversiones estatales pendientes en infraestructuras catalanas como Rodalies."
        ],
        pensiones: [
          "Revalorización garantizada de las pensiones con el IPC y aumento de las pensiones mínimas.",
          "Complementos autonómicos para pensionistas con rentas bajas y refuerzo de la dependencia.",
          "Defensa de un sistema público de pensiones solidario y suficiente."
        ],
        sanidad: [
          "Mayor financiación estatal para el sistema público de salud catalán y refuerzo de la atención primaria.",
          "Ampliación de recursos en salud mental y reducción de listas de espera mediante gestión pública.",
          "Blindaje competencial de la sanidad frente a intentos de recentralización."
        ],
        educacion: [
          "Defensa del modelo de escuela catalana, inmersión lingüística y financiación suficiente para la educación pública.",
          "Gratuidad progresiva de la etapa 0-3 años y aumento de becas universitarias.",
          "Impulso a la investigación científica y atracción de talento en universidades catalanas."
        ],
        inmigracion: [
          "Políticas de acogida, integración lingüística y derechos sociales para personas migrantes.",
          "Traspaso de competencias de gestión y permisos laborales para adecuar la acogida al tejido catalán.",
          "Cierre de los CIE y enfoque de derechos humanos en la frontera sur."
        ],
        clima: [
          "Acelerar las energías renovables con participación ciudadana y transición energética justa.",
          "Oposición a la prórroga nuclear y medidas contra la sequía con desalinizadoras y reutilización hídrica.",
          "Mejora integral del transporte ferroviario de cercanías y regional."
        ],
        territorial: [
          "Profundizar en la vía de negociación política para un referéndum de autodeterminación pactado y aplicación plena de la amnistía.",
          "Defensa del catalán en instituciones estatales y europeas.",
          "Regeneración democrática con supresión de privilegios institucionales y transparencia."
        ],
        exterior: [
          "Oficialidad del catalán en la Unión Europea y mayor representación directa de Cataluña en organismos comunitarios.",
          "Contención del gasto militar y apuesta por la diplomacia, la paz y el derecho internacional.",
          "Cooperación mediterránea y defensa de derechos humanos a nivel internacional."
        ]
      }
    },
    {
      id: "junts",
      siglas: "Junts",
      nombre: "Junts per Catalunya",
      scope: "autonomico",
      color: "#00C3B2",
      candidato: "Míriam Nogueras",
      lemaPrograma: "Catalunya primer",
      ideologia: "Independentismo catalán transversal de perfil económico liberal-pragmático, centrado en el autogobierno pleno, el alivio fiscal y la seguridad.",
      pdfUrl: "https://www.tualcentre.cat/app/uploads/2026/11/PROGRAMA-ELECTORAL_JUNTS_29N.pdf",
      proposals: {
        vivienda: [
          "Seguridad jurídica para propietarios y medidas rápidas contra la ocupación ilegal de viviendas.",
          "Incentivos fiscales a la rehabilitación y ampliación de oferta de vivienda asequible mediante colaboración público-privada.",
          "Competencias plenas de la Generalitat en política de vivienda sin invasión de leyes estatales."
        ],
        empleo: [
          "Rebajas de cuotas y simplificación burocrática para autónomos, pymes y comercio de proximidad.",
          "Ajustar el SMI al coste real de vida en cada territorio y apoyar la formación adaptada a la industria.",
          "Competencias íntegras en materia laboral y de formación para Cataluña."
        ],
        economia: [
          "Cesión integral del 100% de los impuestos recaudados en Cataluña a la Generalitat y fin del déficit fiscal.",
          "Alivio fiscal para rentas medias, autónomos y pequeñas empresas, y revisión del impuesto de sucesiones.",
          "Ejecución obligatoria de las inversiones presupuestadas por el Estado en infraestructuras catalanas."
        ],
        pensiones: [
          "Garantizar la revalorización de las pensiones conforme al IPC y ajustarlas al diferencial del coste de vida.",
          "Gestión descentralizada de la Seguridad Social y eficiencia en las prestaciones sociales.",
          "Fomento del ahorro complementario y apoyo a personas mayores."
        ],
        sanidad: [
          "Incrementar la financiación sanitaria para acabar con el déficit histórico del sistema catalán.",
          "Colaboración equilibrada del modelo sanitario catalán para reducir listas de espera y mejorar retribuciones médicas.",
          "Refuerzo de la salud mental y modernización tecnológica hospitalaria."
        ],
        educacion: [
          "Protección íntegra de las competencias educativas de Cataluña y del catalán como lengua vehicular.",
          "Refuerzo de la excelencia educativa, la Formación Profesional dual y la autonomía de centros.",
          "Mayor inversión en investigación aplicada y transferencia a pymes."
        ],
        inmigracion: [
          "Traspaso integral de competencias de inmigración a la Generalitat para gestionar flujos, permisos y control fronterizo.",
          "Medidas estrictas de seguridad frente a la multirreincidencia y expulsión de delincuentes reincidentes.",
          "Integración condicionada al respeto de las normas cívicas y aprendizaje de la lengua catalana."
        ],
        clima: [
          "Transición energética pragmática compatible con la competitividad industrial y el sector agrario catalán.",
          "Inversiones urgentes en infraestructuras hídricas frente a la sequía y agilización de renovables.",
          "Modernización de puertos, aeropuertos y corredor mediterráneo con criterios de sostenibilidad."
        ],
        territorial: [
          "Confrontación institucional democrática para exigir un referéndum pactado de autodeterminación.",
          "Cumplimiento estricto de los acuerdos de traspaso competencial y respeto a la soberanía del Parlament.",
          "Despolitización del poder judicial y reforma de órganos del Estado."
        ],
        exterior: [
          "Reconocimiento de la oficialidad del catalán en la UE y voz propia de Cataluña en foros europeos.",
          "Defensa de los intereses económicos y agrarios catalanes en los tratados comerciales de la UE.",
          "Alineamiento con la seguridad europea y defensa del derecho internacional."
        ]
      }
    },
    {
      id: "eh-bildu",
      siglas: "EH Bildu",
      nombre: "Euskal Herria Bildu",
      scope: "autonomico",
      color: "#B5CF18",
      candidato: "Oskar Matute",
      lemaPrograma: "Orain da garaia · Derechos y soberanía",
      ideologia: "Izquierda soberanista vasca y navarra, defensora de los derechos nacionales de Euskal Herria y de políticas socioeconómicas redistributivas.",
      pdfUrl: "https://ehbildu.eus/media/dokumentuak/posibleegin-programa-cas.pdf",
      proposals: {
        vivienda: [
          "Regulación estricta de los precios del alquiler y freno a la especulación inmobiliaria y a los fondos buitre.",
          "Ampliación sustancial del parque público de vivienda en alquiler protegido.",
          "Prohibición de desahucios sin alternativa habitacional y límites a pisos turísticos."
        ],
        empleo: [
          "Reducción de la jornada laboral hacia las 32-35 horas semanales sin reducción salarial y marco vasco de relaciones laborales.",
          "Salario mínimo propio adaptado a la realidad socioeconómica de Euskal Herria.",
          "Derogación de los aspectos más lesivos de las reformas laborales y refuerzo de la negociación colectiva."
        ],
        economia: [
          "Reforma fiscal progresiva que aumente la tributación de grandes patrimonios, capital y grandes corporaciones.",
          "Defensa y actualización del Concierto Económico y del Convenio Navarro con criterios de justicia social.",
          "Apoyo a la industria cooperativa, pymes locales y sector público estratégico."
        ],
        pensiones: [
          "Blindaje de las pensiones públicas vinculadas al IPC y elevación de las pensiones mínimas hasta equipararlas al SMI.",
          "Equiparación y dignificación de las pensiones de viudedad y no contributivas.",
          "Sistema público de cuidados que reconozca y remunere el trabajo de atención a dependientes."
        ],
        sanidad: [
          "Refuerzo de la sanidad pública y reversión de privatizaciones y externalizaciones en el sistema sanitario.",
          "Inversión prioritaria en Atención Primaria, estabilización de plantillas y refuerzo de salud mental.",
          "Acceso universal y gratuito a la asistencia sanitaria sin exclusiones."
        ],
        educacion: [
          "Fortalecimiento de la escuela pública vasca y protección integral del euskera en todos los niveles educativos.",
          "Bajada de ratios escolares, gratuidad de la educación infantil y aumento de becas públicas.",
          "Impulso a la universidad pública y a la investigación al servicio de la sociedad."
        ],
        inmigracion: [
          "Política migratoria basada en derechos humanos, acogida digna y regularización administrativa.",
          "Derogación de la Ley de Extranjería restrictiva y cierre de los CIE.",
          "Programas comunitarios de inserción laboral, lingüística y social."
        ],
        clima: [
          "Transición ecosocial planificada con control público sobre el sector energético y despliegue ordenado de renovables.",
          "Cierre definitivo de centrales nucleares y fomento del transporte ferroviario público y de cercanías.",
          "Protección del medio rural, soberanía alimentaria y reducción de emisiones industriales."
        ],
        territorial: [
          "Reconocimiento del carácter nacional de Euskal Herria y del derecho a decidir su futuro político.",
          "Avance hacia marcos soberanistas en el País Vasco y Navarra, y resolución integral de la cuestión de los presos.",
          "Alianza de fuerzas plurinacionales para profundizar en derechos democráticos y memoria histórica."
        ],
        exterior: [
          "Rechazo al aumento del gasto militar y apuesta por una política exterior pacifista y de desarme.",
          "Crítica a la pertenencia a la OTAN y defensa de la resolución dialogada de conflictos.",
          "Solidaridad internacional con pueblos sin Estado y defensa estricta de los derechos humanos."
        ]
      }
    },
    {
      id: "pnv",
      siglas: "PNV",
      nombre: "EAJ-PNV (Partido Nacionalista Vasco)",
      scope: "autonomico",
      color: "#008040",
      candidato: "Maribel Vaquero",
      lemaPrograma: "Euskadi en Madrid · Autogobierno y bienestar",
      ideologia: "Nacionalismo vasco democristiano y moderado, centrado en el cumplimiento del Estatuto de Gernika, el Concierto Económico y la competitividad industrial.",
      pdfUrl: "https://www.eaj-pnv.eus/",
      proposals: {
        vivienda: [
          "Respeto estricto a las competencias vascas en materia de vivienda y fomento de la vivienda protegida en alquiler.",
          "Seguridad jurídica para propietarios e inquilinos e incentivos a la rehabilitación energética.",
          "Colaboración público-privada para ampliar el parque asequible para jóvenes."
        ],
        empleo: [
          "Apoyo a la industria vasca, la innovación tecnológica y el empleo de calidad mediante diálogo social.",
          "Respeto a los convenios autonómicos vascos frente a los estatales y refuerzo de la Formación Profesional dual.",
          "Medidas de apoyo a pymes, autónomos y relevo generacional en sectores productivos."
        ],
        economia: [
          "Defensa firme del Concierto Económico vasco y del Cupo como herramienta de estabilidad y bienestar.",
          "Fiscalidad competitiva que incentive la inversión industrial, la I+D y el ahorro, manteniendo la cohesión social.",
          "Finalización de infraestructuras clave como la Y vasca y conexiones ferroviarias europeas."
        ],
        pensiones: [
          "Garantizar la revalorización de las pensiones con el IPC y la sostenibilidad del sistema público.",
          "Transferencia de la gestión del régimen económico de la Seguridad Social prevista en el Estatuto de Gernika.",
          "Fomento de las EPSV (entidades de previsión social voluntaria) como complemento al sistema público."
        ],
        sanidad: [
          "Refuerzo de la inversión y formación de profesionales médicos para cubrir vacantes en Atención Primaria.",
          "Respeto a la gestión autonómica de Osakidetza y coordinación voluntaria en compras y emergencias.",
          "Modernización digital y refuerzo de los programas de salud mental."
        ],
        educacion: [
          "Blindaje de las competencias educativas vascas y apoyo al sistema trilingüe con el euskera como eje.",
          "Colaboración entre red pública e iniciativa social concertada bajo criterios de equidad.",
          "Aumento de fondos europeos y estatales para centros tecnológicos y universidades."
        ],
        inmigracion: [
          "Gestión ordenada y humanitaria de la migración vinculada a la inserción laboral y formación.",
          "Coordinación solidaria entre administraciones en la acogida de menores migrantes y agilización de permisos.",
          "Defensa de los derechos humanos y lucha contra las redes de tráfico de personas."
        ],
        clima: [
          "Descarbonización industrial compatible con la competitividad, impulsando el hidrógeno verde y redes eléctricas.",
          "Apoyo a la transición energética en la automoción y el sector naval con fondos europeos.",
          "Economía circular y mejora del transporte ferroviario de mercancías."
        ],
        territorial: [
          "Cumplimiento íntegro del Estatuto de Gernika con el traspaso de todas las competencias pendientes.",
          "Relación bilateral entre Euskadi y el Estado basada en el respeto institucional y el reconocimiento nacional vasco.",
          "Regeneración democrática mediante acuerdos amplios y despolitización de la justicia."
        ],
        exterior: [
          "Europeísmo convencido y participación directa de las instituciones vascas en organismos de la UE.",
          "Cumplimiento responsable de los compromisos europeos de seguridad y defensa común.",
          "Proyección exterior económica y cultural de Euskadi y reconocimiento del euskera en la UE."
        ]
      }
    },
    {
      id: "bng",
      siglas: "BNG",
      nombre: "Bloque Nacionalista Galego",
      scope: "autonomico",
      color: "#76B3DD",
      candidato: "Néstor Rego",
      lemaPrograma: "Galiza con voz propia",
      ideologia: "Nacionalismo gallego de izquierdas, enfocado en la defensa de los intereses productivos de Galicia, los servicios públicos y la ampliación del autogobierno.",
      pdfUrl: "https://www.bng.gal/media/bnggaliza/files/2026/11/03/26_bng_xerais_documentos_programa_electoral.pdf",
      proposals: {
        vivienda: [
          "Regulación de precios del alquiler, creación de un parque público gallego de vivienda y movilización de pisos de la SAREB.",
          "Límites a las viviendas turísticas en cascos históricos y zonas costeras tensionadas.",
          "Aumento de ayudas directas al alquiler joven y rehabilitación del rural."
        ],
        empleo: [
          "Plan de reindustrialización para Galicia, defensa del sector naval y electrointensivo y lucha contra la emigración juvenil.",
          "Reducción de la jornada laboral hacia las 35 horas semanales y subida del SMI.",
          "Derogación de medidas laborales que facilitan el despido y apoyo a trabajadores autónomos y del mar."
        ],
        economia: [
          "Nuevo sistema de financiación autonómica con concierto económico propio para Galicia que supere la infrafinanciación.",
          "Rescate y gratuidad de la autopista AP-9 y mejora integral del ferrocarril interior y de cercanías en Galicia.",
          "Defensa firme del sector primario gallego (pesca, ganadería y agro) frente a normativas perjudiciales."
        ],
        pensiones: [
          "Revalorización de las pensiones con el IPC y equiparación de las pensiones mínimas gallegas —las más bajas del Estado— al SMI.",
          "Reducción de coeficientes reductores para profesiones penosas como la pesca y la marisqueo.",
          "Refuerzo de la financiación estatal de la Ley de Dependencia en Galicia."
        ],
        sanidad: [
          "Aumento presupuestario para la sanidad pública gallega y plan urgente de rescate de la Atención Primaria.",
          "Freno a las derivaciones a la sanidad privada y refuerzo de hospitales comarcales.",
          "Incremento de recursos públicos en salud mental y pediatría."
        ],
        educacion: [
          "Defensa de la escuela pública gallega, especialmente en el medio rural, y normalización plena de la lengua gallega.",
          "Gratuidad de libros de texto, comedores escolares y plazas infantiles públicas.",
          "Mayor financiación para el sistema universitario gallego y retención de talento investigador."
        ],
        inmigracion: [
          "Política migratoria garantista de derechos humanos y regularización de personas migrantes.",
          "Facilitar la acogida laboral y social como herramienta frente al reto demográfico gallego.",
          "Cierre de los CIE y cooperación solidaria en origen."
        ],
        clima: [
          "Creación de una tarifa eléctrica gallega diferenciada que compense a Galicia por ser excedentaria en producción energética.",
          "Ordenación democrática y sostenible del despliegue eólico, rechazando macroproyectos que dañen el territorio.",
          "Saneamiento integral de las rías gallegas y protección de los montes frente a incendios."
        ],
        territorial: [
          "Ampliación del autogobierno gallego con transferencia de competencias pendientes (tráfico, costas, AP-9).",
          "Reconocimiento de Galicia como nación dentro de un Estado plurinacional y oficialidad del gallego.",
          "Transparencia institucional, lucha contra la corrupción y fin de privilegios."
        ],
        exterior: [
          "Defensa de la flota pesquera y del agro gallego en las negociaciones de la Unión Europea.",
          "Rechazo al aumento del gasto militar y apuesta por la paz, el desarme y el derecho internacional.",
          "Oficialidad del gallego en las instituciones europeas y cooperación internacional solidaria."
        ]
      }
    },
    {
      id: "compromis",
      siglas: "Compromís-FV",
      nombre: "Compromís: Front Valencià",
      scope: "autonomico",
      color: "#E85D04",
      candidato: "Àgueda Micó",
      lemaPrograma: "Finançament just, futur verd",
      ideologia: "Coalición valencianista, ecologista y de izquierdas (Compromís, EUPV, Podem, ERPV) centrada en la financiación autonómica y la emergencia climática.",
      pdfUrl: "https://frontvalencia.org/programa-compromis-front-valencia.pdf",
      proposals: {
        vivienda: [
          "Aplicación efectiva de topes al alquiler en zonas tensionadas y moratoria a nuevos apartamentos turísticos.",
          "Ampliación del parque público valenciano de alquiler asequible y compra pública de viviendas de grandes tenedores.",
          "Ayudas directas al alquiler juvenil y rehabilitación sostenible de barrios."
        ],
        empleo: [
          "Reducción de la jornada laboral hacia las 32 horas semanales sin pérdida de salario.",
          "Apoyo a la diversificación económica valenciana (industria verde, tecnología, cerámica sostenible) y mejora salarial.",
          "Refuerzo de los derechos de trabajadores del sector turístico y agrario."
        ],
        economia: [
          "Reforma urgente del sistema de financiación autonómica y condonación de la deuda histórica derivada de la infrafinanciación valenciana.",
          "Inversión estatal justa en el Corredor Mediterráneo y en la red de Cercanías valenciana.",
          "Fiscalidad progresiva sobre grandes patrimonios y beneficios extraordinarios."
        ],
        pensiones: [
          "Garantizar la revalorización de las pensiones con el IPC y elevar las pensiones mínimas y no contributivas.",
          "Financiación estatal del 50% real del sistema de dependencia en la Comunidad Valenciana.",
          "Ampliación de prestaciones sociales contra la pobreza energética e infantil."
        ],
        sanidad: [
          "Blindaje de la gestión pública directa de hospitales y departamentos de salud, revirtiendo concesiones privadas.",
          "Refuerzo de la Atención Primaria y plan de choque en salud mental juvenil.",
          "Ampliación de servicios públicos de salud bucodental y óptica."
        ],
        educacion: [
          "Defensa de la escuela pública, del valenciano en la enseñanza y bajada de ratios por aula.",
          "Gratuidad de la etapa 0-3 años, becas comedor y modernización climática de centros escolares.",
          "Mayor financiación para universidades públicas valencianas e investigación."
        ],
        inmigracion: [
          "Políticas de acogida digna, derechos sociales universales y regularización administrativa.",
          "Cierre de los CIE y lucha activa contra el racismo y los delitos de odio.",
          "Agilización de permisos de trabajo y homologación de titulaciones."
        ],
        clima: [
          "Medidas firmes contra el cambio climático, prevención ante episodios extremos (DANA) y protección de la huerta y la Albufera.",
          "Transición hacia energías 100% renovables con autoconsumo y comunidades energéticas locales.",
          "Gestión sostenible de los recursos hídricos y fomento del transporte público asequible."
        ],
        territorial: [
          "Reforma federal y plurinacional del Estado con plena igualdad de financiación entre territorios.",
          "Recuperación del Derecho Civil Valenciano y protección oficial de la lengua y cultura valencianas.",
          "Transparencia institucional, limitación de puertas giratorias y participación ciudadana."
        ],
        exterior: [
          "Defensa de los cítricos y la agricultura valenciana frente a acuerdos comerciales sin cláusulas espejo en la UE.",
          "Contención del gasto militar y política exterior centrada en la paz, cooperación y derechos humanos.",
          "Oficialidad del valenciano/catalán en las instituciones de la Unión Europea."
        ]
      }
    },
    {
      id: "cca",
      siglas: "CCa",
      nombre: "Coalición Canaria",
      scope: "autonomico",
      color: "#F2C900",
      candidato: "Cristina Valido",
      lemaPrograma: "Canarias decide su futuro",
      ideologia: "Nacionalismo canario de centro, centrado en el cumplimiento del Régimen Económico y Fiscal (REF), la insularidad y la gestión migratoria solidaria.",
      pdfUrl: "https://coalicioncanaria.org/wp-content/uploads/2026/11/CCA-26-Programa_Electoral-29NOV.pdf",
      proposals: {
        vivienda: [
          "Medidas específicas para el acceso a vivienda de residentes en Canarias ante la presión turística y de compra extranjera.",
          "Permitir el uso de la Reserva para Inversiones en Canarias (RIC) para construir vivienda asequible en alquiler.",
          "Plan de choque de vivienda pública financiado con convenios bilaterales Estado-Canarias."
        ],
        empleo: [
          "Planes específicos de empleo juvenil y formación profesional adaptados a la realidad insular.",
          "Bonificaciones a la contratación y apoyo a pymes y autónomos canarios para compensar sobrecostes de la insularidad.",
          "Diversificación laboral más allá del turismo hacia economía azul, tecnología y sector audiovisual."
        ],
        economia: [
          "Cumplimiento íntegro y blindaje del Régimen Económico y Fiscal (REF) de Canarias y del Fuero Canario.",
          "Mantenimiento y mejora de la subvención del 75% al transporte aéreo y marítimo de residentes y ayudas al transporte de mercancías.",
          "Ejecución completa de los convenios de carreteras, obras hidráulicas e infraestructuras portuarias."
        ],
        pensiones: [
          "Garantizar la revalorización de las pensiones con el IPC y mejorar las pensiones no contributivas en Canarias.",
          "Incrementar la financiación estatal de la dependencia y servicios sociales en el archipiélago.",
          "Medidas específicas contra la vulnerabilidad social y la cesta de la compra en las islas."
        ],
        sanidad: [
          "Financiación adicional que compense los sobrecostes sanitarios de la fragmentación territorial en ocho islas.",
          "Incentivos para atraer y retener médicos especialistas en las islas no capitalinas.",
          "Refuerzo de la atención primaria, salud mental y traslados sanitarios interinsulares."
        ],
        educacion: [
          "Aumento de becas de movilidad para estudiantes canarios y financiación suficiente para las universidades de La Laguna y Las Palmas.",
          "Impulso a la Formación Profesional dual y a la investigación en energías limpias y astrofísica.",
          "Refuerzo de infraestructuras escolares y educación infantil en todo el archipiélago."
        ],
        inmigracion: [
          "Gestión estatal y europea corresponsable de la Ruta Canaria con reparto obligatorio de menores migrantes no acompañados entre todas las CCAA.",
          "Dotación extraordinaria de recursos económicos, humanos y de acogida para el archipiélago.",
          "Cooperación reforzada con países de África Occidental y despliegue efectivo de Frontex."
        ],
        clima: [
          "Impulso a la transición energética insular mediante renovables, almacenamiento hidroeléctrico y geotermia.",
          "Inversiones estatales urgentes en desalación, depuración y gestión hídrica frente a la aridez.",
          "Sostenibilidad turística y protección de espacios naturales y biodiversidad marina canaria."
        ],
        territorial: [
          "Defensa del Estatuto de Autonomía de Canarias y respeto estricto a las singularidades ultraperiféricas.",
          "Agenda Canaria en el Congreso basada en acuerdos bilaterales y estabilidad institucional.",
          "Descentralización administrativa y fortalecimiento de los cabildos insulares."
        ],
        exterior: [
          "Defensa del estatus de Región Ultraperiférica (RUP) en la Unión Europea y protección del POSEI para el plátano y el sector primario.",
          "Liderazgo en la cooperación con África Occidental y vigilancia de las aguas y fronteras atlánticas.",
          "Participación de Canarias en negociaciones internacionales que afecten a aguas y pesca."
        ]
      }
    },

    // ========================
    // SIN REPRESENTACIÓN EN EL CONGRESO / EXTRAPARLAMENTARIOS
    // ========================
    {
      id: "d21",
      siglas: "D21",
      nombre: "Democracia 21 (Coalición Democracia para el Siglo 21)",
      scope: "extraparlamentario",
      color: "#1D4ED8",
      candidato: "Miriam González Durántez",
      lemaPrograma: "La España que merecemos (112 medidas)",
      ideologia: "Reformismo centrista, liberal y europeísta (coalición con Ciudadanos y UCIN; candidaturas en Madrid y Barcelona), enfocado en regeneración institucional y gestión técnica.",
      pdfUrl: "https://mi.democracia21.es/docs/programa/programa-democracia21.pdf",
      proposals: {
        vivienda: [
          "Facilitar el acceso a vivienda asequible mediante colaboración público-privada y agilización drástica de licencias urbanísticas.",
          "Movilizar suelo público para alquiler asequible combinando seguridad jurídica para propietarios con incentivos fiscales.",
          "Simplificación de trámites administrativos para acelerar la construcción y rehabilitación residencial."
        ],
        empleo: [
          "Incentivar subidas salariales ligadas a la productividad mediante bonificaciones fiscales en IRPF y Sociedades.",
          "Crear un órgano técnico independiente encargado de fijar el Salario Mínimo Interprofesional con criterios objetivos.",
          "Modernizar las políticas activas de empleo y reducir la burocracia para pymes y emprendedores."
        ],
        economia: [
          "Ordenar y racionalizar el sistema fiscal en lugar de plantear subidas o bajadas populistas, evaluando cada euro de gasto público.",
          "Simplificación administrativa estatal mediante digitalización integral y ventanilla única real para empresas.",
          "Impulso a la productividad, innovación tecnológica y atracción de talento e inversión internacional."
        ],
        pensiones: [
          "Pacto de Estado basado en informes actuariales independientes para garantizar la sostenibilidad a largo plazo del sistema de pensiones.",
          "Transparencia en las cuentas de la Seguridad Social y fomento de planes de empleo complementarios.",
          "Protección de las pensiones más bajas con criterios de equidad intergeneracional."
        ],
        sanidad: [
          "Modernización de la gestión del Sistema Nacional de Salud con evaluación de resultados, historia clínica interoperable y reducción de listas de espera.",
          "Plan nacional para fidelizar talento médico y reforzar la salud mental con criterios basados en evidencia.",
          "Despolitización de la gestión hospitalaria y compras centralizadas eficientes."
        ],
        educacion: [
          "Pacto educativo estable que prime la calidad, la evaluación independiente y la igualdad de oportunidades.",
          "Refuerzo de competencias STEM, idiomas y Formación Profesional conectada con el mercado laboral.",
          "Aumento de la inversión en ciencia e innovación con gobernanza universitaria meritocrática."
        ],
        inmigracion: [
          "Inmigración legal, ordenada y vinculada a las necesidades demográficas y económicas de España.",
          "Agilización de homologación de títulos y trámites de extranjería junto a un control fronterizo eficaz coordinado con la UE.",
          "Políticas de integración cívica y laboral basadas en derechos y deberes compartidos."
        ],
        clima: [
          "Transición energética pragmática basada en evidencia científica que combine renovables, redes modernas y competitividad industrial.",
          "Inversiones en gestión hídrica inteligente y adaptación climática de infraestructuras.",
          "Desburocratización de proyectos verdes y apoyo a la innovación climática."
        ],
        territorial: [
          "Recortar un 90% los asesores políticos, limitar mandatos públicos a un máximo de 8 años y crear juzgados especializados contra la corrupción.",
          "Reformar el sistema de elección del CGPJ para despolitizar completamente el poder judicial.",
          "Superar la polarización entre bloques con cooperación institucional y financiación autonómica transparente."
        ],
        exterior: [
          "Posicionamiento estratégico fuerte de España en el núcleo de decisión de la Unión Europea.",
          "Cumplimiento riguroso de los compromisos de defensa y seguridad con la UE y la OTAN.",
          "Diplomacia económica activa para impulsar empresas españolas y alianzas democráticas globales."
        ]
      }
    },
    {
      id: "plib",
      siglas: "P-LIB",
      nombre: "Partido Libertario",
      scope: "extraparlamentario",
      color: "#F59E0B",
      candidato: "Sin candidatura estatal el 29N (Programa Marco; foco municipal)",
      lemaPrograma: "Programa Político Marco · 80 Propuestas de Gobierno",
      ideologia: "Libertarismo clásico y minarquismo; defiende la reducción drástica del Estado, la libertad individual y el libre mercado. En 2026 centra sus candidaturas en el ámbito municipal.",
      pdfUrl: "https://www.p-lib.es/",
      proposals: {
        vivienda: [
          "Liberalización total del suelo (todo suelo no protegido explícitamente sería urbanizable) y eliminación de trabas urbanísticas.",
          "Derogación completa de controles de alquiler y de cualquier intervención pública en precios inmobiliarios.",
          "Supresión de impuestos sobre la compraventa y transmisión de viviendas (ITP, AJD, plusvalía municipal)."
        ],
        empleo: [
          "Implantación de la 'mochila austriaca' para la gestión individual del desempleo y despido libre pactado entre partes.",
          "Eliminación del Salario Mínimo Interprofesional y desregulación de la jornada laboral para dejarla a la libre negociación.",
          "Reducción drástica de cotizaciones sociales y supresión de la cuota fija de autónomos."
        ],
        economia: [
          "Rebaja masiva de impuestos hacia un tipo único muy reducido en IRPF y Sociedades, y supresión de Patrimonio y Sucesiones.",
          "Reducción drástica del gasto público y prohibición estatutaria de subvenciones a partidos, sindicatos y patronales.",
          "Libre mercado global sin aranceles ni monopolios estatales, y apertura a la competencia monetaria."
        ],
        pensiones: [
          "Transición ordenada desde el sistema público de reparto hacia un sistema voluntario de capitalización individual.",
          "Respeto a los derechos ya consolidados de los pensionistas actuales durante el periodo de transición.",
          "Sustitución de ayudas burocráticas por desgravaciones fiscales y libre iniciativa social."
        ],
        sanidad: [
          "Devolución de la gestión sanitaria a la sociedad civil mediante un sistema de cheque sanitario para la libre elección de proveedor.",
          "Eliminación del monopolio estatal en la provisión sanitaria, manteniendo cobertura garantizada para personas sin recursos.",
          "Desregulación de farmacias y apertura a la competencia en seguros médicos."
        ],
        educacion: [
          "Implantación universal del cheque escolar para que cada familia elija libremente el centro educativo.",
          "Libertad de currículo, homeschooling (educación en casa) legalizado y autonomía total de universidades.",
          "Fomento del mecenazgo privado e incentivos fiscales a la investigación científica."
        ],
        inmigracion: [
          "Defensa de la libre circulación de personas vinculada al respeto estricto de la propiedad privada y las leyes.",
          "Eliminación del acceso a ayudas públicas no contributivas para evitar incentivos fiscales a la migración asistencial.",
          "Simplificación máxima de los permisos de trabajo para que cualquier empleador pueda contratar libremente."
        ],
        clima: [
          "Protección ambiental basada en derechos de propiedad, responsabilidad civil y soluciones tecnológicas de libre mercado.",
          "Apoyo a la energía nuclear y eliminación de impuestos verdes, tasas climáticas y subvenciones energéticas.",
          "Rechazo a prohibiciones sobre vehículos de combustión o restricciones regulatorias a la producción."
        ],
        territorial: [
          "Adelgazamiento radical del Estado, eliminación de administraciones duplicadas y máxima descentralización hacia el municipio.",
          "Limitación estricta del poder político, listas abiertas, circunscripción única o más proporcional y despolitización judicial total.",
          "Defensa del derecho de libre asociación y de la primacía de las libertades individuales."
        ],
        exterior: [
          "Política exterior no intervencionista basada en el libre comercio internacional y acuerdos de paz.",
          "Defensa profesional eficiente centrada estrictamente en la protección territorial y de libertades.",
          "Reforma profunda de la Unión Europea para reducir burocracia supranacional y volver a un área de libre comercio."
        ]
      }
    },
    {
      id: "salf",
      siglas: "SALF",
      nombre: "Se Acabó La Fiesta",
      scope: "extraparlamentario",
      color: "#475569",
      candidato: "Luis 'Alvise' Pérez",
      lemaPrograma: "Contra la partitocracia y la corrupción",
      ideologia: "Movimiento antisistema y populista crítico con los partidos tradicionales, centrado en el endurecimiento penal, la lucha anticorrupción y el control migratorio.",
      pdfUrl: "https://www.seacabolafiesta.com/SALF_Contrato_Electoral_29N.pdf",
      proposals: {
        vivienda: [
          "Endurecimiento extremo contra la ocupación ilegal con desalojo inmediato y penas de prisión efectiva.",
          "Reducción de impuestos a la compra de vivienda habitual y eliminación de trabas administrativas.",
          "Prioridad para ciudadanos españoles en el acceso a vivienda pública y ayudas."
        ],
        empleo: [
          "Reducción drástica de cargas fiscales y cuotas a autónomos y pequeños empresarios.",
          "Eliminación de subvenciones públicas a sindicatos y patronales.",
          "Incentivos a la contratación directa y simplificación de trámites laborales."
        ],
        economia: [
          "Recorte masivo del gasto político, ministerios, asesores y subvenciones a partidos y medios de comunicación.",
          "Bajada generalizada de impuestos (IRPF, IVA y Sociedades) para compensar el coste de la vida.",
          "Auditoría pública de toda la contratación estatal y persecución estricta de la malversación."
        ],
        pensiones: [
          "Garantizar las pensiones públicas eliminando gastos impropios y redirigiendo el ahorro del recorte político.",
          "Transparencia total en las cuentas de la Seguridad Social.",
          "Revisión de ayudas sociales no contributivas para evitar fraudes."
        ],
        sanidad: [
          "Auditoría de contratos sanitarios para eliminar sobrecostes y mejorar retribuciones de médicos y enfermeros.",
          "Reducción de listas de espera combinando recursos públicos y privados bajo control estricto.",
          "Restricción de la sanidad gratuita no urgente a personas en situación administrativa irregular."
        ],
        educacion: [
          "Control estricto contra la politización en las aulas y garantía de educación en español en todo el país.",
          "Refuerzo de la cultura del esfuerzo, disciplina y evaluación nacional homogénea.",
          "Eliminación de partidas ideológicas en programas educativos."
        ],
        inmigracion: [
          "Control estricto de fronteras y deportación inmediata de inmigrantes en situación irregular o con antecedentes.",
          "Construcción de grandes centros penitenciarios de alta seguridad y endurecimiento del Código Penal.",
          "Fin de las subvenciones a ONG que operen en rutas de migración irregular."
        ],
        clima: [
          "Rechazo a las agendas climáticas restrictivas y a las tasas medioambientales sobre ciudadanos y agricultores.",
          "Defensa de la energía nuclear y de la soberanía energética nacional.",
          "Apoyo sin restricciones al sector primario frente a regulaciones ecológicas europeas."
        ],
        territorial: [
          "Lucha frontal contra la corrupción política con penas agravadas, fin de indultos a políticos y eliminación de aforamientos.",
          "Reforma de la ley electoral, referéndums vinculantes y reducción drástica del aparato autonómico.",
          "Independencia total del poder judicial frente a los partidos políticos."
        ],
        exterior: [
          "Revisión crítica del papel de España en la UE para defender la soberanía nacional frente a Bruselas.",
          "Refuerzo de las Fuerzas Armadas y seguridad fronteriza en Ceuta, Melilla y el Estrecho.",
          "Política exterior pragmática orientada estrictamente al interés nacional."
        ]
      }
    },
    {
      id: "pacma",
      siglas: "PACMA",
      nombre: "Partido Animalista con el Medio Ambiente",
      scope: "extraparlamentario",
      color: "#84CC16",
      candidato: "Javier Luna",
      lemaPrograma: "La voz de los animales y el planeta",
      ideologia: "Partido animalista, ecologista y de justicia social centrado en la protección de los animales, la biodiversidad y la transición ecológica.",
      pdfUrl: "https://pacma.es/wp-content/uploads/2026/11/PE_GENERALES_29N26.pdf",
      proposals: {
        vivienda: [
          "Garantizar el acceso a vivienda asequible regulando alquileres abusivos y ampliando el parque público.",
          "Prohibir las cláusulas que impidan tener animales de compañía en contratos de alquiler.",
          "Fomentar la rehabilitación energética sostenible de edificios y viviendas."
        ],
        empleo: [
          "Impulsar empleos verdes vinculados a la conservación ambiental, agricultura ecológica y protección animal.",
          "Avanzar en la reducción de jornada laboral y mejora de salarios dignos.",
          "Planes de reconversión laboral justa para sectores ganaderos o cinegéticos en transición."
        ],
        economia: [
          "Redirigir subvenciones públicas de la tauromaquia y la macroganadería hacia sanidad, educación y transición ecológica.",
          "Fiscalidad verde que premie prácticas sostenibles y reduzca el IVA de productos vegetales básicos y servicios veterinarios.",
          "Apoyo a pymes ecológicas y comercio local sostenible."
        ],
        pensiones: [
          "Revalorización de las pensiones públicas conforme al IPC y mejora de las pensiones mínimas.",
          "Programas de acompañamiento a personas mayores que incluyan el bienestar de sus animales.",
          "Refuerzo de la red de protección social frente a la vulnerabilidad."
        ],
        sanidad: [
          "Refuerzo de la sanidad pública y prevención bajo el enfoque 'Una Sola Salud' (salud humana, animal y ambiental).",
          "Promoción de dietas saludables basadas en vegetales en comedores escolares y hospitalarios.",
          "Ampliación de la atención a la salud mental y bajada del IVA veterinario."
        ],
        educacion: [
          "Incluir educación en empatía, bienestar animal y ecología en el currículo escolar público.",
          "Financiación suficiente para la escuela pública y ciencia orientada a métodos de investigación sin experimentación animal.",
          "Becas y ayudas para formación en ciencias ambientales y sostenibilidad."
        ],
        inmigracion: [
          "Política migratoria respetuosa con los derechos humanos, vías legales seguras y acogida digna.",
          "Reconocimiento de la figura del refugiado climático en el derecho internacional y estatal.",
          "Cierre de los CIE y programas de integración social."
        ],
        clima: [
          "Prohibición de la tauromaquia, la caza deportiva, las macrogranjas y el fin de la experimentación animal.",
          "Transición acelerada hacia un sistema 100% renovable, protección estricta de lobos y biodiversidad, y ley de costas.",
          "Fomento del transporte público sostenible y reducción drástica de plásticos y emisiones."
        ],
        territorial: [
          "Reforma de la Ley Electoral para eliminar barreras que impiden la representación de partidos minoritarios (circunscripción única).",
          "Creación de una Ley de Protección Animal estatal sin exclusiones (incluyendo perros de caza) y policía ambiental especializada.",
          "Transparencia institucional y fomento de la participación ciudadana."
        ],
        exterior: [
          "Impulsar tratados internacionales vinculantes contra el cambio climático y el tráfico de especies.",
          "Política exterior pacifista, defensa de los derechos humanos y cooperación ambiental.",
          "Endurecimiento de normativas de bienestar animal en el seno de la Unión Europea."
        ]
      }
    },
    {
      id: "frente-obrero",
      siglas: "FO",
      nombre: "Frente Obrero",
      scope: "extraparlamentario",
      color: "#B91C1C",
      candidato: "Roberto Vaquero",
      lemaPrograma: "Por España y los trabajadores",
      ideologia: "Izquierda patriótica y soberanista de raíz marxista-leninista, centrada en la reindustrialización estatal, el control estricto de la inmigración y el rechazo a la UE y la OTAN.",
      pdfUrl: "https://frenteobrero.es/documentos/programa-frente-obrero.pdf",
      proposals: {
        vivienda: [
          "Creación de un gran parque público estatal de vivienda accesible para familias trabajadoras.",
          "Expropiación de viviendas vacías en manos de fondos buitre y grandes bancos, pero protección firme al pequeño propietario frente a la ocupación.",
          "Regulación de precios del alquiler para evitar la especulación financiera."
        ],
        empleo: [
          "Plan estatal de reindustrialización nacional y nacionalización de sectores estratégicos para generar empleo industrial estable.",
          "Subida de salarios, defensa de los convenios colectivos y oposición a la deslocalización de empresas.",
          "Reforma del sistema sindical para recuperar sindicatos de clase sin subvenciones estatales."
        ],
        economia: [
          "Nacionalización de la banca, energía y telecomunicaciones para poner la economía al servicio de la producción nacional.",
          "Fiscalidad fuertemente progresiva sobre grandes capitales y alivio fiscal para trabajadores y pequeños autónomos.",
          "Proteccionismo económico frente a la competencia desleal extranjera."
        ],
        pensiones: [
          "Blindaje total del sistema público de pensiones financiado con los Presupuestos Generales y sectores nacionalizados.",
          "Jubilación a los 65 años (y anticipada en trabajos penosos) con pensiones suficientes.",
          "Rechazo frontal a los planes privados de pensiones."
        ],
        sanidad: [
          "Sanidad 100% pública, universal para ciudadanos y residentes legales, con reversión total de privatizaciones.",
          "Aumento de plantillas sanitarias y eliminación de la fragmentación entre 17 sistemas autonómicos.",
          "Refuerzo de la atención primaria y salud mental pública."
        ],
        educacion: [
          "Sistema educativo público, laico, único en todo el Estado y basado en la exigencia académica y el mérito.",
          "Eliminación de conciertos educativos y gratuidad real desde infantil hasta la universidad.",
          "Potenciación de la Formación Profesional industrial y científica."
        ],
        inmigracion: [
          "Control estricto de fronteras y rechazo a la inmigración masiva que consideran utilizada para precarizar salarios.",
          "Deportación de inmigrantes en situación irregular o delincuentes y oposición a la islamización cultural.",
          "Prioridad nacional en el acceso a ayudas sociales y vivienda pública."
        ],
        clima: [
          "Apoyo a la energía nuclear y a una política energética soberana que abarate la luz para la industria y las familias.",
          "Rechazo a las imposiciones verdes de la UE que destruyen el campo y la industria española.",
          "Protección ambiental compatible con el desarrollo industrial y rural."
        ],
        territorial: [
          "Defensa de la unidad de España bajo una República federal o unitaria de trabajadores, rechazando los separatismos.",
          "Supresión de privilegios políticos, autonomías duplicadas y corrupción institucional.",
          "Soberanía popular frente a oligarquías económicas y partidos del sistema."
        ],
        exterior: [
          "Salida inmediata de España de la OTAN y de la Unión Europea para recuperar la soberanía política, monetaria y militar.",
          "Desmantelamiento de bases militares estadounidenses en España.",
          "Política exterior soberana y multipolar basada en acuerdos bilaterales."
        ]
      }
    },
    {
      id: "escanos-en-blanco",
      siglas: "EB",
      nombre: "Escaños en Blanco",
      scope: "extraparlamentario",
      color: "#64748B",
      candidato: "Candidaturas provinciales (voto protesta)",
      lemaPrograma: "Deja tu escaño vacío",
      ideologia: "Movimiento ciudadano transversal de protesta política con un único punto programático: dejar vacíos los escaños obtenidos y renunciar a sueldos y subvenciones.",
      pdfUrl: "https://escanos.org/",
      proposals: {
        vivienda: [
          "No presenta medidas sectoriales: su compromiso único es dejar el escaño vacío como protesta frente a la gestión de los partidos tradicionales."
        ],
        empleo: [
          "No presenta programa laboral específico; renuncia a cualquier retribución o cargo político si obtiene representación."
        ],
        economia: [
          "Renuncia íntegra a subvenciones electorales y sueldos parlamentarios correspondientes a los escaños obtenidos."
        ],
        pensiones: [
          "Sin posicionamiento ideológico sectorial; propone visibilizar el descontento ciudadano en el hemiciclo."
        ],
        sanidad: [
          "Sin posicionamiento sectorial específico; promueve que el voto en blanco tenga traducción real en escaños vacíos."
        ],
        educacion: [
          "Sin programa educativo propio; enfocado exclusivamente en la reforma de la representación democrática."
        ],
        inmigracion: [
          "Sin posicionamiento sectorial; movimiento transversal abierto a votantes descontentos de cualquier sensibilidad."
        ],
        clima: [
          "Sin programa climático sectorial; su acción se limita a la protesta parlamentaria mediante asientos vacíos."
        ],
        territorial: [
          "Reforma de la Ley Electoral (LOREG) para que el voto en blanco computable se traduzca automáticamente en escaños vacíos sin asignación a ningún partido.",
          "Una vez aprobada esa reforma legal, el partido se compromete estatutariamente a disolverse."
        ],
        exterior: [
          "Sin posicionamiento en política exterior o defensa; objetivo exclusivo centrado en la representación del voto en blanco."
        ]
      }
    }
  ],

  // ========================
  // ENCUESTAS 29N 2026 (Última ventana legal LOREG: hasta 23 nov 2026)
  // Datos atribuidos a cada casa encuestadora y agregadores públicos (El País / RTVE).
  // ========================
  pollsData: {
    blackoutNote: "Según la Ley Electoral (LOREG), está prohibida la publicación de nuevos sondeos en los 5 días previos a la votación (del 24 al 29 de noviembre de 2026). Estos datos corresponden al cierre legal del 22-23 de noviembre.",
    totalSeats: 350,
    majorityThreshold: 176,
    pollsters: [
      {
        id: "promedio-elpais",
        name: "Promedio EL PAÍS / RTVE",
        media: "Agregador ponderado",
        date: "23 nov 2026",
        isAggregate: true,
        isCis: false,
        votes: { pp: 31.4, psoe: 29.0, vox: 18.0, "frente-amplio": 6.8, podemos: 1.1, salf: 1.8 },
        seats: { pp: "129 (112-146)", psoe: "116 (100-133)", vox: "61 (44-75)", "frente-amplio": "12", otros: "32" },
        note: "Referencia central con simulaciones provinciales; entre 40 y 50 escaños en disputa ajustada."
      },
      {
        id: "gad3",
        name: "GAD3",
        media: "ABC",
        date: "22-23 nov 2026",
        isAggregate: false,
        isCis: false,
        votes: { pp: 32.0, psoe: 27.2, vox: 18.5, "frente-amplio": 6.4, podemos: 1.1, salf: 1.7 },
        seats: { pp: "131-137", psoe: "103-110", vox: "63", "frente-amplio": "7-12", otros: "31-35" },
        note: "Sitúa la suma PP + Vox en el entorno de los 194-199 escaños."
      },
      {
        id: "sigmados",
        name: "Sigma Dos",
        media: "El Mundo",
        date: "23 nov 2026",
        isAggregate: false,
        isCis: false,
        votes: { pp: 31.4, psoe: 27.4, vox: 18.8, "frente-amplio": 6.2, podemos: 1.0, salf: 1.8 },
        seats: { pp: "124-130", psoe: "103-108", vox: "58-63", "frente-amplio": "8-11", otros: "33-38" },
        note: "Proyecta entre 182 y 193 diputados para el bloque PP + Vox."
      },
      {
        id: "sociometrica",
        name: "SocioMétrica",
        media: "El Español",
        date: "23 nov 2026",
        isAggregate: false,
        isCis: false,
        votes: { pp: 32.1, psoe: 28.5, vox: 18.8, "frente-amplio": 4.2, podemos: 1.0, salf: 1.9 },
        seats: { pp: "130-132", psoe: "113-114", vox: "63-65", "frente-amplio": "4", otros: "34-37" },
        note: "Detecta repunte final del PSOE por voto útil, manteniendo PP + Vox + UPN en ~197 escaños."
      },
      {
        id: "ncreport",
        name: "NC Report",
        media: "La Razón",
        date: "23 nov 2026",
        isAggregate: false,
        isCis: false,
        votes: { pp: 32.4, psoe: 26.8, vox: 19.1, "frente-amplio": 5.8, podemos: 1.1, salf: 1.8 },
        seats: { pp: "134-138", psoe: "108-111", vox: "67-69", "frente-amplio": "6-9", otros: "30-33" },
        note: "Ligero ajuste a la baja del bloque conservador en el cierre, pero por encima de 195 escaños."
      },
      {
        id: "40db",
        name: "40dB",
        media: "El País / Cadena SER",
        date: "22 nov 2026",
        isAggregate: false,
        isCis: false,
        votes: { pp: 31.4, psoe: 28.8, vox: 18.0, "frente-amplio": 6.8, podemos: 1.2, salf: 1.8 },
        seats: { pp: "128-132", psoe: "114-117", vox: "57-61", "frente-amplio": "10-12", otros: "31-35" },
        note: "Estima una suma PP + Vox en torno a los 187 escaños."
      },
      {
        id: "cis",
        name: "CIS (Barómetro preelectoral)",
        media: "Organismo público (campo 10-17 nov)",
        date: "23 nov 2026",
        isAggregate: false,
        isCis: true,
        votes: { pp: 24.7, psoe: 34.4, vox: 15.6, "frente-amplio": 5.7, podemos: 1.6, salf: 1.5 },
        seats: { pp: "96-104*", psoe: "142-150*", vox: "48-54*", "frente-amplio": "8-12*", otros: "34-38*" },
        note: "Único sondeo a contracorriente: otorga amplia ventaja al PSOE (+9,7 pts sobre PP). (*Escaños orientativos proyectados desde su estimación de voto)."
      }
    ],
    // Base calibrada para el modelo de inferencia probabilística Monte Carlo (350 escaños)
    // meanVotePriv: media de encuestadoras privadas | meanVoteCis: estimación CIS
    // baseSeats: escaños esperados en promedio privado | elasticity: escaños por cada +1% de voto nacional (D'Hondt)
    modelParties: [
      { id: "pp", siglas: "PP", color: "#0055A5", bloc: "derecha", meanVotePriv: 31.8, meanVoteCis: 24.7, baseSeats: 130, elasticity: 4.5, seatSd: 4.5 },
      { id: "psoe", siglas: "PSOE", color: "#E30613", bloc: "progresista", meanVotePriv: 27.9, meanVoteCis: 34.4, baseSeats: 112, elasticity: 4.4, seatSd: 4.5 },
      { id: "vox", siglas: "Vox", color: "#63BE21", bloc: "derecha", meanVotePriv: 18.6, meanVoteCis: 15.6, baseSeats: 62, elasticity: 3.6, seatSd: 3.8 },
      { id: "frente-amplio", siglas: "Frente Amplio", color: "#E51C55", bloc: "progresista", meanVotePriv: 6.0, meanVoteCis: 5.7, baseSeats: 10, elasticity: 2.3, seatSd: 2.2 },
      { id: "erc", siglas: "ERC", color: "#FFB232", bloc: "progresista", meanVotePriv: 2.6, meanVoteCis: 2.8, baseSeats: 10, elasticity: 1.6, seatSd: 1.2 },
      { id: "eh-bildu", siglas: "EH Bildu", color: "#B5CF18", bloc: "progresista", meanVotePriv: 1.5, meanVoteCis: 1.6, baseSeats: 7, elasticity: 1.4, seatSd: 0.9 },
      { id: "compromis", siglas: "Compromís-FV", color: "#E85D04", bloc: "progresista", meanVotePriv: 1.5, meanVoteCis: 1.6, baseSeats: 4, elasticity: 1.3, seatSd: 0.9 },
      { id: "junts", siglas: "Junts", color: "#00C3B2", bloc: "bisagra", meanVotePriv: 1.5, meanVoteCis: 1.4, baseSeats: 4, elasticity: 1.2, seatSd: 0.9 },
      { id: "pnv", siglas: "PNV", color: "#008040", bloc: "progresista", meanVotePriv: 0.8, meanVoteCis: 0.9, baseSeats: 4, elasticity: 1.1, seatSd: 0.8 },
      { id: "bng", siglas: "BNG", color: "#76B3DD", bloc: "progresista", meanVotePriv: 1.0, meanVoteCis: 1.1, baseSeats: 2, elasticity: 1.0, seatSd: 0.7 },
      { id: "cca", siglas: "CCa", color: "#F2C900", bloc: "bisagra", meanVotePriv: 0.5, meanVoteCis: 0.5, baseSeats: 1, elasticity: 0.6, seatSd: 0.4 },
      { id: "podemos", siglas: "Podemos", color: "#6B2D8F", bloc: "progresista", meanVotePriv: 1.1, meanVoteCis: 1.6, baseSeats: 0.4, elasticity: 0.9, seatSd: 0.6 },
      { id: "salf", siglas: "SALF", color: "#475569", bloc: "derecha", meanVotePriv: 1.8, meanVoteCis: 1.5, baseSeats: 0.6, elasticity: 1.0, seatSd: 0.7 },
      { id: "otros", siglas: "Otros (UPN/D21…)", color: "#8A8479", bloc: "bisagra", meanVotePriv: 3.4, meanVoteCis: 6.6, baseSeats: 3, elasticity: 0.5, seatSd: 1.0 }
    ]
  },

  // ========================
  // TEST DE AFINIDAD (30 preguntas anonimizadas: 3 por categoría)
  // tier: 10 (Rápido), 20 (Equilibrado), 30 (Completo)
  // Valores por partido: 1 (De acuerdo), 0 (Neutral/matizado), -1 (En desacuerdo)
  // ========================
  quizQuestions: [
    // --- TIER 10 (1 por categoría · Core) ---
    {
      id: "q1",
      tier: 10,
      categoryId: "vivienda",
      statement: "El Estado debe regular y limitar por ley los precios del alquiler en zonas tensionadas, en lugar de dejar el mercado libre y centrarse solo en ampliar oferta privada.",
      positions: {
        pp: -1, psoe: 1, vox: -1, "frente-amplio": 1, podemos: 1,
        erc: 1, junts: -1, "eh-bildu": 1, pnv: 0, bng: 1, compromis: 1, cca: 0,
        d21: -1, plib: -1, salf: -1, pacma: 1, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q2",
      tier: 10,
      categoryId: "empleo",
      statement: "Debe reducirse por ley la jornada laboral semanal (hacia 37,5, 32 o 30 horas) sin reducción salarial, aunque no exista acuerdo previo con la patronal.",
      positions: {
        pp: -1, psoe: 1, vox: -1, "frente-amplio": 1, podemos: 1,
        erc: 1, junts: -1, "eh-bildu": 1, pnv: 0, bng: 1, compromis: 1, cca: 0,
        d21: -1, plib: -1, salf: -1, pacma: 1, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q3",
      tier: 10,
      categoryId: "economia",
      statement: "La prioridad económica debe ser una rebaja generalizada de impuestos (IRPF, IVA, Sociedades) y una reducción significativa del gasto público.",
      positions: {
        pp: 1, psoe: -1, vox: 1, "frente-amplio": -1, podemos: -1,
        erc: -1, junts: 1, "eh-bildu": -1, pnv: 0, bng: -1, compromis: -1, cca: 0,
        d21: 0, plib: 1, salf: 1, pacma: -1, "frente-obrero": -1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q4",
      tier: 10,
      categoryId: "pensiones",
      statement: "Las pensiones públicas deben blindarse por ley o en la Constitución vinculadas siempre al IPC, reforzando el sistema público frente a modelos privados.",
      positions: {
        pp: 0, psoe: 1, vox: 0, "frente-amplio": 1, podemos: 1,
        erc: 1, junts: 0, "eh-bildu": 1, pnv: 1, bng: 1, compromis: 1, cca: 1,
        d21: 0, plib: -1, salf: 0, pacma: 1, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q5",
      tier: 10,
      categoryId: "sanidad",
      statement: "Para reducir las listas de espera sanitarias es preferible ampliar los conciertos y la colaboración con la sanidad privada en lugar de prohibir externalizaciones.",
      positions: {
        pp: 1, psoe: -1, vox: 1, "frente-amplio": -1, podemos: -1,
        erc: -1, junts: 1, "eh-bildu": -1, pnv: 0, bng: -1, compromis: -1, cca: 0,
        d21: 0, plib: 1, salf: 1, pacma: -1, "frente-obrero": -1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q6",
      tier: 10,
      categoryId: "educacion",
      statement: "El Estado debe financiar la libertad de elección de centro mediante conciertos escolares o cheque escolar, garantizando un currículo común y evaluación uniforme.",
      positions: {
        pp: 1, psoe: -1, vox: 1, "frente-amplio": -1, podemos: -1,
        erc: -1, junts: 0, "eh-bildu": -1, pnv: 0, bng: -1, compromis: -1, cca: 0,
        d21: 1, plib: 1, salf: 1, pacma: -1, "frente-obrero": -1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q7",
      tier: 10,
      categoryId: "inmigracion",
      statement: "Debe endurecerse el control fronterizo, impedir regularizaciones masivas y priorizar a ciudadanos españoles en el acceso a determinadas ayudas sociales.",
      positions: {
        pp: 0, psoe: -1, vox: 1, "frente-amplio": -1, podemos: -1,
        erc: -1, junts: 1, "eh-bildu": -1, pnv: -1, bng: -1, compromis: -1, cca: 0,
        d21: 0, plib: 0, salf: 1, pacma: -1, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q8",
      tier: 10,
      categoryId: "clima",
      statement: "Debe prolongarse la vida útil de las centrales nucleares en España y flexibilizarse las normativas climáticas europeas para proteger la industria y el campo.",
      positions: {
        pp: 1, psoe: -1, vox: 1, "frente-amplio": -1, podemos: -1,
        erc: -1, junts: 0, "eh-bildu": -1, pnv: 0, bng: -1, compromis: -1, cca: 0,
        d21: 0, plib: 1, salf: 1, pacma: -1, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q9",
      tier: 10,
      categoryId: "territorial",
      statement: "España debe avanzar hacia un modelo más descentralizado y plurinacional, con financiación singular o mayor autogobierno para las comunidades históricas.",
      positions: {
        pp: -1, psoe: 0, vox: -1, "frente-amplio": 1, podemos: 1,
        erc: 1, junts: 1, "eh-bildu": 1, pnv: 1, bng: 1, compromis: 1, cca: 1,
        d21: -1, plib: 0, salf: -1, pacma: 0, "frente-obrero": -1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q10",
      tier: 10,
      categoryId: "exterior",
      statement: "España debe cumplir los objetivos de incremento del gasto en defensa acordados con la OTAN y reforzar sus capacidades militares dentro del marco europeo.",
      positions: {
        pp: 1, psoe: 1, vox: 1, "frente-amplio": -1, podemos: -1,
        erc: -1, junts: 0, "eh-bildu": -1, pnv: 1, bng: -1, compromis: -1, cca: 0,
        d21: 1, plib: 0, salf: 1, pacma: -1, "frente-obrero": -1, "escanos-en-blanco": 0
      }
    },

    // --- TIER 20 (+1 por categoría · Matices entre partidos cercanos) ---
    {
      id: "q11",
      tier: 20,
      categoryId: "vivienda",
      statement: "Se debe expropiar el uso o la propiedad de viviendas vacías de grandes tenedores y fondos de inversión para incorporarlas al parque público de alquiler.",
      positions: {
        pp: -1, psoe: -1, vox: -1, "frente-amplio": 1, podemos: 1,
        erc: 0, junts: -1, "eh-bildu": 1, pnv: -1, bng: 1, compromis: 1, cca: -1,
        d21: -1, plib: -1, salf: -1, pacma: 0, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q12",
      tier: 20,
      categoryId: "empleo",
      statement: "El Salario Mínimo Interprofesional (SMI) debe fijarse por un órgano técnico independiente o eliminarse, en lugar de subirse por decisión directa del Gobierno.",
      positions: {
        pp: 0, psoe: -1, vox: 0, "frente-amplio": -1, podemos: -1,
        erc: -1, junts: 0, "eh-bildu": -1, pnv: 0, bng: -1, compromis: -1, cca: 0,
        d21: 1, plib: 1, salf: 0, pacma: -1, "frente-obrero": -1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q13",
      tier: 20,
      categoryId: "economia",
      statement: "El Estado debe crear empresas públicas estratégicas (banca pública, energética pública) y mantener impuestos permanentes a banca, energéticas y grandes fortunas.",
      positions: {
        pp: -1, psoe: 0, vox: -1, "frente-amplio": 1, podemos: 1,
        erc: 1, junts: -1, "eh-bildu": 1, pnv: -1, bng: 1, compromis: 1, cca: -1,
        d21: -1, plib: -1, salf: -1, pacma: 0, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q14",
      tier: 20,
      categoryId: "pensiones",
      statement: "Es necesario fomentar planes de pensiones privados o transitar hacia modelos de capitalización individual para garantizar la sostenibilidad futura del sistema.",
      positions: {
        pp: 1, psoe: -1, vox: 0, "frente-amplio": -1, podemos: -1,
        erc: -1, junts: 1, "eh-bildu": -1, pnv: 1, bng: -1, compromis: -1, cca: 0,
        d21: 1, plib: 1, salf: 0, pacma: -1, "frente-obrero": -1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q15",
      tier: 20,
      categoryId: "sanidad",
      statement: "La sanidad pública debe recuperar la gestión 100% directa e incorporar gratuitamente cobertura universal de salud bucodental, oftalmológica y psicología.",
      positions: {
        pp: -1, psoe: 0, vox: -1, "frente-amplio": 1, podemos: 1,
        erc: 1, junts: -1, "eh-bildu": 1, pnv: 0, bng: 1, compromis: 1, cca: 0,
        d21: -1, plib: -1, salf: -1, pacma: 1, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q16",
      tier: 20,
      categoryId: "educacion",
      statement: "Debe garantizarse el español como lengua vehicular en todo el territorio y establecer una prueba de acceso a la universidad (EVAU) única en toda España.",
      positions: {
        pp: 1, psoe: -1, vox: 1, "frente-amplio": -1, podemos: -1,
        erc: -1, junts: -1, "eh-bildu": -1, pnv: -1, bng: -1, compromis: -1, cca: 0,
        d21: 1, plib: 0, salf: 1, pacma: 0, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q17",
      tier: 20,
      categoryId: "inmigracion",
      statement: "España debe aprobar una regularización extraordinaria de personas migrantes en situación irregular y cerrar los Centros de Internamiento de Extranjeros (CIE).",
      positions: {
        pp: -1, psoe: 0, vox: -1, "frente-amplio": 1, podemos: 1,
        erc: 1, junts: -1, "eh-bildu": 1, pnv: 0, bng: 1, compromis: 1, cca: -1,
        d21: -1, plib: 0, salf: -1, pacma: 1, "frente-obrero": -1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q18",
      tier: 20,
      categoryId: "clima",
      statement: "El transporte público de viajeros debe ser totalmente gratuito o fuertemente subvencionado para desincentivar el vehículo privado y acelerar la descarbonización.",
      positions: {
        pp: -1, psoe: 0, vox: -1, "frente-amplio": 1, podemos: 1,
        erc: 1, junts: 0, "eh-bildu": 1, pnv: 0, bng: 1, compromis: 1, cca: 1,
        d21: -1, plib: -1, salf: -1, pacma: 1, "frente-obrero": 0, "escanos-en-blanco": 0
      }
    },
    {
      id: "q19",
      tier: 20,
      categoryId: "territorial",
      statement: "Las competencias de sanidad, educación y justicia deberían devolverse al Estado central para garantizar igualdad y reducir duplicidades autonómicas.",
      positions: {
        pp: -1, psoe: -1, vox: 1, "frente-amplio": -1, podemos: -1,
        erc: -1, junts: -1, "eh-bildu": -1, pnv: -1, bng: -1, compromis: -1, cca: -1,
        d21: 0, plib: -1, salf: 1, pacma: 0, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q20",
      tier: 20,
      categoryId: "exterior",
      statement: "España debe abandonar la OTAN y rechazar cualquier implicación en alianzas militares o incremento del presupuesto de armamento.",
      positions: {
        pp: -1, psoe: -1, vox: -1, "frente-amplio": 0, podemos: 1,
        erc: 0, junts: -1, "eh-bildu": 1, pnv: -1, bng: 1, compromis: 0, cca: -1,
        d21: -1, plib: 0, salf: -1, pacma: 0, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },

    // --- TIER 30 (+1 por categoría · Precisión para autonómicos y extraparlamentarios) ---
    {
      id: "q21",
      tier: 30,
      categoryId: "vivienda",
      statement: "Deben aprobarse desalojos exprés en 24-48 horas frente a la ocupación ilegal y endurecer las penas de prisión por allanamiento y usurpación.",
      positions: {
        pp: 1, psoe: -1, vox: 1, "frente-amplio": -1, podemos: -1,
        erc: -1, junts: 1, "eh-bildu": -1, pnv: 0, bng: -1, compromis: -1, cca: 0,
        d21: 1, plib: 1, salf: 1, pacma: -1, "frente-obrero": 0, "escanos-en-blanco": 0
      }
    },
    {
      id: "q22",
      tier: 30,
      categoryId: "empleo",
      statement: "Debe implantarse una cuota cero para autónomos con ingresos por debajo del SMI o eliminar las cuotas fijas y subvenciones públicas a sindicatos y patronales.",
      positions: {
        pp: 0, psoe: -1, vox: 1, "frente-amplio": -1, podemos: -1,
        erc: -1, junts: 1, "eh-bildu": -1, pnv: 0, bng: -1, compromis: -1, cca: 0,
        d21: 0, plib: 1, salf: 1, pacma: 0, "frente-obrero": 0, "escanos-en-blanco": 0
      }
    },
    {
      id: "q23",
      tier: 30,
      categoryId: "economia",
      statement: "Las comunidades autónomas con déficit fiscal o régimen propio deben poder recaudar y gestionar el 100% de sus impuestos mediante financiación singular o concierto.",
      positions: {
        pp: -1, psoe: 0, vox: -1, "frente-amplio": 0, podemos: 0,
        erc: 1, junts: 1, "eh-bildu": 1, pnv: 1, bng: 1, compromis: 1, cca: 1,
        d21: -1, plib: 0, salf: -1, pacma: 0, "frente-obrero": -1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q24",
      tier: 30,
      categoryId: "pensiones",
      statement: "Debe restablecerse la edad ordinaria de jubilación a los 65 años y garantizar que ninguna pensión quede por debajo del salario mínimo.",
      positions: {
        pp: -1, psoe: 0, vox: -1, "frente-amplio": 1, podemos: 1,
        erc: 1, junts: -1, "eh-bildu": 1, pnv: 0, bng: 1, compromis: 1, cca: 0,
        d21: -1, plib: -1, salf: -1, pacma: 1, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q25",
      tier: 30,
      categoryId: "sanidad",
      statement: "El acceso gratuito a la sanidad pública para extranjeros en situación irregular debe limitarse estrictamente a casos de urgencia vital.",
      positions: {
        pp: 0, psoe: -1, vox: 1, "frente-amplio": -1, podemos: -1,
        erc: -1, junts: 0, "eh-bildu": -1, pnv: -1, bng: -1, compromis: -1, cca: -1,
        d21: -1, plib: 0, salf: 1, pacma: -1, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q26",
      tier: 30,
      categoryId: "educacion",
      statement: "Debe prohibirse la financiación pública (conciertos) a centros educativos privados y destinar el 100% de los recursos a la red escolar pública.",
      positions: {
        pp: -1, psoe: 0, vox: -1, "frente-amplio": 1, podemos: 1,
        erc: 1, junts: -1, "eh-bildu": 1, pnv: -1, bng: 1, compromis: 1, cca: -1,
        d21: -1, plib: -1, salf: -1, pacma: 1, "frente-obrero": 1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q27",
      tier: 30,
      categoryId: "inmigracion",
      statement: "El reparto de menores migrantes no acompañados entre todas las comunidades autónomas debe ser obligatorio por ley y coordinado con financiación estatal.",
      positions: {
        pp: 0, psoe: 1, vox: -1, "frente-amplio": 1, podemos: 1,
        erc: 1, junts: -1, "eh-bildu": 1, pnv: 1, bng: 1, compromis: 1, cca: 1,
        d21: 1, plib: -1, salf: -1, pacma: 1, "frente-obrero": -1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q28",
      tier: 30,
      categoryId: "clima",
      statement: "Deben prohibirse por ley la tauromaquia, la caza deportiva y las macrogranjas, redirigiendo sus subvenciones a la protección animal y ambiental.",
      positions: {
        pp: -1, psoe: -1, vox: -1, "frente-amplio": 1, podemos: 1,
        erc: 1, junts: -1, "eh-bildu": 1, pnv: -1, bng: 1, compromis: 1, cca: 0,
        d21: -1, plib: -1, salf: -1, pacma: 1, "frente-obrero": -1, "escanos-en-blanco": 0
      }
    },
    {
      id: "q29",
      tier: 30,
      categoryId: "territorial",
      statement: "Es prioritario recortar drásticamente asesores políticos, limitar mandatos a 8 años, eliminar aforamientos y reformar la Ley Electoral para dar voz a partidos minoritarios o al voto en blanco.",
      positions: {
        pp: 0, psoe: -1, vox: 0, "frente-amplio": 0, podemos: 1,
        erc: 0, junts: -1, "eh-bildu": 0, pnv: -1, bng: 0, compromis: 1, cca: -1,
        d21: 1, plib: 1, salf: 1, pacma: 1, "frente-obrero": 1, "escanos-en-blanco": 1
      }
    },
    {
      id: "q30",
      tier: 30,
      categoryId: "exterior",
      statement: "España debe profundizar en su integración dentro de la Unión Europea, rechazando cualquier planteamiento de salida de la UE o repliegue soberanista.",
      positions: {
        pp: 1, psoe: 1, vox: -1, "frente-amplio": 1, podemos: 0,
        erc: 1, junts: 1, "eh-bildu": 0, pnv: 1, bng: 0, compromis: 1, cca: 1,
        d21: 1, plib: 0, salf: -1, pacma: 1, "frente-obrero": -1, "escanos-en-blanco": 0
      }
    }
  ]
};
