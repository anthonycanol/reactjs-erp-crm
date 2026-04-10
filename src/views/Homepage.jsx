import CapitolLogo from "../assets/CapitolLogo";

export default function Homepage() {
    return (
        <div className="flex flex-col items-center justify-center w-full h-screen relative">
            <div className="absolute top-1/2 left-1/2 -translate-1/2 opacity-50">
                <CapitolLogo />
            </div>
            <div className="flex items-center justify-between w-full max-w-3xl m-auto gap-[15px]">
                <div className="">
                    <span className="text-[120px] text-slate-950 font-bold animate-fade-timeline [text-shadow:0_0_10px_#020617]">
                        E
                    </span>
                </div>
                <div className="">
                    <span className="text-[120px] text-slate-950 font-bold animate-fade-timeline [text-shadow:0_0_10px_#020617]">
                        R
                    </span>
                </div>
                <div className="">
                    <span className="text-[120px] text-slate-950 font-bold animate-fade-timeline [text-shadow:0_0_10px_#020617]">
                        P
                    </span>
                </div>
                <div className="">
                    <span className="text-[120px] text-slate-950 font-bold animate-fade-timeline [text-shadow:0_0_10px_#020617]">
                        -
                    </span>
                </div>
                <div className="">
                    <span className="text-[120px] text-slate-950 font-bold animate-fade-timeline [text-shadow:0_0_10px_#020617]">
                        C
                    </span>
                </div>
                <div className="">
                    <span className="text-[120px] text-red-950 font-bold animate-old-tv [text-shadow:0_0_10px_#450a0a]">
                        R
                    </span>
                </div>
                <div className="w-full h-[160px] relative">
                    <span className="absolute top-1/2 -translate-y-1/2 left-0 animate-letter-path">
                        <span className="text-[120px] font-bold text-sky-950 [text-shadow:0_0_10px_#082f49]">M</span>
                    </span>
                </div>
            </div>
        </div>
    )
}