import { useId } from 'react'
import { useTranslate } from '../../i18n/index.js'
import { chatFontSizes, setChatFontSize, useSettings } from '../../services/settings.js'
import { Modal } from '../base/Modal.js'
import styles from './FontSizeDialog.module.css'

export const FontSizeDialog = ({ onClose }: { onClose: () => void }) => {
  const t = useTranslate()
  const setting = useSettings((state) => state.chatFontSize)
  const { followSystem, percent } = setting
  const ticksId = useId()
  const sizeLabel = percent === 100 ? t('settingsFontSizeStandard') : `${percent}%`

  return (
    <Modal
      title={t('settingsFontSize')}
      closable
      className={styles.dialog}
      mainClassName={styles.main}
      onClose={onClose}
    >
      <div className={styles.preview}>
        <p className={styles.previewBubble}>{t('settingsFontSizePreview')}</p>
        <p className={styles.previewReply}>{t('settingsFontSizePreviewReply')}</p>
      </div>
      <div className={styles.controls}>
        <label className={styles.system}>
          {t('settingsFontSizeSystem')}
          <input
            className={styles.switch}
            type="checkbox"
            role="switch"
            checked={followSystem}
            autoFocus
            onChange={(event) =>
              setChatFontSize({ ...setting, followSystem: event.target.checked })
            }
          />
        </label>
        <div className={styles.sliderLabels} aria-hidden="true">
          <span>A</span>
          <span>{followSystem ? t('settingsFontSizeStandard') : sizeLabel}</span>
          <span className={styles.largeLabel}>A</span>
        </div>
        <input
          className={styles.slider}
          type="range"
          min={0}
          max={chatFontSizes.length - 1}
          value={chatFontSizes.indexOf(followSystem ? 100 : percent)}
          list={ticksId}
          disabled={followSystem}
          aria-label={t('settingsFontSize')}
          aria-valuetext={followSystem ? t('settingsFontSizeSystem') : sizeLabel}
          onChange={(event) =>
            setChatFontSize({ ...setting, percent: chatFontSizes[event.target.valueAsNumber] })
          }
        />
        <datalist id={ticksId}>
          {chatFontSizes.map((size, index) => (
            <option key={size} value={index} />
          ))}
        </datalist>
      </div>
    </Modal>
  )
}
