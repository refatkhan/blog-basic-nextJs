"use client";

export default function Hero() {
    return (
        <section className="w-full h-[60vh] flex items-center justify-center bg-(--brand-200) py-24">
            {/* Outer centering wrapper: always centers the inner container */}
            <div className="w-full flex justify-center">
                {/* Inner container: your required alignment container */}
                <div className="relative z-10 max-w-6xl w-[90%] mx-auto px-6">

                    {/* ---------- BACKGROUNDS & GLOWS (INSIDE the aligned container) ---------- */}
                    <div className="absolute -left-20 -top-24 w-[420px] h-[420px] rounded-full bg-(--brand-500) opacity-25 blur-[140px]" />
                    <div className="absolute -right-16 -bottom-32 w-[480px] h-[480px] rounded-full bg-(--warm-400) opacity-20 blur-[160px]" />
                    {/* sparkle layer (inside container) */}
                    <div className="absolute inset-0 pointer-events-none">
                        {Array.from({ length: 10 }).map((_, i) => (
                            <span
                                key={i}
                                className="absolute block w-2 h-2 bg-white rounded-full opacity-40"
                                style={{
                                    top: `${10 + i * 7}%`,
                                    left: `${8 + (i * 12) % 80}%`,
                                    animation: `sparkle ${2 + (i % 4)}s infinite ease-in-out`,
                                }}
                            />
                        ))}
                    </div>

                    {/* ---------- GRID CONTENT ---------- */}
                    <div className="relative grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                        {/* LEFT: content (left-aligned but container centered) */}
                        <div className="text-left ">
                            <h1 className="text-4xl mb-4 md:text-5xl font-bold text-(--brand-900) leading-tight">
                                <span className="inline-block border-r-4 border-(--brand-700) pr-2">
                                    Discover Powerful Stories
                                </span>
                                <br />
                                That Inspire Growth.
                            </h1>

                            <p className="mt-4 text-lg text-(--warm-500) max-w-md">
                                Join writers and thinkers. Dive into beautifully crafted articles, inspiring ideas,
                                and meaningful conversations.
                            </p>

                            <div className="mt-8 flex gap-4">
                                <a
                                    href="/blogs"
                                    className="px-7 py-3 rounded-lg bg-(--brand-500) hover:bg-(--brand-700) text-white shadow-lg"
                                >
                                    Start Reading
                                </a>
                                <a
                                    href="/register"
                                    className="px-7 py-3 rounded-lg border border-(--brand-500) text-(--brand-700) hover:bg-(--brand-100)"
                                >
                                    Become a Writer
                                </a>
                            </div>

                            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
                                <div>
                                    <h3 className="text-3xl font-bold text-(--brand-900)">25k+</h3>
                                    <p className="text-sm text-(--warm-500)">Readers</p>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold text-(--brand-900)">8k+</h3>
                                    <p className="text-sm text-(--warm-500)">Writers</p>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold text-(--brand-900)">12k+</h3>
                                    <p className="text-sm text-(--warm-500)">Articles</p>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: illustration + floating cards (positioned relative to this inner container) */}
                        <div className="relative flex justify-center items-center">
                            {/* Illustration */}
                            <img
                                src="/hero-illustration.png"
                                alt="Hero Illustration"
                                className="w-[320px] md:w-[460px] relative drop-shadow-2xl animate-[floatUp_6s_ease-in-out_infinite]"
                            />

                            {/* Floating cards – all absolutely positioned INSIDE this container */}
                            <div className="absolute -left-8 top-14 w-[120px] h-[60px] p-4 text-center rounded-2xl bg-white/20 border border-white/30 backdrop-blur-md shadow-xl transform rotate-6 animate-[floatDown_7s_ease-in-out_infinite]">
                                <h4 className="font-semibold text-(--brand-700)">Technology</h4>
                                <p className="text-(--warm-500) text-sm mt-1">Latest insights</p>
                            </div>

                            <div className="absolute right-16 top-28 w-[120px] h-[60px]  p-4 rounded-2xl bg-white/20 border border-white/30 backdrop-blur-md shadow-xl -rotate-6 animate-[floatUp_7.5s_ease-in-out_infinite]">
                                <h4 className="font-semibold text-(--brand-700)">Design</h4>
                                <p className="text-(--warm-500) text-sm mt-1">UI/UX Trends</p>
                            </div>

                            <div className="absolute left-12 -bottom-12 w-[120px] h-[60px]  p-5 rounded-2xl bg-white/20 border border-white/30 backdrop-blur-md shadow-xl rotate-3 animate-[floatDown_8s_ease-in-out_infinite]">
                                <h4 className="font-semibold text-(--brand-700)">Lifestyle</h4>
                                <p className="text-(--warm-500) text-sm mt-1">Life & Wellbeing</p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
