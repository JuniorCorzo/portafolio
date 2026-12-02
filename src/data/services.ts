// Services — mapped from PRINCIPLES with business-landing structure
export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  icon: string;
  title: string;
  description: string;
  answerFirst: string;
  tech: string[];
  faqs: ServiceFaq[];
}

export const SERVICES: Service[] = [
  {
    slug: "desarrollo-full-stack",
    icon: "lucide:layout-grid",
    title: "Desarrollo Full Stack en Colombia",
    description:
      "Desarrollo de aplicaciones web y plataformas a medida en Colombia: frontend React/Astro, backend robusto y despliegue cloud optimizado para negocios.",
    answerFirst:
      "El desarrollo full stack en Colombia combina interfaces modernas en React o Astro con backends escalables en Node.js o Java Spring Boot y bases de datos PostgreSQL. Entrego aplicaciones web a medida listas para producción, optimizadas para Core Web Vitals, SEO técnico y despliegue continuo en Cloudflare o AWS.",
    tech: ["Angular", "React", "Node.js", "PostgreSQL", "Astro"],
    faqs: [
      {
        question: "¿Cuánto tiempo toma desarrollar una aplicación web full stack a medida?",
        answer:
          "Un MVP funcional suele tomar entre 4 y 8 semanas dependiendo del alcance, integraciones externas (pagos, DIAN, OAuth) y requerimientos de diseño. Trabajamos con entregas incrementales semanales en producción.",
      },
      {
        question: "¿Qué stack tecnológico utilizas para proyectos full stack?",
        answer:
          "Selecciono el stack según el dominio del negocio: Astro o React/Angular con TypeScript en el frontend, Node.js (NestJS) o Java 21 (Spring Boot) en el backend, PostgreSQL como base de datos principal y despliegue en Cloudflare Workers, Vercel o VPS Linux con Docker.",
      },
      {
        question: "¿El desarrollo incluye optimización SEO y despliegue en producción?",
        answer:
          "Sí. Cada aplicación se entrega con Core Web Vitals optimizados (LCP menor a 2 segundos), meta etiquetas, datos estructurados JSON-LD, SSL automático y pipeline CI/CD configurado.",
      },
    ],
  },
  {
    slug: "desarrollo-backend",
    icon: "lucide:server",
    title: "Desarrollo Backend y APIs en Colombia",
    description:
      "Arquitectura de backend empresarial y APIs de alto rendimiento en Colombia: Java, Spring Boot, microservicios y bases de datos escalables para empresas.",
    answerFirst:
      "El desarrollo backend en Colombia permite construir APIs REST, microservicios y sistemas empresariales de alta disponibilidad con Java 21, Spring Boot, NestJS y PostgreSQL. Diseño arquitecturas hexagonales seguras bajo estándares OWASP, integraciones con facturación electrónica DIAN o pasarelas de pago, y despliegues contenerizados en AWS.",
    tech: ["Java", "NestJS", "AWS"],
    faqs: [
      {
        question: "¿Por qué elegir Java 21 y Spring Boot o NestJS para un backend empresarial?",
        answer:
          "Java 21 con Spring Boot ofrece tipado estático robusto, concurrencia eficiente, madurez en seguridad (Spring Security) y rendimiento predecible para sistemas críticos. NestJS es ideal cuando el equipo comparte TypeScript entre frontend y backend.",
      },
      {
        question: "¿Realizas integraciones con facturación electrónica DIAN y pasarelas de pago?",
        answer:
          "Sí. Tengo experiencia probada integrando APIs de facturación electrónica DIAN (XML/UBL, OAuth y emisión asíncrona como en FactusDependency), además de pasarelas de pago, webhooks y sistemas ERP.",
      },
      {
        question: "¿Cómo garantizas la seguridad y escalabilidad de las APIs?",
        answer:
          "Aplico Arquitectura Hexagonal para aislar la lógica de negocio, autenticación stateless con JWT RS256, control de acceso RBAC, validación estricta de entradas según OWASP Top 10, caching con Redis y pruebas automatizadas.",
      },
    ],
  },
  {
    slug: "consultorias",
    icon: "lucide:compass",
    title: "Consultoría de Software y Arquitectura",
    description:
      "Consultoría técnica en Colombia: auditoría de arquitectura de software, migración a microservicios, optimización de rendimiento y buenas prácticas OWASP.",
    answerFirst:
      "La consultoría de software y arquitectura ayuda a startups y empresas en Colombia a eliminar cuellos de botella, reducir deuda técnica y escalar sistemas existentes. Realizo auditorías de código, diseño de arquitectura hexagonal, optimización de Core Web Vitals, endurecimiento de seguridad OWASP y planes de migración sin interrupciones.",
    tech: ["Arquitectura", "Performance", "Auditoría"],
    faqs: [
      {
        question: "¿Qué entregables incluye una auditoría de arquitectura o código?",
        answer:
          "Recibes un diagnóstico técnico priorizado por impacto y riesgo, detección de antipatrones, vulnerabilidades OWASP, cuellos de botella en base de datos o red, y un roadmap accionable para tu equipo de ingeniería.",
      },
      {
        question: "¿Cuándo conviene migrar un monolito a microservicios?",
        answer:
          "Solo cuando el tamaño del equipo o las necesidades de escalado independiente justifican la complejidad operativa. En la mayoría de startups primero estructuramos un monolito modular limpio para acelerar entregas sin quemar presupuesto.",
      },
      {
        question: "¿Puedes acompañar al equipo interno durante la refactorización?",
        answer:
          "Sí. Ofrezco sesiones de mentoría, revisiones de Pull Requests, definición de estándares de testing (TDD) y acompañamiento técnico continuo hasta estabilizar la arquitectura.",
      },
    ],
  },
  {
    slug: "agentes-ia",
    icon: "lucide:sparkles",
    title: "Desarrollo de Agentes de IA en Colombia",
    description:
      "Implementación de agentes de IA y flujos inteligentes en Colombia: soluciones con LLMs, arquitecturas RAG y automatización de procesos para negocios.",
    answerFirst:
      "El desarrollo de agentes de IA en Colombia automatiza flujos operativos, soporte y consulta de conocimiento empresarial mediante modelos LLM y arquitecturas RAG. Integro OpenAI, Anthropic o Google Gemini con tus bases de datos y APIs internas, garantizando privacidad, guardrails de seguridad y baja latencia en producción.",
    tech: ["LLMs", "RAG"],
    faqs: [
      {
        question: "¿Qué diferencia hay entre un chatbot genérico y un agente de IA con RAG?",
        answer:
          "Un chatbot genérico solo conversa con el conocimiento base del modelo. Un agente con RAG (Retrieval-Augmented Generation) consulta documentación, bases de datos y APIs reales de tu empresa mediante búsqueda semántica y ejecuta acciones concretas con mínima alucinación.",
      },
      {
        question: "¿Cómo se protege la privacidad de los datos empresariales al usar LLMs?",
        answer:
          "Implemento control de acceso por usuario, anonimización de datos sensibles antes del envío al proveedor LLM, validación de salidas con guardrails y políticas de cero retención de datos en APIs empresariales.",
      },
      {
        question: "¿Cómo se controlan los costos y la latencia de los agentes en producción?",
        answer:
          "Mediante enrutamiento de modelos según complejidad de la tarea, caching semántico de respuestas frecuentes, chunking optimizado en bases vectoriales y monitoreo continuo de tokens y tiempos de respuesta.",
      },
    ],
  },
];
