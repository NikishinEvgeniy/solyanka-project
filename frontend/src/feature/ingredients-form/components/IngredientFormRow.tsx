import checkIcon from '../assets/check.svg'
import editIcon from '../assets/edit.svg'
import type { IngredientRow, IngredientRowErrors } from '../model/ingredientsValidation'

type Props = {
  row: IngredientRow
  errors?: IngredientRowErrors
  number: number
  locked?: boolean
  onEdit?: () => void
  onSave?: () => void
  onCancel?: () => void
  onChooseProduct: () => void
  onFieldChange: (field: 'unit' | 'amount', value: string) => void
  onRemove: () => void
}

export default function IngredientFormRow({
  row, errors, number, locked, onEdit, onSave, onCancel, onChooseProduct, onFieldChange, onRemove,
}: Props) {
  const id = row.ingredientId === undefined ? `recipe-draft-${row.key}` : `recipe-ingredient-${row.ingredientId}`

  return (
    <li className="ingf__row" onKeyDown={(event) => {
      if (onSave && event.key === 'Enter' && event.target instanceof HTMLInputElement) {
        event.preventDefault()
        onSave()
      }
    }}>
      <div className="ingf__cell">
        <label className="ingf__label" htmlFor={`${id}-product`}>Название ингредиента *</label>
        <button
          type="button"
          disabled={locked}
          id={`${id}-product`}
          className={`ingf__picker${row.product ? '' : ' is-empty'}`}
          aria-haspopup="dialog"
          aria-invalid={!!errors?.product}
          aria-describedby={errors?.product ? `${id}-product-error` : undefined}
          onClick={onChooseProduct}
        >
          {row.product?.title ?? 'Выбрать из списка…'}
        </button>
        {errors?.product && <p className="ingf__error" id={`${id}-product-error`} role="alert">{errors?.product}</p>}
      </div>

      <div className="ingf__cell">
        <label className="ingf__label" htmlFor={`${id}-unit`}>Единица измерения *</label>
        <input
          type="text"
          disabled={locked}
          id={`${id}-unit`}
          className="ingf__field"
          placeholder="г, мл, шт."
          maxLength={50}
          required
          value={row.unit}
          aria-invalid={!!errors?.unit}
          aria-describedby={errors?.unit ? `${id}-unit-error` : undefined}
          onChange={(e) => onFieldChange('unit', e.target.value)}
        />
        {errors?.unit && <p className="ingf__error" id={`${id}-unit-error`} role="alert">{errors?.unit}</p>}
      </div>

      <div className="ingf__cell">
        <label className="ingf__label" htmlFor={`${id}-amount`}>Кол-во *</label>
        <input
          id={`${id}-amount`}
          disabled={locked}
          className="ingf__field"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0"
          value={row.amount}
          aria-invalid={!!errors?.amount}
          aria-describedby={errors?.amount ? `${id}-amount-error` : undefined}
          onChange={(e) => onFieldChange('amount', e.target.value)}
        />
        {errors?.amount && <p className="ingf__error" id={`${id}-amount-error`} role="alert">{errors?.amount}</p>}
      </div>

      {onSave ? (
        <>
          <button type="button" className="ingf__row-action ingf__save" id={`${id}-save`} aria-label={`Сохранить ингредиент ${number}`} onClick={onSave}>
            <img src={checkIcon} alt="" width={18} height={13} />
          </button>
          <button type="button" className="ingf__row-action" id={`${id}-cancel`} aria-label={`Отменить редактирование ингредиента ${number}`} onClick={onCancel}>
            <span aria-hidden="true">✕</span>
          </button>
        </>
      ) : (
        <>
          {onEdit && <button type="button" className="ingf__row-action" id={`${id}-edit`} aria-label={`Редактировать ингредиент ${number}`} onClick={onEdit}>
            <img src={editIcon} alt="" width={28} height={28} />
          </button>}
          <button
            type="button"
            className="ingf__remove"
            id={`${id}-remove`} aria-label={`Удалить ингредиент ${number}${row.product ? `: ${row.product.title}` : ''}`}
            onClick={onRemove}
          >
            <span aria-hidden="true">✕</span>
          </button>
        </>
      )}
    </li>
  )
}
