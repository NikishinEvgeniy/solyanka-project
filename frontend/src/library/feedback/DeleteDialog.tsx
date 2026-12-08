import { useEffect, useId, useRef } from 'react'
import './feedback.css'

type Props = {
  title: string
  onCancel: () => void
  onConfirm: () => void
  pending?: boolean
  errorMessage?: string
}

export default function DeleteDialog({ title, onCancel, onConfirm, pending, errorMessage }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} className="delete-dialog" aria-labelledby={id} onCancel={event => {
    event.preventDefault()
    if (!pending) onCancel()
  }}>
    <div className="delete-dialog-panel">
    <h2 id={id}>{title}</h2>
    <div className="delete-dialog-actions">
      <button id="delete-dialog-confirm" type="button" disabled={pending} onClick={onConfirm}>Удалить</button>
      <button id="delete-dialog-cancel" type="button" disabled={pending} autoFocus onClick={onCancel}>Отмена</button>
    </div>
    </div>
    {errorMessage && <p className="delete-dialog-error" role="alert">{errorMessage}</p>}
  </dialog>
}
