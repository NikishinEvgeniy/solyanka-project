import { NoticeContext } from '../../../library/feedback/notice'
import DeleteDialog from '../../../library/feedback/DeleteDialog'
import { useState, useContext } from "react";
import { useLocation, useNavigate } from 'react-router-dom';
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
    const { state } = useLocation();
    const listPath = ['/my-recipes', '/my-recipes/'].includes(state?.fromList) ? '/my-recipes' : '/recipes';
    const { mutate, isPending, isError, reset } = useDeleteRecipe(() => {
        notify('Рецепт удален');
        onDelete?.();
        navigate('/recipes');
    });

    const closeDialog = () => {
        setConfirming(false);
        reset();
    };

    return (
        <div className="top-actions">
            <button className="btn btn-back" onClick={() => navigate(listPath)}>Назад</button>
            {canManage && <div className="btn-actions">
                <button className="btn btn-edit" onClick={() => onEdit ? onEdit() : navigate(`/recipes/${recipeId}/edit`)}>Редактировать</button>
                <button className="btn btn-delete" onClick={() => setConfirming(true)} disabled={isPending}>
                    {isPending ? 'Удаление...' : 'Удалить'}
                </button>
            </div>}
            {canManage && confirming && <DeleteDialog
                title="Подтвердите удаление рецепта"
                pending={isPending}
                errorMessage={isError ? 'Ошибка удаления рецепта' : undefined}
                onCancel={closeDialog}
                onConfirm={() => mutate(recipeId)}
            />}
        </div>
    );
};

export default RecipeActions;
