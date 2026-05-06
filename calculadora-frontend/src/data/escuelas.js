/**
 * ============================================================
 *  DATA · ESCUELAS UNEMI
 * ============================================================
 */

export const ESCUELAS = {
    educacion: {
        slug: "educacion",
        slugApi: "educacion-comunicacion",
        activa: true,
        nombreCorto: "Educación",
        nombreCompleto: "Escuela de Educación y Comunicación",
        eyebrow: "Forma educadores con visión global",
        colorAcento: "#fc7e00",
        hero: {
            titulo: "Inspira generaciones. Transforma el aula.",
            subtitulo: "Maestrías diseñadas para docentes, comunicadores y líderes educativos que quieren elevar el impacto de su práctica profesional.",
            imagen: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?crop=entropy&cs=srgb&fm=jpg&q=80&w=2000",
            ctaPrimario: "Calcular mi inversión",
            ctaSecundario: "Ver maestrías",
            stats: [
                { valor: "+1.500", label: "Educadores formados" },
                { valor: "98%", label: "Tasa de graduación" },
                { valor: "4", label: "Maestrías activas" },
            ],
        },
        beneficios: {
            eyebrow: "Por qué Educación UNEMI",
            titulo: "Una escuela que entiende al docente moderno.",
            items: [
                { icon: "GraduationCap", title: "Docentes con experiencia internacional", desc: "Aprende de profesionales con publicaciones en revistas indexadas y experiencia real en el aula." },
                { icon: "MonitorPlay", title: "Modalidad 100% en línea", desc: "Plataforma 24/7 con clases sincrónicas semanales que respetan tu carga laboral." },
                { icon: "Sparkles", title: "Metodología aplicada", desc: "Cada módulo termina con un proyecto que puedes implementar directamente en tu institución." },
                { icon: "Award", title: "Título avalado por SENESCYT", desc: "Tu maestría tiene validez nacional e internacional de forma automática." },
            ],
        },
        metodologia: {
            eyebrow: "Metodología",
            titulo: "Aprendes haciendo, no memorizando.",
            descripcion: "Cada módulo combina teoría aplicada, casos de estudio reales y un proyecto integrador diseñado para tu entorno laboral.",
            pasos: [
                { num: "01", title: "Diagnóstico", desc: "Evalúas tu contexto educativo actual." },
                { num: "02", title: "Marco teórico", desc: "Construyes una base conceptual sólida." },
                { num: "03", title: "Diseño", desc: "Creas una propuesta de innovación pedagógica." },
                { num: "04", title: "Implementación", desc: "Aplicas tu propuesta en tu institución." },
                { num: "05", title: "Evaluación", desc: "Mides el impacto y socializas los resultados." },
            ],
        },
        testimonios: [
            { nombre: "Lcda. María Cevallos", cargo: "Coordinadora Académica", quote: "La maestría me dio las herramientas exactas para liderar el cambio en mi colegio. Hoy soy referente en innovación educativa.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop" },
            { nombre: "Lic. Carlos Tomalá", cargo: "Docente Bilingüe", quote: "Pude estudiar sin pausar mi trabajo. La modalidad en línea es seria, muy exigente y perfectamente organizada.", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop" },
            { nombre: "Mgs. Ana Reyes", cargo: "Rectora Institucional", quote: "El componente práctico es real y transformador. Mi proyecto de titulación se convirtió en una política institucional.", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop" },
        ],
        faq: [
            { q: "¿Necesito ser docente activo para postular?", a: "No es indispensable. Nuestras maestrías están abiertas a profesionales de diversas áreas que deseen especializarse y transformar el ámbito educativo." },
            { q: "¿Cuántas horas semanales debo dedicar?", a: "Recomendamos dedicar entre 10 y 12 horas semanales distribuidas entre clases sincrónicas, lecturas, foros y el desarrollo del proyecto integrador." },
            { q: "¿Hay acompañamiento durante la titulación?", a: "Totalmente. Trabajarás en tu proyecto de titulación a lo largo de los módulos con tutorías personalizadas para que te gradúes a tiempo." },
            { q: "¿Tienen facilidades de pago?", a: "Sí. Contamos con descuentos por pronto pago al contado y planes de financiamiento diferido de hasta 24 meses sin intereses." }
        ]
    },

    ciencias: {
        slug: "ciencias",
        slugApi: "ciencias-ingenieria",
        activa: true,
        nombreCorto: "Ciencias e Ingeniería",
        nombreCompleto: "Escuela de Ciencias e Ingeniería",
        eyebrow: "Lidera la innovación tecnológica",
        colorAcento: "#fc7e00",
        hero: {
            titulo: "El futuro se escribe con código y datos.",
            subtitulo: "Maestrías especializadas en tecnología, ingeniería de software y ciencias de datos para los profesionales que están construyendo el mañana.",
            imagen: "https://images.unsplash.com/photo-1518770660439-4636190af475?crop=entropy&cs=srgb&fm=jpg&q=80&w=2000",
            ctaPrimario: "Calcular mi inversión",
            ctaSecundario: "Ver maestrías",
            stats: [
                { valor: "+1.200", label: "Ingenieros graduados" },
                { valor: "100%", label: "Enfoque en nuevas tecnologías" },
                { valor: "Top", label: "Empleabilidad en el sector" },
            ],
        },
        beneficios: { 
            eyebrow: "Por qué Ciencias e Ingeniería UNEMI", 
            titulo: "A la vanguardia de la industria 4.0", 
            items: [
                { icon: "Laptop", title: "Laboratorios Virtuales", desc: "Acceso a simuladores de última generación y entornos cloud para tus prácticas." },
                { icon: "Cpu", title: "Stack Tecnológico Moderno", desc: "Aprendes utilizando las herramientas, lenguajes y frameworks más demandados por la industria." },
                { icon: "Briefcase", title: "Networking Tech", desc: "Conecta con expertos del sector y amplía tu red de contactos profesionales." },
                { icon: "Globe", title: "Validez Internacional", desc: "Título reconocido que te abre las puertas al mercado tecnológico global." },
            ] 
        },
        metodologia: { 
            eyebrow: "Metodología", 
            titulo: "Proyectos reales. Soluciones reales.", 
            descripcion: "Basamos el aprendizaje en el desarrollo de software y sistemas aplicables, trabajando bajo metodologías ágiles como Scrum.", 
            pasos: [
                { num: "01", title: "Análisis de Requerimientos", desc: "Identificas un problema tecnológico en una industria real." },
                { num: "02", title: "Arquitectura", desc: "Diseñas la infraestructura y el modelo de datos escalable." },
                { num: "03", title: "Desarrollo", desc: "Programas la solución aplicando buenas prácticas y patrones." },
                { num: "04", title: "Testing", desc: "Ejecutas pruebas de calidad y seguridad del sistema." },
                { num: "05", title: "Despliegue", desc: "Implementas la solución en un entorno de producción (Cloud)." },
            ] 
        },
        testimonios: [
            { nombre: "Ing. Roberto Mendieta", cargo: "Líder Técnico de Software", quote: "La maestría actualizó completamente mi perfil. Pasé de ser un desarrollador junior a liderar la arquitectura cloud de mi empresa.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop" },
            { nombre: "Mgs. Patricia Silva", cargo: "Data Scientist", quote: "El nivel de los docentes en análisis de datos es excepcional. Aprendí a tomar decisiones empresariales basadas en machine learning.", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop" },
            { nombre: "Ing. Javier Torres", cargo: "Consultor de Ciberseguridad", quote: "Los laboratorios prácticos me dieron la confianza para enfrentar escenarios de vulnerabilidad reales.", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop" },
        ], 
        faq: [
            { q: "¿Necesito conocimientos avanzados de programación?", a: "Depende del programa. Algunas maestrías asumen un nivel base de ingeniería, mientras que otras inician con fundamentos de lógica computacional." },
            { q: "¿Se necesita equipo especializado?", a: "Solo requieres una computadora estándar con buena conexión a internet. UNEMI provee acceso a entornos y laboratorios en la nube." },
            { q: "¿El título me sirve para trabajar en el extranjero?", a: "Sí, el título registrado en SENESCYT puede ser apostillado y es válido para aplicar a empresas internacionales o visados de talento." },
            { q: "¿Cómo es el proyecto de grado?", a: "Se desarrolla un producto tecnológico (software, modelo de datos, infraestructura) funcional que resuelve un caso de estudio real." }
        ]
    },

    negocios: {
        slug: "negocios",
        slugApi: "negocios",
        activa: true,
        nombreCorto: "Negocios",
        nombreCompleto: "Escuela de Negocios y Administración",
        eyebrow: "Impulsa tu carrera gerencial",
        colorAcento: "#fc7e00",
        hero: {
            titulo: "Liderazgo y estrategia empresarial.",
            subtitulo: "Programas MBA y especializaciones diseñadas para potenciar tus habilidades directivas, escalar empresas y dominar el mercado.",
            imagen: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?crop=entropy&cs=srgb&fm=jpg&q=80&w=2000",
            ctaPrimario: "Calcular mi inversión",
            ctaSecundario: "Ver maestrías",
            stats: [
                { valor: "TOP", label: "Programas de Negocios" },
                { valor: "+2.000", label: "Gerentes y Directores" },
                { valor: "100%", label: "Enfoque gerencial" },
            ],
        },
        beneficios: { 
            eyebrow: "Por qué Negocios UNEMI", 
            titulo: "Formando a los líderes de la industria", 
            items: [
                { icon: "TrendingUp", title: "Enfoque en Rentabilidad", desc: "Aprende a tomar decisiones financieras que maximicen el valor de la compañía." },
                { icon: "Users", title: "Habilidades Directivas", desc: "Desarrolla inteligencia emocional, liderazgo ágil y gestión de equipos de alto rendimiento." },
                { icon: "Target", title: "Casos Harvard", desc: "Analiza y resuelve problemas complejos basados en simuladores y casos empresariales de clase mundial." },
                { icon: "Award", title: "Certificación Ejecutiva", desc: "Un título de cuarto nivel que respalda tu capacidad para ocupar puestos de alta gerencia (C-Level)." },
            ] 
        },
        metodologia: { 
            eyebrow: "Metodología", 
            titulo: "Resolución de casos empresariales.", 
            descripcion: "Nos alejamos de la teoría purista para adentrarnos en la toma de decisiones críticas frente a escenarios volátiles y competitivos.", 
            pasos: [
                { num: "01", title: "Análisis del entorno", desc: "Auditoría integral del mercado, la competencia y la propia empresa." },
                { num: "02", title: "Identificación de KPIs", desc: "Selección de las métricas clave financieras y operativas." },
                { num: "03", title: "Plan Estratégico", desc: "Desarrollo de planes de negocio, marketing o reestructuración." },
                { num: "04", title: "Simulación", desc: "Prueba de la estrategia bajo escenarios de estrés económico." },
                { num: "05", title: "Presentación Ejecutiva", desc: "Defensa del proyecto ante un panel simulado de inversores (Pitch)." },
            ] 
        },
        testimonios: [
            { nombre: "Ing. Fernando Castro", cargo: "Gerente Comercial", quote: "El MBA de UNEMI me dio la visión 360 de la empresa que me faltaba. A los 6 meses de graduarme logré un ascenso corporativo.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" },
            { nombre: "Econ. Valeria Ruiz", cargo: "Directora Financiera", quote: "Los casos de estudio son sumamente actualizados. Aprendí estrategias de fiscalidad y finanzas que apliqué el mismo mes en mi trabajo.", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop" },
            { nombre: "Mgs. David Ochoa", cargo: "Emprendedor", quote: "Entré para aprender a escalar mi negocio y salí con un plan de internacionalización. La inversión se pagó sola.", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop" },
        ], 
        faq: [
            { q: "¿Es necesario tener experiencia previa en cargos gerenciales?", a: "No es obligatorio, pero sí es muy recomendable tener al menos 2 años de experiencia profesional para aprovechar al máximo los debates y casos." },
            { q: "¿La modalidad permite hacer networking?", a: "Definitivamente. Las clases sincrónicas en vivo, foros y trabajos grupales están diseñados para fomentar la creación de alianzas entre profesionales." },
            { q: "¿El título dice 'En Línea'?", a: "No. El título emitido y registrado en la SENESCYT no especifica la modalidad, teniendo exactamente el mismo peso que uno presencial." },
            { q: "¿Cuáles son las opciones de titulación?", a: "Plan de negocios, estudio de caso, o artículo científico. Nos enfocamos en opciones que aporten a tu desarrollo empresarial." }
        ]
    },

    salud: {
        slug: "salud",
        slugApi: "salud",
        activa: true,
        nombreCorto: "Salud",
        nombreCompleto: "Escuela de Ciencias de la Salud",
        eyebrow: "Especialización para salvar vidas",
        colorAcento: "#fc7e00",
        hero: {
            titulo: "Excelencia en el cuidado de la salud.",
            subtitulo: "Formación avanzada para profesionales médicos, de enfermería y gestión hospitalaria que buscan marcar la diferencia.",
            imagen: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?crop=entropy&cs=srgb&fm=jpg&q=80&w=2000",
            ctaPrimario: "Calcular mi inversión",
            ctaSecundario: "Ver maestrías",
            stats: [
                { valor: "+900", label: "Especialistas en Salud" },
                { valor: "Aval", label: "MSP y SENESCYT" },
                { valor: "100%", label: "Casos Clínicos Reales" },
            ],
        },
        beneficios: { 
            eyebrow: "Por qué Salud UNEMI", 
            titulo: "Atención basada en la evidencia científica", 
            items: [
                { icon: "Activity", title: "Actualización Clínica", desc: "Mantente al día con los últimos protocolos internacionales de tratamiento y cuidado." },
                { icon: "ShieldPlus", title: "Gestión Sanitaria", desc: "Aprende a administrar recursos hospitalarios con eficiencia y calidad humana." },
                { icon: "Microscope", title: "Investigación", desc: "Desarrolla habilidades para interpretar y publicar artículos médicos de impacto." },
                { icon: "Award", title: "Respaldo Académico", desc: "Programas rigurosamente estructurados bajo las normativas de salud ecuatorianas e internacionales." },
            ] 
        },
        metodologia: { 
            eyebrow: "Metodología", 
            titulo: "Medicina basada en evidencia.", 
            descripcion: "Abordamos el aprendizaje a través del análisis de historia clínica, medicina basada en la evidencia y protocolos de bioseguridad.", 
            pasos: [
                { num: "01", title: "Evidencia", desc: "Revisión crítica de la literatura médica reciente." },
                { num: "02", title: "Diagnóstico Clínico", desc: "Análisis diferencial de casos de estudio propuestos por especialistas." },
                { num: "03", title: "Intervención", desc: "Planificación de tratamientos o protocolos de cuidado." },
                { num: "04", title: "Gestión", desc: "Optimización de recursos y tiempos de respuesta hospitalaria." },
                { num: "05", title: "Auditoría", desc: "Evaluación de la calidad del servicio de salud prestado." },
            ] 
        },
        testimonios: [
            { nombre: "Lic. Carmen Suárez", cargo: "Jefa de Enfermería", quote: "La maestría me brindó las herramientas administrativas para organizar mi pabellón de manera eficiente, reduciendo el estrés del equipo.", avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop" },
            { nombre: "Dr. Luis Macías", cargo: "Director Médico", quote: "El enfoque en gestión hospitalaria es de primer nivel. Pude implementar manuales de calidad que fueron auditados y felicitados por el MSP.", avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop" },
            { nombre: "Mgs. Sofía Gómez", cargo: "Nutricionista Clínica", quote: "La flexibilidad del programa me permitió cumplir con mis turnos rotativos en el hospital sin descuidar mis estudios. ¡Totalmente recomendado!", avatar: "https://images.unsplash.com/photo-1594824436951-7f12bc009403?w=200&h=200&fit=crop" },
        ], 
        faq: [
            { q: "¿Se realizan prácticas presenciales?", a: "Nuestras maestrías en modalidad en línea se enfocan en la especialización teórica, análisis de casos clínicos y gestión investigativa o administrativa." },
            { q: "¿Es compatible con horarios de guardia médica?", a: "Sí, la plataforma está disponible 24/7. Las clases en vivo quedan grabadas para que puedas revisarlas si estás en turno." },
            { q: "¿Qué aval tienen estos programas?", a: "Todos nuestros programas están aprobados por el CES (Consejo de Educación Superior) y registrados en SENESCYT." },
            { q: "¿Puedo financiar el programa?", a: "Contamos con pagos financiados hasta 24 meses y una calculadora interactiva para que simules tus cuotas." }
        ]
    },

    derecho: {
        slug: "derecho",
        slugApi: "derecho",
        activa: true,
        nombreCorto: "Derecho",
        nombreCompleto: "Escuela de Derecho y Justicia",
        eyebrow: "Defiende con argumentos y estrategia",
        colorAcento: "#fc7e00",
        hero: {
            titulo: "Formación jurídica de alto nivel competitivo.",
            subtitulo: "Especialízate en derecho penal, procesal, trabajo social y áreas críticas de la justicia para litigar con excelencia.",
            imagen: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?crop=entropy&cs=srgb&fm=jpg&q=80&w=2000",
            ctaPrimario: "Calcular mi inversión",
            ctaSecundario: "Ver maestrías",
            stats: [
                { valor: "+800", label: "Abogados formados" },
                { valor: "COIP", label: "Actualización legal constante" },
                { valor: "Práctica", label: "Simulación de audiencias" },
            ],
        },
        beneficios: { 
            eyebrow: "Por qué Derecho UNEMI", 
            titulo: "Conocimiento, jurisprudencia y litigio", 
            items: [
                { icon: "Scale", title: "Argumentación Jurídica", desc: "Perfecciona tu capacidad de persuasión y estructuración de demandas y defensas sólidas." },
                { icon: "BookOpen", title: "Análisis de Jurisprudencia", desc: "Estudia sentencias reales de la Corte Nacional y la Corte Constitucional del Ecuador." },
                { icon: "MessageSquare", title: "Simulacros de Audiencias", desc: "Practica tus habilidades de litigación oral en juicios simulados con jueces y fiscales invitados." },
                { icon: "Award", title: "Catedráticos de Élite", desc: "Aprende directamente de magistrados, fiscales y abogados litigantes de larga trayectoria." },
            ] 
        },
        metodologia: { 
            eyebrow: "Metodología", 
            titulo: "El derecho aplicado a la realidad.", 
            descripcion: "Combina la exégesis de la ley con la resolución de expedientes reales, garantizando que el estudiante sepa cómo actuar en estrados.", 
            pasos: [
                { num: "01", title: "Doctrina", desc: "Estudio de los fundamentos jurídicos y teorías garantistas." },
                { num: "02", title: "Normativa", desc: "Análisis detallado de códigos, leyes orgánicas y la Constitución." },
                { num: "03", title: "Jurisprudencia", desc: "Búsqueda y aplicación de precedentes vinculantes a casos problema." },
                { num: "04", title: "Litigación", desc: "Elaboración de teorías del caso, interrogatorios y alegatos." },
                { num: "05", title: "Resolución", desc: "Defensa oral del expediente a través de juicios simulados." },
            ] 
        },
        testimonios: [
            { nombre: "Ab. Carlos Poveda", cargo: "Abogado Penalista", quote: "La maestría en Derecho Penal me brindó la seguridad necesaria para enfrentar juicios orales complejos. La actualización del COIP fue magistral.", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop" },
            { nombre: "Dra. Eliana Sánchez", cargo: "Jueza Multicompetente", quote: "Decidí cursar el programa para refrescar mis conocimientos y me sorprendió gratamente el alto rigor académico y el nivel de debate en los foros.", avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&h=200&fit=crop" },
            { nombre: "Lcda. Jimena López", cargo: "Trabajadora Social", quote: "Mi maestría me permitió escalar en el sistema judicial. El enfoque en derechos humanos y protección a vulnerables cambió mi práctica.", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop" },
        ], 
        faq: [
            { q: "¿Requiero ser Abogado para postular?", a: "Para maestrías como Derecho Penal o Procesal, sí, se requiere el título de Abogado. Para otros programas (ej. Trabajo Social) admitimos carreras afines de Ciencias Sociales." },
            { q: "¿El componente práctico cómo se realiza online?", a: "Se realizan análisis de expedientes escaneados, redacción de providencias y simulaciones de audiencias vía videoconferencia en tiempo real." },
            { q: "¿Cuánto dura el programa?", a: "Generalmente nuestras maestrías duran 12 meses, divididos en módulos intensivos diseñados para profesionales en ejercicio." },
            { q: "¿Las tutorías son personalizadas?", a: "Sí, tendrás asignado un tutor metodológico y un tutor disciplinar para acompañarte en la elaboración de tu tesis o artículo de grado." }
        ]
    },
};

export const ESCUELAS_LIST = Object.values(ESCUELAS);
