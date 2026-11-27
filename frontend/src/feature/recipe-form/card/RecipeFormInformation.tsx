import type { FieldErrors } from '../model/validation'
import { RecipePhoto } from './RecipePhoto'

type Props = {
  title: string
  description: string
  image?: File
  existingImageUrl?: string
  showPhotoNotice: boolean
  errors: FieldErrors
  disabled: boolean
  onTitleChange: (value: string) => void
  onDescriptionChange: (value: string) => void
  onPhotoChange: (file: File) => void
  onPhotoRemove: () => void
}

export default function RecipeFormInformation({
  title, description, image, existingImageUrl, showPhotoNotice, errors, disabled,
  onTitleChange, onDescriptionChange, onPhotoChange, onPhotoRemove,
}: Props) {
  return (
    <fieldset className="recipe-editor-panel" disabled={disabled}>
      <h2>Основная информация</h2>
      <label htmlFor="recipe-title">Название рецепта *</label>
      <input id="recipe-title" maxLength={100} required placeholder="Название" value={title}
        aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? 'title-error' : undefined}
        onChange={event => onTitleChange(event.target.value)} />
      {errors.title && <p className="recipe-editor-error" id="title-error" role="alert">{errors.title}</p>}
      <label htmlFor="recipe-description">Описание *</label>
      <textarea id="recipe-description" required placeholder="Описание" value={description}
        aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? 'description-error' : undefined}
        onChange={event => onDescriptionChange(event.target.value)} />
      {errors.description && <p className="recipe-editor-error" id="description-error" role="alert">{errors.description}</p>}
      <RecipePhoto
        image={image}
        existingUrl={existingImageUrl}
        error={errors.image}
        onChange={onPhotoChange}
        onRemove={onPhotoRemove}
      />
      {showPhotoNotice && (
        <p role="status">Изменение фото доступно в форме. Сохранение фото на сервере пока недоступно.</p>
      )}
      {errors.image && <p className="recipe-editor-error" id="image-error" role="alert">{errors.image}</p>}
    </fieldset>
  )
}
