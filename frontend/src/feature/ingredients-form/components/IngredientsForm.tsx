import DeleteDialog from '../../../library/feedback/DeleteDialog'
import { useId, useState } from 'react'
import '@fontsource/brygada-1918/cyrillic-700.css'
import ProductsListModal from '../../productsList/ProductsListModal'
import type { Product } from '../../productsList/model/Product'
import type { IngredientsFormState } from '../hooks/useIngredientsForm'
import IngredientFormRow from './IngredientFormRow'
import './IngredientsForm.css'

type Props = {
  /** Состояние формы из useIngredientsForm(). */
  form: IngredientsFormState
  /** Блокирует все поля (например, пока идёт сохранение). */
  disabled?: boolean
  emptyError?: string
  /** Заголовок панели. */
  title?: string
  /** Дополнительный класс корневого элемента — например, для внешних отступов. */
  className?: string
}

export default function IngredientsForm({ form, disabled, title = 'Ингредиенты', className, emptyError }: Props) {
  const { rows, errors, updateRow, removeRow, addRow } = form
  const [pickerRowKey, setPickerRowKey] = useState<string | null>(null)
  const [deletedRow, setDeletedRow] = useState<string | null>(null)
  const [removeKey, setRemoveKey] = useState<string | null>(null)
  const titleId = useId()
  const pickerRow = rows.find((row) => row.key === pickerRowKey) ?? null

  function selectProduct(product: Product) {
    if (pickerRowKey) updateRow(pickerRowKey, { product }, 'product')
    setPickerRowKey(null)
  }

  return (
    <div className={className}>
    <fieldset className="ingf" disabled={disabled} aria-labelledby={titleId}>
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
            {rows.map((row, index) => (
              <IngredientFormRow
                key={row.key}
                row={row}
                errors={errors[row.key]}
                number={index + 1}
                onChooseProduct={() => setPickerRowKey(row.key)}
                onFieldChange={(field, value) => updateRow(row.key, { [field]: value }, field)}
                onRemove={() => setRemoveKey(row.key)}
              />
            ))}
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
        selectedId={pickerRow?.product?.id}
        onClose={() => setPickerRowKey(null)}
        onSelect={selectProduct}
      />
    </fieldset>
    {deletedRow && <div key={deletedRow} role="status" className="success-notice ingredient-notice"
      onAnimationEnd={() => setDeletedRow(null)}>Ингредиент удален</div>}
    </div>
  )
}
