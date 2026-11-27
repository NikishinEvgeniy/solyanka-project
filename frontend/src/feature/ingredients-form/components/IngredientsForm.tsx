import DeleteDialog from '../../../library/feedback/DeleteDialog'
import { useId, useState } from 'react'
import '@fontsource/brygada-1918/cyrillic-700.css'
import ProductsListModal from '../../productsList/ProductsListModal'
import type { Product } from '../../productsList/model/Product'
import type { IngredientsFormState } from '../hooks/useIngredientsForm'
import type { IngredientRow } from '../model/ingredientsValidation'
import IngredientFormRow from './IngredientFormRow'
import './IngredientsForm.css'

type Props = {
  /** Состояние формы из useIngredientsForm(). */
  form: IngredientsFormState
  /** Блокирует все поля (например, пока идёт сохранение). */
  disabled?: boolean
  editRows?: boolean
  emptyError?: string
  /** Заголовок панели. */
  title?: string
  /** Дополнительный класс корневого элемента — например, для внешних отступов. */
  className?: string
}

export default function IngredientsForm({ form, disabled, editRows, title = 'Ингредиенты', className, emptyError }: Props) {
  const { rows, errors, updateRow, removeRow, addRow } = form
  const [pickerRowKey, setPickerRowKey] = useState<string | null>(null)
  const [deletedRow, setDeletedRow] = useState<string | null>(null)
  const [removeKey, setRemoveKey] = useState<string | null>(null)
  const [drafts, setDrafts] = useState<Partial<Record<string, IngredientRow>>>({})
  const titleId = useId()
  const pickerRow = rows.find((row) => row.key === pickerRowKey) ?? null
  const pickerProduct = pickerRow && (drafts[pickerRow.key] ?? pickerRow).product

  function changeDraft(key: string, patch: Partial<IngredientRow>) {
    setDrafts(current => {
      const draft = current[key]
      return draft ? { ...current, [key]: { ...draft, ...patch } } : current
    })
  }

  function finishEdit(key: string) {
    setDrafts(current => {
      const remaining = { ...current }
      delete remaining[key]
      return remaining
    })
  }

  function selectProduct(product: Product) {
    if (pickerRow) {
      if (editRows) changeDraft(pickerRow.key, { product })
      else updateRow(pickerRow.key, { product }, 'product')
    }
    setPickerRowKey(null)
  }

  return (
    <div className={className}>
    <fieldset className={editRows ? 'ingf ingf--editable' : 'ingf'} disabled={disabled} aria-labelledby={titleId}>
      <h2 className="ingf__title" id={titleId}>{title}</h2>

      {rows.length > 0 ? (
        <>
          <div className="ingf__head" aria-hidden="true">
            <span>Название ингредиента *</span>
            <span>Единица измерения *</span>
            <span>Количество *</span>
            <span />
          </div>

          <ul className="ingf__rows">
            {rows.map((row, index) => {
              const draft = drafts[row.key]
              return (
                <IngredientFormRow
                  key={row.key}
                  row={draft ?? row}
                  errors={errors[row.key]}
                  number={index + 1}
                  locked={editRows && !draft}
                  onEdit={editRows ? () => setDrafts(current => ({ ...current, [row.key]: row })) : undefined}
                  onSave={draft ? () => {
                    updateRow(row.key, draft)
                    finishEdit(row.key)
                  } : undefined}
                  onCancel={draft ? () => finishEdit(row.key) : undefined}
                  onChooseProduct={() => setPickerRowKey(row.key)}
                  onFieldChange={(field, value) => {
                    if (editRows) changeDraft(row.key, { [field]: value })
                    else updateRow(row.key, { [field]: value }, field)
                  }}
                  onRemove={() => {
                    if (editRows) removeRow(row.key)
                    else setRemoveKey(row.key)
                  }}
                />
              )
            })}
          </ul>
        </>
      ) : (
        emptyError
          ? <p className="ingf__error" role="alert">{emptyError}</p>
          : <p className="ingf__empty">Ингредиенты пока не добавлены</p>
      )}

      <div className="ingf__footer">
        <button type="button" className="ingf__add" onClick={addRow}>Добавить ингредиент</button>
        <span className="ingf__hint">* Обязательные поля</span>
      </div>

      {removeKey !== null && <DeleteDialog
        title="Подтвердите удаление ингредиента"
        onCancel={() => setRemoveKey(null)}
        onConfirm={() => {
          removeRow(removeKey)
          setRemoveKey(null)
          setDeletedRow(removeKey)
        }}
      />}
      <ProductsListModal
        isOpen={pickerRow !== null}
        selectedId={pickerProduct?.id}
        onClose={() => setPickerRowKey(null)}
        onSelect={selectProduct}
      />
    </fieldset>
    {deletedRow && <div key={deletedRow} role="status" className="success-notice ingredient-notice"
      onAnimationEnd={() => setDeletedRow(null)}>Ингредиент удален</div>}
    </div>
  )
}
