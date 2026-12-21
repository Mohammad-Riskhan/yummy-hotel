import { useSearchParams } from 'react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CategoryList } from '@/features/menu/components/CategoryList'
import { MenuItemList } from '@/features/menu/components/MenuItemList'

const TABS = [
  { value: 'items', label: 'Items', content: <MenuItemList /> },
  { value: 'categories', label: 'Categories', content: <CategoryList /> },
]

export default function MenuPage() {
  // Kept in the URL, so refresh and Back work.
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'categories' ? 'categories' : 'items'

  return (
    <>
      <PageHeader title="Menu" description="What you sell, what it costs to make, and what you earn." />
      <Tabs value={tab} onValueChange={(value) => setParams({ tab: value }, { replace: true })}>
        <TabsList className="mb-2 group-data-horizontal/tabs:h-12">
          {TABS.map(({ value, label }) => (
            <TabsTrigger key={value} value={value} className="px-5">
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        {TABS.map(({ value, content }) => (
          <TabsContent key={value} value={value}>
            {content}
          </TabsContent>
        ))}
      </Tabs>
    </>
  )
}
