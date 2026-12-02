// RecipesListPage.tsx
import { RecipesListPageContent } from './page/RecipesListPageContent';
import CatalogLayout from './CatalogLayout';

export const RecipesListPage = () => {
  return (
    <CatalogLayout>
      <RecipesListPageContent />
    </CatalogLayout>
  );
};
export default RecipesListPage;
