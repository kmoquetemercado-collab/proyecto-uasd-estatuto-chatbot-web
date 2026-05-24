// Procesador de PDF para extraer contenido del Estatuto
import pdfParse from 'pdf-parse'
import fs from 'fs'
import path from 'path'

let cachedEstatutoContent: string | null = null

/**
 * Extrae el texto del PDF del Estatuto
 * @param pdfPath - Ruta del archivo PDF
 */
export async function extractPdfContent(pdfPath: string): Promise<string> {
  try {
    // Verificar si ya está en caché
    if (cachedEstatutoContent) {
      return cachedEstatutoContent
    }

    // Leer archivo PDF
    const fileBuffer = fs.readFileSync(pdfPath)

    // Parsear PDF
    const pdfData = await pdfParse(fileBuffer)

    // Obtener texto
    let text = pdfData.text

    // Limpiar el texto
    text = text
      .replace(/\s+/g, ' ') // Reemplazar espacios múltiples
      .replace(/\n\n+/g, '\n') // Reducir saltos de línea múltiples
      .trim()

    // Cachear el resultado
    cachedEstatutoContent = text

    return text
  } catch (error) {
    console.error('Error al procesar PDF:', error)
    throw new Error('Error al extraer contenido del PDF del Estatuto')
  }
}

/**
 * Obtiene el path del archivo del Estatuto
 */
export function getEstatutoPath(): string {
  return path.join(process.cwd(), 'public', 'estatuto.pdf')
}

/**
 * Busca secciones relevantes del Estatuto basándose en una consulta
 * @param query - Consulta del usuario
 * @param estatutoContent - Contenido completo del Estatuto
 * @param maxLength - Máximo de caracteres a retornar
 */
export function findRelevantSections(
  query: string,
  estatutoContent: string,
  maxLength: number = 2000
): string {
  try {
    // Convertir a minúsculas para búsqueda insensible a mayúsculas
    const lowerQuery = query.toLowerCase()
    const lowerContent = estatutoContent.toLowerCase()

    // Palabras clave de la consulta
    const keywords = lowerQuery.split(/\s+/).filter((word) => word.length > 3)

    // Buscar coincidencias
    let relevantText = ''
    for (const keyword of keywords) {
      const regex = new RegExp(`[^.!?]*${keyword}[^.!?]*[.!?]`, 'gi')
      const matches = estatutoContent.match(regex)
      if (matches) {
        relevantText += matches.join(' ') + ' '
      }
    }

    // Truncar si es necesario
    if (relevantText.length > maxLength) {
      relevantText = relevantText.substring(0, maxLength) + '...'
    }

    return relevantText || 'No se encontraron secciones relevantes'
  } catch (error) {
    console.error('Error al buscar secciones relevantes:', error)
    return ''
  }
}

/**
 * Carga y prepara el contenido del Estatuto
 */
export async function loadEstatutoContent(): Promise<string> {
  try {
    const estatutoPath = getEstatutoPath()

    // Verificar si el archivo existe
    if (!fs.existsSync(estatutoPath)) {
      console.warn(`Archivo de Estatuto no encontrado en ${estatutoPath}`)
      return ''
    }

    return await extractPdfContent(estatutoPath)
  } catch (error) {
    console.error('Error al cargar contenido del Estatuto:', error)
    return ''
  }
}
