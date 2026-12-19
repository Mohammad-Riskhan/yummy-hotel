import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { menuApi } from '@/api/menuApi'

const CATEGORIES_KEY = ['categories']
const MENU_ITEMS_KEY = ['menu-items']
// Under MENU_ITEMS_KEY, so reloading the menu also reloads recipes.
const recipeKey = (id) => [...MENU_ITEMS_KEY, id, 'recipe']

export const useCategories = () =>
  useQuery({ queryKey: CATEGORIES_KEY, queryFn: menuApi.getCategories })

export const useMenuItems = () =>
  useQuery({ queryKey: MENU_ITEMS_KEY, queryFn: menuApi.getMenuItems })

/** What can be ordered now: active items in active categories. */
export const useSellableMenu = () => {
  const items = useMenuItems()
  const categories = useCategories()
  const activeCategories = categories.data?.filter((category) => category.active) ?? []
  const activeIds = new Set(activeCategories.map((category) => category.id))
  const sellable = items.data?.filter((item) => item.active && activeIds.has(item.categoryId)) ?? []
  const usedIds = new Set(sellable.map((item) => item.categoryId))
  return {
    items: sellable,
    categories: activeCategories.filter((category) => usedIds.has(category.id)),
    isPending: items.isPending || categories.isPending,
    error: items.error ?? categories.error,
    refetch: () => Promise.all([items.refetch(), categories.refetch()]),
  }
}

export const useRecipe = (id) =>
  useQuery({ queryKey: recipeKey(id), queryFn: () => menuApi.getRecipe(id) })

const useMenuMutation = (mutationFn) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: CATEGORIES_KEY }),
        queryClient.invalidateQueries({ queryKey: MENU_ITEMS_KEY }),
      ]),
  })
}

export const useCreateCategory = () => useMenuMutation(menuApi.createCategory)
export const useUpdateCategory = () => useMenuMutation(menuApi.updateCategory)
export const useCreateMenuItem = () => useMenuMutation(menuApi.createMenuItem)
export const useUpdateMenuItem = () => useMenuMutation(menuApi.updateMenuItem)
export const useUpdateRecipe = () => useMenuMutation(menuApi.updateRecipe)
export const useUploadImage = () => useMenuMutation(menuApi.uploadImage)
export const useRemoveImage = () => useMenuMutation(menuApi.removeImage)
