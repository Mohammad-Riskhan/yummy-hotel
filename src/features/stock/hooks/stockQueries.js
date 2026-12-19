export const INGREDIENTS_KEY = ['ingredients']
export const LOW_STOCK_KEY = ['low-stock']
export const MOVEMENTS_KEY = ['stock-movements']

/** Call after anything that changes ingredients, so the low-stock count is always right. */
export const reloadStock = (queryClient) =>
  Promise.all(
    // Names and costs are also shown on menu items and recipes.
    [INGREDIENTS_KEY, LOW_STOCK_KEY, MOVEMENTS_KEY, ['menu-items']].map((queryKey) =>
      queryClient.invalidateQueries({ queryKey }),
    ),
  )
