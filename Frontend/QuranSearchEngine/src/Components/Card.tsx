import type { SurahVerse } from '../Type/SurahVerse.tsx'

export default function Card(props: SurahVerse) {
    return (
        <div className="group flex flex-col gap-6 w-full max-w-3xl h-auto rounded-2xl bg-white p-8 md:p-10 shadow-sm border border-emerald-50 hover:shadow-md transition-shadow duration-300 relative overflow-hidden">
            
            {/* Decorative Side Accent */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-700 opacity-20 group-hover:opacity-100 transition-opacity"></div>

            {/* Header: Surah and Verse Info */}
            <div className="flex justify-between items-center border-b border-emerald-50 pb-4">
                <h2 className="font-serif font-bold text-xl text-emerald-900 tracking-tight">
                    {props.SurahName} 
                    <span className="ml-2 px-3 py-1 bg-emerald-50 text-emerald-700 text-sm rounded-full font-palatino">
                        Ayat {props.VerseNumber}
                    </span>
                </h2>
                <div className="text-emerald-200 text-xs font-mono uppercase tracking-[0.2em]">Holy Quran</div>
            </div>

            {/* Arabic Content: Large and Centered */}
            <div className="py-4">
                <h3 className="text-right text-4xl leading-[1.8] font-uthmani text-slate-800 dir-rtl">
                    {props.VerseContent}
                </h3>
            </div>

            {/* Translation Section */}
            <div className="space-y-3">
                <div className="flex items-center gap-2">
                    <span className="h-[1px] w-4 bg-emerald-600"></span>
                    <h3 className="font-bold text-emerald-800 text-sm uppercase tracking-wider">Terjemah</h3>
                </div>
                <p className="text-slate-600 leading-relaxed text-lg italic pl-4 border-l-2 border-emerald-50">
                    "{props.VerseTranslation}"
                </p>
            </div>

            {/* Tafsir Section */}
            <div className="space-y-3 bg-slate-50/50 p-6 rounded-xl border border-slate-100">
                <h3 className="font-bold text-emerald-800 text-sm uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                    Tafsir
                </h3>
                <p className="text-slate-700 leading-relaxed text-justify text-sm md:text-base">
                    {props.VerseTafseer}
                </p>
            </div>

            {/* Subtle Footer Pattern */}
            <div className="absolute bottom-0 right-0 opacity-[0.03] pointer-events-none">
                <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M50 0L61.2257 38.7743L100 50L61.2257 61.2257L50 100L38.7743 61.2257L0 50L38.7743 38.7743L50 0Z" fill="currentColor"/>
                </svg>
            </div>
        </div>
    );
}