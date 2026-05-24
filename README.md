# 🎓 Chatbot Web Inteligente para Consulta del Estatuto Orgánico de la UASD

Aplicación web interactiva que utiliza Inteligencia Artificial para responder consultas sobre el Estatuto Orgánico de la Universidad Autónoma de Santo Domingo (UASD).

## 📋 Características

✅ **Interfaz moderna y responsive** - Diseño adaptable a cualquier dispositivo
✅ **Procesamiento de lenguaje natural** - Entiende preguntas en lenguaje coloquial
✅ **Búsqueda semántica** - Encuentra respuestas relevantes en el Estatuto
✅ **Preguntas sugeridas** - 40+ preguntas predefinidas sobre temas del Estatuto
✅ **Historial de conversación** - Sigue el contexto de múltiples preguntas
✅ **Dual AI Support** - Usa Gemini (online) u Ollama (local)

## 🛠️ Tecnologías Utilizadas

### Frontend
- **Next.js 14** - Framework React moderno
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos responsivos
- **React** - Componentes reutilizables

### Backend
- **Next.js API Routes** - Serverless functions
- **Node.js** - Runtime de JavaScript

### Inteligencia Artificial
- **Google Gemini API** - Modelo LLM (online, gratuito)
- **Ollama** - Modelos LLM locales (offline, ilimitado)
- **PDF Parser** - Extracción de contenido del Estatuto

### Base de Datos
- **Búsqueda en memoria** - Indexación simple del Estatuto
- *(Opcional)* PostgreSQL o MongoDB para almacenar historial

## 📦 Requisitos Previos

- Node.js v18 o superior
- npm o yarn
- Git

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/kmoquetemercado-collab/proyecto-uasd-estatuto-chatbot-web.git
cd proyecto-uasd-estatuto-chatbot-web
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Descargar el Estatuto Orgánico

- Descarga el PDF del Estatuto desde: https://postgrado.uasd.edu.do/wp-content/uploads/2024/06/ESTATUTO-ORGANICO-UASD.pdf
- Copia el archivo como `public/estatuto.pdf` en tu proyecto

```bash
# Crear carpeta si no existe
mkdir -p public

# Guardar el PDF como estatuto.pdf en la carpeta public
```

### 4. Configurar variables de entorno

Copia `.env.example` a `.env.local` y configura según tu elección:

#### Opción A: Usar Google Gemini (Recomendado para producción)

```bash
cp .env.example .env.local
```

Edita `.env.local`:

```env
GEMINI_API_KEY=tu_api_key_aqui
AI_PROVIDER=gemini
```

**Para obtener tu Gemini API Key:**
1. Ir a https://ai.google.dev/
2. Hacer clic en "Get API Key"
3. Crear un nuevo proyecto o usar uno existente
4. Generar una API Key
5. Copiar la key a tu `.env.local`

#### Opción B: Usar Ollama (Para desarrollo local sin límites)

1. Descargar Ollama desde https://ollama.ai/
2. Instalar e iniciar Ollama
3. Descargar un modelo:

```bash
ollama pull neural-chat
# o
ollama pull mistral
```

4. Editar `.env.local`:

```env
OLLAMA_API_URL=http://localhost:11434
OLLAMA_MODEL=neural-chat
AI_PROVIDER=ollama
```

## 🏃 Ejecutar la Aplicación

### Modo Desarrollo

```bash
npm run dev
```

Abre http://localhost:3000 en tu navegador.

### Modo Producción

```bash
npm run build
npm start
```

## 📝 Estructura del Proyecto

```
.
├── app/
│   ├── api/
│   │   ├── chat/route.ts              # Endpoint principal del chatbot
│   │   └── suggested-questions/route.ts
│   ├── layout.tsx                     # Layout principal
│   ├── page.tsx                       # Página de inicio
│   └── globals.css                    # Estilos globales
├── components/
│   ├── ChatBox.tsx                    # Área de mensajes
│   ├── InputField.tsx                 # Campo de entrada
│   ├── Header.tsx                     # Encabezado
│   ├── MessageBubble.tsx              # Estilo de mensajes
│   ├── Loading.tsx                    # Indicador de carga
│   └── SuggestedQuestions.tsx         # Preguntas sugeridas
├── lib/
│   ├── gemini.ts                      # Integración Gemini
│   ├── ollama.ts                      # Integración Ollama
│   ├── pdf-processor.ts               # Procesador PDF
│   └── utils.ts                       # Funciones auxiliares
├── public/
│   └── estatuto.pdf                   # Estatuto Orgánico (descargar)
├── .env.example                       # Variables de entorno ejemplo
├── .env.local                         # Variables de entorno (no versionar)
├── package.json                       # Dependencias
├── tsconfig.json                      # Configuración TypeScript
├── tailwind.config.ts                 # Configuración Tailwind
└── README.md                          # Este archivo
```

