import { useEffect, useId, useRef } from 'react'
import './feedback.css'

type Props = { title: string, onCancel: () => void, onConfirm: () => void }

export default function DeleteDialog({ title, onCancel, onConfirm }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} className="delete-dialog" aria-labelledby={id} onCancel={onCancel}>
    <h2 id={id}>{title}</h2>
    <div className="delete-dialog-actions">
      <button id="delete-dialog-confirm" type="button" onClick={onConfirm}>Удалить</button>
      <button id="delete-dialog-cancel" type="button" autoFocus onClick={onCancel}>Отмена</button>
    </div>
  </dialog>
}
