import { useId } from 'react'
import type { IngredientRow, IngredientRowErrors } from '../model/ingredientsValidation'

type Props = {
  row: IngredientRow
  errors?: IngredientRowErrors
  number: number
  onChooseProduct: () => void
  onFieldChange: (field: 'unit' | 'amount', value: string) => void
  onRemove: () => void
}

export default function IngredientFormRow({ row, errors, number, onChooseProduct, onFieldChange, onRemove }: Props) {
  const id = useId()

  return (
    <li className="ingf__row">
      <div className="ingf__cell">
        <label className="ingf__label" htmlFor={`${id}-product`}>Название ингредиента *</label>
        <button
          type="button"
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
          id={`${id}-unit`}
          className="ingf__field"
          placeholder="Например, г или пучок"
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
        <label className="ingf__label" htmlFor={`${id}-amount`}>Количество *</label>
        <input
          id={`${id}-amount`}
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

      <button
        type="button"
        className="ingf__remove"
        aria-label={`Удалить ингредиент ${number}${row.product ? `: ${row.product.title}` : ''}`}
        onClick={onRemove}
      >
        ✕
      </button>
    </li>
  )
}
