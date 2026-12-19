import { useRef } from 'react'
import { ImageIcon, Loader2Icon } from 'lucide-react'
import { toast } from 'sonner'
import { getMenuImageUrl } from '@/api/menuApi'
import { Button } from '@/components/ui/button'
import { showApiError } from '@/lib/formErrors'
import { useRemoveImage, useUploadImage } from '../hooks/useMenu'

const MAX_BYTES = 5 * 1024 * 1024

export function MenuItemPhoto({ item }) {
  const inputRef = useRef(null)
  const uploadImage = useUploadImage()
  const removeImage = useRemoveImage()
  const saving = uploadImage.isPending || removeImage.isPending

  const handleFile = async (event) => {
    const file = event.target.files[0]
    // Lets the same file be chosen again after an error.
    event.target.value = ''
    if (!file) {
      return
    }
    if (file.size > MAX_BYTES) {
      toast.error('Choose an image of 5 MB or less.')
      return
    }
    try {
      await uploadImage.mutateAsync({ id: item.id, file })
      toast.success('Photo saved.')
    } catch (error) {
      showApiError(error)
    }
  }

  const handleRemove = async () => {
    try {
      await removeImage.mutateAsync(item.id)
      toast.success('Photo removed.')
    } catch (error) {
      showApiError(error)
    }
  }

  return (
    <div className="flex items-center gap-4">
      {item.imagePath ? (
        <img
          src={getMenuImageUrl(item.imagePath)}
          alt={`Photo of ${item.name}`}
          className="size-24 rounded-xl border object-cover"
        />
      ) : (
        <span className="grid size-24 place-items-center rounded-xl bg-muted text-muted-foreground">
          <ImageIcon className="size-7" aria-hidden />
        </span>
      )}
      <div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className="h-11 px-4"
            disabled={saving}
            onClick={() => inputRef.current.click()}
          >
            {saving && <Loader2Icon className="animate-spin" aria-hidden />}
            {item.imagePath ? 'Change photo' : 'Add photo'}
          </Button>
          {item.imagePath && (
            <Button variant="ghost" className="h-11 px-4" disabled={saving} onClick={handleRemove}>
              Remove photo
            </Button>
          )}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Optional. JPG, PNG or WebP, up to 5 MB.</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        aria-label="Photo file"
        onChange={handleFile}
      />
    </div>
  )
}
