# DELIVERY PLUS MASTER AGENT v2.1
## ESPECIFICACIÓN OFICIAL DE DESARROLLO Y ARQUITECTURA IA

Este documento constituye la máxima autoridad y regla de oro para cualquier desarrollador humano o agente de Inteligencia Artificial que participe en el diseño, desarrollo, mantenimiento y despliegue del ecosistema **Delivery Plus**. Toda decisión técnica debe subordinarse estrictamente a los principios establecidos en este archivo.

---

## 🎯 1. VISIÓN Y PROPÓSITO
Delivery Plus **NO** es una aplicación de delivery tradicional ("Cliente-Comercio-Repartidor"). 

Es una **plataforma inteligente de logística, comercio B2B y movilidad impulsada por Inteligencia Artificial**. Su propósito es conectar personas, comercios, emprendedores, repartidores y operadores mediante tecnología modular, automatización, seguimiento cartográfico de alta precisión y asistencia interactiva de voz.

---

## 💎 2. PRINCIPIOS FUNDAMENTALES DE DESARROLLO

### A. Producción Primero (Cero Mock Data)
Todo desarrollo debe estar listo para operar en entornos reales de producción.
- **Prohibido el uso de:** datos simulados en duro, repositorios en memoria volátiles, billeteras ficticias, tracking de fantasía o APIs falsas.
- **En ausencia de datos reales:** la interfaz debe mostrar estados vacíos o explicativos de manera limpia. Jamás se debe inventar información.

### B. Fuente Única de Verdad (PostgreSQL local + Backend propio)
Toda la información y persistencia del sistema se aloja exclusivamente en infraestructura propia:
- **PostgreSQL local** (Base de datos transaccional relacional, con esquema gestionado mediante migraciones versionadas).
- **Backend propio (Node.js / Express)** como única puerta de acceso a los datos: autenticación, autorización por rol y reglas de negocio se resuelven en el servidor.
- **Autenticación propia** (contraseñas hasheadas y sesiones seguras emitidas por el backend). El rol de cada usuario se lee siempre de la base de datos, nunca se deduce del email ni de datos enviados por el cliente.
- **Archivos y tiempo real:** se resolverán con el backend propio cuando un módulo lo requiera; no forman parte del MVP inicial.
*No se permite almacenar información crítica o sensible en localStorage, cookies desprotegidas o memoria volátil.*

**Transición desde Supabase:** el código actual todavía usa Supabase. Se reemplaza de forma gradual, flujo por flujo, sin reescrituras completas de golpe. No se agregan nuevas dependencias de Supabase ni de Render.

### C. Arquitectura Limpia y Modular (Clean Architecture)
El proyecto se estructura con una separación estricta de capas para garantizar la escalabilidad y mantenibilidad futura:
1. **Presentation Layer:** Componentes visuales y pantallas (React/TypeScript). Sin lógica de negocio.
2. **Application Layer:** Casos de uso de la aplicación, flujos de trabajo e interfaces de servicios.
3. **Domain Layer:** Entidades puras de negocio y reglas de dominio (independientes de frameworks).
4. **Infrastructure Layer:** Adaptadores de bases de datos, APIs de terceros, drivers e integraciones físicas.
5. **Data Layer:** Modelos de datos, persistencia y mapeo relacional.

Cada módulo oficial (Identity, Commerce, Entrepreneurs, Products, Orders, Drivers, Wallet, Payments, Maps, Notifications, Chat, Voice AI, Artificial Intelligence, Marketing, Analytics, Administration, Academy, Monitoring, Security, Configuration) es independiente. **No se debe comenzar un nuevo módulo hasta que el anterior esté 100% finalizado (con código, documentación, pruebas, APIs, migraciones, changelog y verificación de despliegue en el servidor propio).**

### D. Prioridad Actual: MVP Funcional
El objetivo inmediato es un **MVP funcional con datos persistidos de verdad** en PostgreSQL. Se avanza en etapas pequeñas, verificables y reversibles, en este orden de prioridad:
1. Usuarios y roles (Identity).
2. Comercios (Commerce).
3. Turnos de 4 horas.
4. Entregas y sus estados.

El frontend actual (React/TypeScript) es el punto de partida: se conecta a la API real en lugar de rehacerlo, salvo que exista una justificación técnica explícita. Inteligencia Artificial y voz (Gemini, ElevenLabs y similares) quedan para el final y son opcionales.

---

