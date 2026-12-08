// RecipesListPage.tsx
import { RecipesListPageContent } from './page/RecipesListPageContent';
import CatalogLayout from './CatalogLayout';

export const RecipesListPage = ({ mine = false }: { mine?: boolean }) => {
  return (
    <CatalogLayout>
      <RecipesListPageContent mine={mine} />
    </CatalogLayout>
  );
};
export default RecipesListPage;
