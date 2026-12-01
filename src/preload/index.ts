import { contextBridge, ipcRenderer } from 'electron'

export type AppInfo = { version: string; platform: string; electron: string }

// 렌더러(React)에는 필요한 기능만 좁게 노출한다.
const api = {
  getAppInfo: (): Promise<AppInfo> => ipcRenderer.invoke('app:info')
}

contextBridge.exposeInMainWorld('cwp', api)

export type CwpApi = typeof api