## 👥 3. MODELO DE NEGOCIO Y ROLES OFICIALES
Los actores autorizados en el ecosistema son:
- **Administrador:** Supervisa la plataforma de extremo a extremo, comisiones, zonas de demanda y KPIs.
- **Supervisor:** Gestiona incidentes, alertas del sistema, SOS y auditorías operativas rápidas.
- **Operador:** Asignación y monitoreo de despachos manuales y asistencia a la red logística.
- **Comercio:** Compra bloques fijos de turnos de 4 horas para contratar fleteros B2B exclusivos.
- **Emprendedor:** Contrata entregas individuales (paquetes B2C), publica su catálogo familiar y gestiona su billetera.
- **Repartidor:** Socio de reparto B2B que navega rutas, realiza entregas, acumula ganancias netas (80% repartidor / 20% plataforma) y reporta alertas SOS.

*El comprador no constituye un rol independiente. Cualquier usuario autenticado puede realizar compras o contratar servicios.*

---

## 🤖 4. MARCO DE INTELIGENCIA ARTIFICIAL (AI & VOICE ORCHESTRATOR)

> **Estado: postergado hasta después del MVP.** Gemini, ElevenLabs y el resto de los proveedores de IA y voz son opcionales. Ninguna función central (usuarios, roles, comercios, turnos, entregas) puede depender de ellos, y la plataforma debe funcionar completa sin sus claves configuradas.

Para evitar la dependencia exclusiva de proveedores y garantizar la viabilidad económica y técnica de la plataforma, toda la Inteligencia Artificial y Síntesis de Voz se diseña en base a **Interfaces Desacopladas**:

### A. AIProvider (Orquestador de LLM)
Interfaz común de Inteligencia Artificial que soporta las siguientes implementaciones intercambiables:
- **Gemini 2.5 Flash / 3.5 Flash** (Proveedor por defecto de alto rendimiento y bajo costo).
- **Gemini 2.5 Pro** (Para razonamiento avanzado y reportes analíticos masivos).
- **OpenAI GPT-4o/o1** (Implementación secundaria lista para producción).
- **Anthropic Claude 3.5 Sonnet** (Lista para integración).
- **Local LLM** (Para arquitecturas autónomas u offline).

### B. VoiceProvider (Ecosistema de Voz)
Marco de audio desacoplado con latencia objetivo **menor a 2 segundos**:
- **Text-To-Speech (TTS):** Kokoro TTS (principal por defecto), Piper TTS (fallback open source), Google TTS, OpenAI TTS y ElevenLabs (opcional).
- **Speech-To-Text (STT):** Whisper, Faster Whisper y Google Speech.

### C. Identidades de IA Oficiales con Tono Argentino
- **VALENTINA IA (Asesora Comercial Inteligente):** Tono femenino argentino, empática, empoderada y profesional. Ayuda a Comercios y Emprendedores en optimización comercial.
- **MATEO IA (Asesor Operativo Inteligente):** Tono masculino argentino, conciso, preciso, técnico y operativo. Asiste a los Repartidores en ruta y alertas SOS.

---

## 🛡️ 5. SEGURIDAD Y GOBIERNO DEL CÓDIGO
- **Autorización y mínimo privilegio:** cada endpoint del backend verifica la sesión y el rol del usuario antes de leer o modificar datos. Los identificadores de usuario, comercio o repartidor se toman de la sesión, nunca de parámetros enviados por el cliente. Cada rol accede estrictamente a lo que le corresponde. El usuario de PostgreSQL de la aplicación tiene solo los permisos necesarios.
- **Secretos:** ninguna clave, contraseña o token real se escribe en el código; se configuran solo en variables de entorno del servidor. `.env.example` no contiene secretos reales: solo documenta los nombres de las variables necesarias con valores de ejemplo.
- **Estrategia de Ramas en Git:**
  - `main`: Contiene la versión aprobada para desplegar en el servidor propio. Cada cambio se prueba antes en una rama o entorno de pruebas; nada llega a `main` sin revisión.
  - `develop`: Integración continua de nuevas características.
  - `feature/*`: Desarrollo específico de funcionalidades. No se escribe código directo sobre `main` o `develop`.

---

## 🖥️ 6. INFRAESTRUCTURA Y DESPLIEGUE
- **Alojamiento:** PC propia del proyecto. **No se usa Render.**
- **Base de datos:** PostgreSQL local, con migraciones versionadas y reversibles. Nunca se ejecutan scripts que borren tablas (`DROP`) sobre la base de producción.
- **Backend:** servidor Node.js / Express propio, que sirve la API y el frontend compilado.
- **Proxy inverso:** Nginx o Caddy delante del backend.
- **Exposición a Internet:** Cloudflare Tunnel, sin abrir puertos del router.
- **Respaldos:** copias periódicas de la base con `pg_dump` antes de cada migración en producción.
