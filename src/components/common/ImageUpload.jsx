import { useRef, useState } from 'react'
import { ImageIcon, Loader2Icon } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { showApiError } from '@/lib/formErrors'

const MAX_BYTES = 5 * 1024 * 1024

/** Add, change or remove one image. `noun` is what it is called, e.g. "photo". */
export function ImageUpload({ src, alt, noun, onUpload, onRemove }) {
  const inputRef = useRef(null)
  const [saving, setSaving] = useState(false)

  const save = async (action, message) => {
    setSaving(true)
    try {
      await action()
      toast.success(message)
    } catch (error) {
      showApiError(error)
    } finally {
      setSaving(false)
    }
  }

  const handleFile = (event) => {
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
    save(() => onUpload(file), `The ${noun} is saved.`)
  }

  return (
    <div className="flex items-center gap-4">
      {src ? (
        <img src={src} alt={alt} className="size-24 rounded-xl border object-cover" />
      ) : (
        <span className="grid size-24 place-items-center rounded-xl bg-muted text-muted-foreground">
          <ImageIcon className="size-7" aria-hidden />
        </span>
      )}
      <div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            className="h-11 px-4"
            disabled={saving}
            onClick={() => inputRef.current.click()}
          >
            {saving && <Loader2Icon className="animate-spin" aria-hidden />}
            {src ? `Change ${noun}` : `Add ${noun}`}
          </Button>
          {src && (
            <Button
              type="button"
              variant="ghost"
              className="h-11 px-4"
              disabled={saving}
              onClick={() => save(onRemove, `The ${noun} is removed.`)}
            >
              Remove {noun}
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
        aria-label={`Choose ${noun} file`}
        onChange={handleFile}
      />
    </div>
  )
}
