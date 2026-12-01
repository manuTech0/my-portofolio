import { useState } from "react"
import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useMediaQuery } from "usehooks-ts"
import { useInView } from "@/lib/useInView"
import { useTranslation } from "react-i18next"
import TypingText from "@/components/typingText"
import AdaptiveImage from "@/components/adaptiveImage"
import { ProjectPreviewDialog } from "@/components/projectPreviewDialog"

type Project = { title: string; url: string; description: string; image: { baseName: string; alt: string }; imagePosition: "left" | "right"; ref: (node: HTMLElement | null) => void; inView: boolean }

export default function Projects(
	props: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>
) {
	const { t } = useTranslation()
	const isSm = useMediaQuery("(min-width: 640px)")
	const [preview, setPreview] = useState<Project | null>(null)

	const [sliderRef, instanceRef] = useKeenSlider(
		{
			loop: true,
			mode: "snap",
			slides: { perView: isSm ? 2 : 1, spacing: 10 },
		},
		[]
	)

	const { observe, inView } = useInView({ threshold: 0.3 })
	const { observe: observeCard1, inView: inViewCard1 } = useInView({ threshold: 0.3 })

	const projectsData: Record<string, Project> = {
		elysiaRack: {
			ref: observeCard1,
			inView: inViewCard1,
			imagePosition: "left",
			image: { baseName: "elysia-rack", alt: t("projects.elysiaRack.alt") },
			title: t("projects.elysiaRack.title"),
			url: "https://notoofly.github.io/elysia-rack/",
			description: t("projects.elysiaRack.description"),
		},
	}

	const entries = Object.entries(projectsData)
	const hasMultiple = entries.length > 1

	return (
		<section {...props} className="min-h-full p-2 flex flex-col gap-6 text-white">
			<div
				ref={isSm || !hasMultiple ? undefined : sliderRef}
				className={`w-full h-full flex ${isSm ? "flex-col" : "keen-slider"}`}
			>
				{entries.map(([key, project]) => (
					<div
						key={key}
						ref={project.ref}
						data-visible={project.inView}
						className={`reveal w-full p-6 flex justify-between items-center flex-col ${
							isSm 
								? project.imagePosition === "left" 
									? "sm:flex-row" 
									: "sm:flex-row-reverse"
								: ""
						} gap-6 ${isSm ? (hasMultiple ? "h-1/2" : "h-full") : "keen-slider__slide"}`}
					>
						<button
							type="button"
							onClick={() => setPreview(project)}
							aria-label={`${t("projects.openPreview")}: ${project.title}`}
							className="group cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
						>
							<AdaptiveImage 
								className="lg:h-full lg:w-auto w-full h-auto border-2 rounded-lg border-black shadow-lg transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
								alt={project.image.alt}
								baseName={project.image.baseName}
							/>
						</button>
						<div className="max-w-lg">
							<h2 className="text-yellow-500 font-semibold text-xl mb-2">
								<button type="button" onClick={() => setPreview(project)} className="text-left hover:text-yellow-300 transition-colors">
									<TypingText text={project.title} duration={0.03} inView={project.inView} />
								</button>
							</h2>
							<p className="md:text-[0.9rem] text-sm lg:text-md md:text-base leading-relaxed text-gray-200 font-sriracha">
								{project.description}
							</p>
						</div>
					</div>
				))}
			</div>

			{hasMultiple && (
			<div ref={observe} data-visible={inView} className="reveal flex justify-between sm:hidden flex-1 gap-4">
				<button
					onClick={() => instanceRef.current?.prev()}
					aria-label={t("projects.prev")}
					className="flex-1 bg-transparent flex justify-center items-end border-b-2 hover:bg-white hover:border-yellow-500 text-yellow-500 shadow rounded-lg px-3 py-1 transition-colors"
				>
					<ArrowLeft size={16} />
				</button>
				<button
					onClick={() => instanceRef.current?.next()}
					aria-label={t("projects.next")}
					className="flex-1 bg-transparent flex justify-center items-end border-b-2 hover:bg-white hover:border-yellow-500 text-yellow-500 shadow rounded-lg px-3 py-1 transition-colors"
				>
					<ArrowRight size={16} />
				</button>
			</div>
			)}

			<ProjectPreviewDialog
				project={preview ? { title: preview.title, url: preview.url } : null}
				open={!!preview}
				onOpenChange={(open) => { if (!open) setPreview(null) }}
			/>
		</section>
	)
}