## 🎯 Cómo Funciona

### Flujo de una Pregunta

1. **Usuario escribe pregunta** en el campo de entrada
2. **Frontend envía pregunta** al endpoint `/api/chat`
3. **Backend extrae contexto** del Estatuto basándose en palabras clave
4. **IA procesa la pregunta** con el contexto relevante
5. **Se retorna respuesta** coherente y fundamentada
6. **Interfaz muestra respuesta** en el chat

### Arquitectura RAG (Retrieval Augmented Generation)

```
Pregunta del Usuario
        ↓
[Búsqueda de Contexto]
        ↓
Secciones relevantes del Estatuto
        ↓
[IA: Gemini/Ollama]
        ↓
Respuesta Generada
        ↓
Mostrar al Usuario
```

## 🔑 Variables de Entorno

| Variable | Descripción | Valores |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Tu API key de Google Gemini | string |
| `OLLAMA_API_URL` | URL donde corre Ollama | URL (default: http://localhost:11434) |
| `OLLAMA_MODEL` | Modelo de Ollama a usar | string (default: neural-chat) |
| `AI_PROVIDER` | Proveedor de IA a usar | `gemini` o `ollama` |
| `NEXT_PUBLIC_API_URL` | URL pública del servidor | URL |

## 📝 Ejemplos de Preguntas

El chatbot puede responder preguntas como:

- "¿Qué es la UASD?"
- "¿Cuáles son los derechos de los estudiantes?"
- "¿Quiénes integran el Consejo Universitario?"
- "¿Qué establece el Estatuto sobre la autonomía universitaria?"
- "¿Cuáles son las funciones del Rector?"
- Y muchas más...

## 🛠️ Desarrollo

### Agregar una nueva pregunta sugerida

Edita `app/api/suggested-questions/route.ts`:

```typescript
const SUGGESTED_QUESTIONS = [
  '¿Pregunta existente?',
  '¿Tu nueva pregunta?', // Agregar aquí
]
```

### Personalizar estilos

Edita `app/globals.css` o `tailwind.config.ts`

### Cambiar modelo de IA

Edita `.env.local`:

```bash
# Para cambiar de Gemini a Ollama
AI_PROVIDER=ollama
```

## 🐛 Troubleshooting

### Error: "GEMINI_API_KEY not found"

- Asegúrate de tener `.env.local` correctamente configurado
- Verifica que la API key sea válida
- Reinicia el servidor de desarrollo

### Error: "Ollama no está disponible"

- Descarga Ollama desde https://ollama.ai/
- Instala y abre la aplicación
- Ejecuta: `ollama pull neural-chat`
- Verifica que Ollama corra en `http://localhost:11434`

### Error: "Archivo de Estatuto no encontrado"

- Descarga el PDF desde https://postgrado.uasd.edu.do/wp-content/uploads/2024/06/ESTATUTO-ORGANICO-UASD.pdf
- Guarda como `public/estatuto.pdf`
- Reinicia el servidor

### Respuestas no relacionadas con el Estatuto

- La IA podría estar alucinando
- Usa prompts más específicos
- Aumenta el contenido de contexto en `pdf-processor.ts`

## 📱 Responsive Design

La aplicación es totalmente responsive:
- ✅ Computadora (1920px+)
- ✅ Tablet (768px - 1024px)
- ✅ Móvil (320px - 767px)

## 🚀 Despliegue

### Vercel (Recomendado)

1. Sube tu código a GitHub
2. Conecta tu repo en https://vercel.com
3. Agrega variables de entorno en configuración de Vercel
4. Deploy automático

### Otros Hosting

```bash
# Build
npm run build

# Start
npm start
```

**Nota:** Ollama no funcionará en serverless. Usa Gemini para producción.

## 📚 Recursos

- [Google Gemini API Docs](https://ai.google.dev/)
- [Ollama Docs](https://github.com/ollama/ollama)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

## 📄 Licencia

Este proyecto es parte del Proyecto Final del Laboratorio de Lenguaje de Programación III - Web de la UASD.

## 👤 Autor

**Kimberly Moquete Mercado**
- Matrícula: 100573552
- Profesor: Radhames Silverio González
- Universidad: Universidad Autónoma de Santo Domingo (UASD)

## 🤝 Soporte

Si tienes preguntas o problemas, abre un issue en GitHub.

---

**¡Gracias por usar el Chatbot UASD!** 🎓
