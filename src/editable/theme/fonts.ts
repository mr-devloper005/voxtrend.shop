import { Archivo, Roboto } from 'next/font/google'

// Self-hosted at build time by next/font: the site CSP blocks fonts.googleapis.com.
export const displayFont = Archivo({ subsets: ['latin'], weight: 'variable', variable: '--font-archivo', display: 'swap' })
export const bodyFont = Roboto({ subsets: ['latin'], weight: 'variable', variable: '--font-roboto', display: 'swap' })
