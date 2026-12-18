import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './feature/home/HomePage'
import RecipePage from './feature/recipe/RecipePage'
import RecipesListPage from './feature/recipesList/RecipesListPage'
import RecipeCreatePage from './feature/recipe-create/RecipeCreatePage'
import RecipeEditPage from './feature/recipe-edit/RecipeEditPage'
import TestModalPage from './feature/productsList/TestModalPage'
import ProfilePage from './feature/profile/ProfilePage'
import PrivacyPolicyPage from './feature/legal/PrivacyPolicyPage'
import UserAgreementPage from './feature/legal/UserAgreementPage'
import { useEffect, useRef, useState } from 'react'
import { NoticeContext } from './library/feedback/notice'

function App() {
  const sequence = useRef(0)
  const [notice, setNotice] = useState<{ message: string, id: number }>()
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(undefined), 4000)
    return () => window.clearTimeout(timer)
  }, [notice])
  return (
    <NoticeContext.Provider value={{ noticeId: notice?.id ?? 0, message: notice?.message ?? '', notify: message => setNotice({ message, id: ++sequence.current }) }}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/recipes" element={<RecipesListPage />} />
        <Route path="/recipes/new" element={<RecipeCreatePage />} />
        <Route path="/recipes/:id/edit" element={<RecipeEditPage />} />
        <Route path="/recipes/:id" element={<RecipePage />} />
        <Route path="/my-recipes" element={<RecipesListPage key="mine" mine />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<UserAgreementPage />} />
        <Route path="/products" element={<TestModalPage/>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </NoticeContext.Provider>
  )
}

export default App
