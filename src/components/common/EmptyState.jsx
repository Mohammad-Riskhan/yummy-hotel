export function EmptyState({ title, description, action }) {
  return (
    <div className="flex flex-col items-center gap-2 p-10 text-center">
      <p className="font-medium">{title}</p>
      {description && <p className="max-w-sm text-muted-foreground">{description}</p>}
      {action}
    </div>
  )
}
