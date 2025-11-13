import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface OpcionRegalo {
  descripcion?: string
  imagen_url?: string
  url_producto?: string
}

export interface Deseo {
  id?: string
  usuario: string
  opciones: OpcionRegalo[]
  actualizado_en?: string
}

export const USUARIOS = [
  'ANGEL PAPA',
  'PATY MAMA',
  'PATITO HIJA',
  'CHANTY',
  'BIBI',
  'ANGEL',
  'PERA NOVIO DE BIBI',
  'JUAN LUIS',
  'BLANCA',
  'BRENDA',
  'ADALET',
  'ALE',
  'DAVID',
  'IVAN',
  'JULIO',
  'VERO',
  'JULITA',
  'MARTHA',
  'ISMAEL',
  'CRISTIAN',
  'RAFA',
  'ODETT',
  'GOYITA',
  'EVA',
] as const
