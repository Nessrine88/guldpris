'use client'
import React, { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react'

interface VideoPlayerProps {
	videoUrl: string
	title: string
	duration?: number // Optional if you want to pass the video's duration
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
	videoUrl,
	title,
	duration = 0,
}) => {
	const [isPlaying, setIsPlaying] = useState(false)
	const [isMuted, setIsMuted] = useState(false)
	const [currentTime, setCurrentTime] = useState(0)
	const videoRef = useRef<HTMLVideoElement>(null)

	useEffect(() => {
		if (videoRef.current) {
			setCurrentTime(videoRef.current.currentTime)
		}
	}, [videoUrl]) // Reset the current time when the video URL changes

	const togglePlay = () => {
		if (videoRef.current) {
			if (isPlaying) {
				videoRef.current.pause()
			} else {
				videoRef.current.play()
			}
			setIsPlaying(!isPlaying)
		}
	}

	const toggleMute = () => {
		if (videoRef.current) {
			videoRef.current.muted = !isMuted
			setIsMuted(!isMuted)
		}
	}

	const handleTimeUpdate = () => {
		if (videoRef.current) {
			setCurrentTime(videoRef.current.currentTime)
		}
	}

	const handleProgress = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (videoRef.current) {
			const time =
				(parseFloat(e.target.value) * videoRef.current.duration) / 100
			videoRef.current.currentTime = time
			setCurrentTime(time)
		}
	}

	const formatTime = (time: number) => {
		const minutes = Math.floor(time / 60)
		const seconds = Math.floor(time % 60)
		return `${minutes}:${seconds.toString().padStart(2, '0')}`
	}

	const toggleFullscreen = () => {
		if (videoRef.current) {
			if (document.fullscreenElement) {
				document.exitFullscreen()
			} else {
				videoRef.current.requestFullscreen()
			}
		}
	}

	return (
		<div className="flex min-h-full flex-col items-center justify-center bg-[#181515] px-4 py-28">
			<h1 className="mb-8 text-2xl text-white">{title}</h1>

			<div className="relative h-[50vh] w-full max-w-4xl overflow-hidden rounded-lg shadow-2xl">
				<div className="m-auto h-1/2">
					<video
						ref={videoRef}
						className="w-full object-contain"
						onTimeUpdate={handleTimeUpdate}
						src={videoUrl}
					/>
				</div>

				<div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
					<div className="flex flex-col gap-2">
						<input
							type="range"
							className="w-full cursor-pointer appearance-none rounded-lg bg-gray-600"
							value={(currentTime / (videoRef.current?.duration || 1)) * 100}
							onChange={handleProgress}
						/>

						<div className="flex items-center justify-between text-white">
							<div className="flex items-center gap-4">
								<button
									onClick={togglePlay}
									className="transition-colors hover:text-gray-300"
								>
									{isPlaying ? <Pause size={24} /> : <Play size={24} />}
								</button>

								<button
									onClick={toggleMute}
									className="transition-colors hover:text-gray-300"
								>
									{isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
								</button>

								<span className="text-sm">
									{formatTime(currentTime)} /{' '}
									{formatTime(duration || videoRef.current?.duration || 0)}
								</span>
							</div>

							<button
								onClick={toggleFullscreen}
								className="transition-colors hover:text-gray-300"
							>
								<Maximize2 size={24} />
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default VideoPlayer
