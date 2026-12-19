/** Options for one row of a recipe or purchase: active ingredients that no other row uses. */
export const getIngredientOptions = (ingredients, lines, currentId) => {
  const usedIds = new Set(lines.map((line) => line.ingredientId))
  return ingredients
    .map(({ id, name, active }) => ({ value: String(id), label: name, active }))
    .filter(({ value, active }) => value === currentId || (active && !usedIds.has(value)))
}
