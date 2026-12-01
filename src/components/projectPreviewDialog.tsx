import { useEffect, useRef, useState } from "react"
import { ExternalLink, LoaderCircle, X } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"

type ProjectPreview = {
  title: string
  url: string
}

type Props = {
  project: ProjectPreview | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProjectPreviewDialog({ project, open, onOpenChange }: Props) {
  const { t } = useTranslation()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      setLoading(true)
      setError(false)
      dialog.showModal()
    }
    if (!open && dialog.open) dialog.close()
  }, [open, project?.url])


  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onClose = () => onOpenChange(false)
    dialog.addEventListener("close", onClose)
    return () => dialog.removeEventListener("close", onClose)
  }, [onOpenChange])

  return (
    <dialog
      ref={dialogRef}
      aria-label={project?.title ?? t("projects.openPreview")}
      closedby="any"
      className="project-preview-dialog m-0 mt-auto h-[92dvh] w-full max-w-none rounded-t-2xl border border-yellow-500/30 bg-[#0b102f] p-0 text-white backdrop:bg-black/65 sm:m-auto sm:h-[min(85dvh,52rem)] sm:max-w-[min(92vw,72rem)] sm:rounded-xl"
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false)
      }}
    >
      {project && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-yellow-500/20 px-4 py-3">
            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold text-yellow-400 sm:text-lg">{project.title}</h2>
              <p className="truncate text-xs text-gray-300">{project.url}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="outline" size="sm" className="border-yellow-500/40 bg-transparent text-white hover:bg-yellow-500/10">
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={16} />
                  <span className="hidden sm:inline">{t("projects.openProject")}</span>
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="border-yellow-500/40 bg-transparent text-white hover:bg-yellow-500/10"
                onClick={() => onOpenChange(false)}
                aria-label={t("projects.closePreview")}
              >
                <X size={16} />
              </Button>
            </div>
          </div>
          <div className="relative min-h-0 flex-1 bg-black/20">
            {loading && !error && (
              <div className="absolute inset-0 z-10 flex items-center justify-center gap-2 text-sm text-gray-200">
                <LoaderCircle className="animate-spin motion-reduce:animate-none" size={18} />
                {t("projects.previewLoading")}
              </div>
            )}
            {error ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                <p className="max-w-md text-sm text-gray-200">{t("projects.previewError")}</p>
                <Button asChild className="bg-yellow-500 text-black hover:bg-yellow-400">
                  <a href={project.url} target="_blank" rel="noopener noreferrer">{t("projects.openProject")}</a>
                </Button>
              </div>
            ) : (
              <iframe
                key={project.url}
                title={project.title}
                src={project.url}
                loading="lazy"
                className="h-full w-full border-0 bg-white"
                onLoad={() => setLoading(false)}
                onError={() => { setLoading(false); setError(true) }}
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
