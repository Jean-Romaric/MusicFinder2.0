type VoiceAnimationProps = {
    isPlaying: boolean;
};

export default function VoiceAnimation({
    isPlaying,
}: VoiceAnimationProps) {
    return (
        <div className="flex items-center gap-1 h-12">
            <span
                className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-wave1 h-10" : "h-2"
                    }`}
            ></span>

            <span
                className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-wave2 h-10" : "h-2"
                    }`}
            ></span>

            <span
                className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-wave3 h-10" : "h-2"
                    }`}
            ></span>

            <span
                className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-wave2 h-10" : "h-2"
                    }`}
            ></span>

            <span
                className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-wave1 h-10" : "h-2"
                    }`}
            ></span>
            <span
                className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-wave1 h-10" : "h-2"
                    }`}
            ></span>

            <span
                className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-wave2 h-10" : "h-2"
                    }`}
            ></span>

            <span
                className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-wave3 h-10" : "h-2"
                    }`}
            ></span>

            <span
                className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-wave2 h-10" : "h-2"
                    }`}
            ></span>

            <span
                className={`w-1 bg-cyan-400 rounded-full ${isPlaying ? "animate-wave1 h-10" : "h-2"
                    }`}
            ></span>
        </div>
    );
}