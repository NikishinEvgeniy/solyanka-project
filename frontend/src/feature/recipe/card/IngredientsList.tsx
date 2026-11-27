import type { Ingredient } from '../model/Ingredient';

const amountFormatter = new Intl.NumberFormat('ru-RU', { maximumSignificantDigits: 21 });

export const IngredientsList = ({items}: { items: Ingredient[] }) => (
    <>
        <h2 className="ingredients-title">Ингредиенты</h2>
        <ul className="ingredients-list">
            {items.map(({ id, title, unit, amount }) => (
                <li key={id}>
                    <span>{title}</span>
                    <span>{amountFormatter.format(amount)}{unit}</span>
                </li>
            ))}
        </ul>
    </>
);
