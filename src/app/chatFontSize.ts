import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core'
import { useSettings } from '../services/settings.js'

type FontScale = { scale: number }

const NativeTypography = registerPlugin<{
  getFontScale: () => Promise<FontScale>
  addListener: (
    event: 'fontScaleChange',
    listener: (value: FontScale) => void
  ) => Promise<PluginListenerHandle>
}>('NativeTypography')

/** 浏览器使用默认根字号；Android 通过桥接读取设备字号。 */
export const setupChatFontSize = () => {
  const root = document.documentElement
  let systemScale: number | undefined

  const applyFontSize = ({ followSystem, percent } = useSettings.getState().chatFontSize) => {
    const scale = followSystem ? systemScale : percent / 100
    if (scale === undefined) {
      root.style.removeProperty('--chat-font-unit')
    } else {
      root.style.setProperty('--chat-font-unit', `${scale}px`)
    }
  }

  applyFontSize()
  useSettings.subscribe((state, previous) => {
    if (state.chatFontSize !== previous.chatFontSize) {
      applyFontSize(state.chatFontSize)
    }
  })

  if (Capacitor.getPlatform() === 'android') {
    const updateSystemFontSize = ({ scale }: FontScale) => {
      if (Number.isFinite(scale) && scale > 0) {
        systemScale = scale
        applyFontSize()
      }
    }

    void NativeTypography.addListener('fontScaleChange', updateSystemFontSize)
      .then(() => NativeTypography.getFontScale())
      .then(updateSystemFontSize)
      .catch(() => {
        // 不支持原生桥接的旧版 WebView 继续使用默认根字号
      })
  }
}
