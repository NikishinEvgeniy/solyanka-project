type Props = {
  author: string
  creationDate: string
}

export default function RecipeFormMetadata({ author, creationDate }: Props) {
  return (
    <aside className="recipe-editor-panel recipe-editor-meta">
      <h2>Данные рецепта</h2>
      <p>Автор: {author}</p>
      <p>Дата создания: {creationDate}</p>
      <hr />
    </aside>
  )
}
