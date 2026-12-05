import { NoticeContext } from '../../../library/feedback/notice'
import DeleteDialog from '../../../library/feedback/DeleteDialog'
import { useState, useContext } from "react";
import { useNavigate } from 'react-router-dom';
import { useDeleteRecipe } from '../hooks/useDeleteRecipe';

interface Props {
    canManage: boolean;
    recipeId: number;
    onEdit?: () => void;
    onDelete?: () => void;
}

export const RecipeActions = ({ canManage, recipeId, onEdit, onDelete }: Props) => {
    const { notify } = useContext(NoticeContext);
    const [confirming, setConfirming] = useState(false);
    const navigate = useNavigate();
    const { mutate, isPending, error } = useDeleteRecipe(() => {
        notify('Рецепт удален');
        onDelete?.();
        navigate('/recipes');
    });

    const handleDelete = () => {
        setConfirming(false);
        mutate(recipeId);
    };

    return (
        <div className="top-actions">
            <button className="btn btn-back" onClick={() => navigate('/recipes')}>Назад</button>
            {canManage && <div className="btn-actions">
                <button className="btn btn-edit" onClick={() => onEdit ? onEdit() : navigate(`/recipes/${recipeId}/edit`)}>Редактировать</button>
                <button className="btn btn-delete" onClick={() => setConfirming(true)} disabled={isPending}>
                    {isPending ? 'Удаление...' : 'Удалить'}
                </button>
            </div>}
            {canManage && confirming && <DeleteDialog title="Подтвердите удаление рецепта" onCancel={() => setConfirming(false)} onConfirm={handleDelete} />}
            {error && <p className="error">Не удалось удалить рецепт</p>}
        </div>
    );
};

export default RecipeActions;
