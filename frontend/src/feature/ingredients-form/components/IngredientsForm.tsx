import DeleteDialog from '../../../library/feedback/DeleteDialog'
import { useId, useState } from 'react'
import '@fontsource/brygada-1918/cyrillic-700.css'
import ProductsListModal from '../../productsList/ProductsListModal'
import type { Product } from '../../productsList/model/Product'
import type { IngredientsFormState } from '../hooks/useIngredientsForm'
import { createIngredientRow, validateIngredients } from '../model/ingredientsValidation'
import type { IngredientRow, IngredientRowErrors } from '../model/ingredientsValidation'
import IngredientFormRow from './IngredientFormRow'
import './IngredientsForm.css'

type Props = {
  /** Состояние формы из useIngredientsForm(). */
  form: IngredientsFormState
  /** Блокирует все поля (например, пока идёт сохранение). */
  disabled?: boolean
  savedRows?: IngredientRow[]
  onAddRow?: (row: IngredientRow) => Promise<boolean>
  onDeleteRow?: (id: number) => Promise<boolean>
  emptyError?: string
  /** Заголовок панели. */
  title?: string
  /** Дополнительный класс корневого элемента — например, для внешних отступов. */
  className?: string
}

type Draft = { row: IngredientRow; isNew?: boolean; errors?: IngredientRowErrors }

export default function IngredientsForm({ form, disabled, savedRows, onAddRow, onDeleteRow, title = 'Ингредиенты', className, emptyError }: Props) {
  const editRows = savedRows !== undefined
  const { errors, updateRow, removeRow, addRow } = form
  const [localEdits, setLocalEdits] = useState<Record<string, IngredientRow>>({})
  const rows = savedRows?.map(row => localEdits[row.key] ?? row) ?? form.rows
  const [pickerRowKey, setPickerRowKey] = useState<string | null>(null)
  const [deletedRow, setDeletedRow] = useState<string | null>(null)
  const [removeKey, setRemoveKey] = useState<string | null>(null)
  const [drafts, setDrafts] = useState<Record<string, Draft>>({})
  const titleId = useId()
  const visibleRows = [...rows, ...Object.values(drafts).filter(draft => draft.isNew).map(draft => draft.row)]
  const pickerRow = visibleRows.find(row => row.key === pickerRowKey) ?? null
  const pickerProduct = pickerRow && (drafts[pickerRow.key]?.row ?? pickerRow).product

  function addIngredient() {
    if (!editRows) {
      addRow()
      return
    }
    const row = createIngredientRow()
    setDrafts(current => ({ ...current, [row.key]: { row, isNew: true } }))
  }

  function changeDraft(key: string, patch: Partial<IngredientRow>) {
    setDrafts(current => {
      const draft = current[key]
      return draft ? { ...current, [key]: { ...draft, row: { ...draft.row, ...patch }, errors: undefined } } : current
    })
  }

  async function saveDraft({ row, isNew }: Draft) {
    const rowErrors = validateIngredients([...rows.filter(item => item.key !== row.key), row])[row.key]
    if (rowErrors) {
      setDrafts(current => ({ ...current, [row.key]: { row, isNew, errors: rowErrors } }))
      return
    }
    if (isNew) {
      if (!await onAddRow?.(row)) return
    } else {
      setLocalEdits(current => ({ ...current, [row.key]: row }))
    }
    finishEdit(row.key)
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

      {visibleRows.length > 0 ? (
        <>
          <div className="ingf__head" aria-hidden="true">
            <span>Название ингредиента *</span>
            <span>Единица измерения *</span>
            <span>Кол-во *</span>
            <span />
          </div>

          <ul className="ingf__rows">
            {visibleRows.map((row, index) => {
              const draft = drafts[row.key]
              return (
                <IngredientFormRow
                  key={row.key}
                  row={draft?.row ?? row}
                  errors={draft ? draft.errors : errors[row.key]}
                  number={index + 1}
                  locked={editRows && !draft}
                  onEdit={editRows ? () => setDrafts(current => ({ ...current, [row.key]: { row } })) : undefined}
                  onSave={draft ? () => saveDraft(draft) : undefined}
                  onCancel={draft ? () => finishEdit(row.key) : undefined}
                  onChooseProduct={() => setPickerRowKey(row.key)}
                  onFieldChange={(field, value) => {
                    if (editRows) changeDraft(row.key, { [field]: value })
                    else updateRow(row.key, { [field]: value }, field)
                  }}
                  onRemove={() => setRemoveKey(row.key)}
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
        <button type="button" className="ingf__add" onClick={addIngredient}>Добавить ингредиент</button>
        <span className="ingf__hint">* Обязательные поля</span>
      </div>

      {removeKey !== null && <DeleteDialog
        title="Подтвердите удаление ингредиента"
        onCancel={() => setRemoveKey(null)}
        onConfirm={async () => {
          const row = rows.find(item => item.key === removeKey)
          setRemoveKey(null)
          if (!row) return
          if (row.ingredientId !== undefined) {
            if (!await onDeleteRow?.(row.ingredientId)) return
          } else removeRow(removeKey)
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
      onAnimationEnd={() => setDeletedRow(null)}>Ингредиент удалён</div>}
    </div>
  )
}
