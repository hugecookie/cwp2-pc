import type { CwpApi } from '../../preload'

declare global {
  interface Window {
    cwp?: CwpApi
  }
}

export {}
