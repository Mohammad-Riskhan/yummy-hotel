import { getMenuImageUrl } from '@/api/menuApi'
import { ImageUpload } from '@/components/common/ImageUpload'
import { useRemoveImage, useUploadImage } from '../hooks/useMenu'

export function MenuItemPhoto({ item }) {
  const uploadImage = useUploadImage()
  const removeImage = useRemoveImage()

  return (
    <ImageUpload
      src={item.imagePath && getMenuImageUrl(item.imagePath)}
      alt={`Photo of ${item.name}`}
      noun="photo"
      onUpload={(file) => uploadImage.mutateAsync({ id: item.id, file })}
      onRemove={() => removeImage.mutateAsync(item.id)}
    />
  )
}
