import { useEffect } from "react";
import { AiFillMail, AiFillLinkedin, AiFillGithub } from "react-icons/ai";
import ProfilePicture from "../../components/ProfilePicture";
import { useTypewriter } from "../../hooks/UseTypewriter";
import { useLoadingText } from "../../hooks/UseLoadingText";
import { delays, paragraphs, title, toUnits, TITLE_SPEED, type Segment } from "../../components/IntroContent";

type IntroProps = {
    isLoading: boolean;
    skipAnimation: boolean;
    onComplete: () => void;
};

const socials = [
    { href: "mailto:aranyaksamui29@gmail.com", label: "Email", Icon: AiFillMail },
    { href: "https://www.linkedin.com/in/aranyaksamui", label: "LinkedIn", Icon: AiFillLinkedin },
    { href: "https://github.com/aranyaksamui", label: "GitHub", Icon: AiFillGithub },
];

/** Zero-width wrapper, so the cursor never pushes text onto a new line. */
function Cursor({ blink }: { blink: boolean }) {
    return (
        <span className="relative inline-block w-0">
            <span
                className={`absolute left-1 bottom-[-0.2em] w-[0.6em] h-[1.2em] bg-gray-100 ${blink ? "animate-fast-pulse" : ""}`}
            />
        </span>
    );
}

type TypedProps = {
    segments: Segment[];
    typed: number; // how many characters of THIS block are visible
    cursor?: "blink" | "solid";
};

function Typed({ segments, typed, cursor }: TypedProps) {
    const blocks = segments.map(toUnits);
    const total = blocks.reduce((sum, u) => sum + u.length, 0);
    let offset = 0;

    return (
        <>
            {segments.map((segment, i) => {
                const units = blocks[i];
                const start = offset;
                offset += units.length;
                const shown = Math.max(0, Math.min(units.length, typed - start));
                const hasCursor =
                    cursor !== undefined &&
                    ((typed >= start && typed < offset) || (typed >= total && i === segments.length - 1));

                return (
                    <span key={i} className={shown > 0 ? segment.className : undefined}>
                        {units.slice(0, shown).join("")}
                        {hasCursor && <Cursor blink={cursor === "blink"} />}
                        <span className="invisible">{units.slice(shown).join("")}</span>
                    </span>
                );
            })}
        </>
    );
}

const lengthOf = (segments: Segment[]) => segments.flatMap(toUnits).length;
const plain = (segments: Segment[]) => segments.map((s) => s.text).join("");

function Intro({ isLoading, skipAnimation, onComplete }: IntroProps) {
    const loading = useLoadingText(isLoading, skipAnimation, TITLE_SPEED);
    const { count, done } = useTypewriter(delays, loading.ready, skipAnimation);

    useEffect(() => {
        if (!done) return;
        // 700ms for the slide, then a short pause before the next sections.
        const id = window.setTimeout(onComplete, skipAnimation ? 0 : 1300);
        return () => window.clearTimeout(id);
    }, [done, skipAnimation, onComplete]);

    const titleLength = lengthOf(title);
    let titleCursor: TypedProps["cursor"];
    if (count === 0) titleCursor = "blink";
    else if (!done && count <= titleLength) titleCursor = "solid";
    let offset = titleLength;

    return (
        <section id="Intro" className="max-w-4xl w-full mx-auto px-6 md:px-12 pt-20 md:pt-32 text-white">
            <div className="w-full flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-12 md:gap-20">
                {/* z-10: the text stays above the picture, so the picture slides under it */}
                <div className="relative z-10 flex-1 space-y-6">
                    <h1 className="text-xl md:text-2xl font-bold tracking-tight font-mono">
                        <span className="sr-only">{plain(title)}</span>
                        <span aria-hidden="true">
                            {"> "}
                            {loading.ready ? (
                                <Typed segments={title} typed={count} cursor={titleCursor} />
                            ) : (
                                <>
                                    {loading.text}
                                    <Cursor blink={!loading.moving} />
                                </>
                            )}
                        </span>
                    </h1>

                    <div className="text-base text-[#c4c4c4] font-light leading-relaxed space-y-4">
                        {paragraphs.map((paragraph, i) => {
                            const begin = offset;
                            offset += lengthOf(paragraph);
                            const active = !done && count > begin && count <= offset;

                            return (
                                <p key={i} className="max-w-lg">
                                    <span className="sr-only">{plain(paragraph)}</span>
                                    <span aria-hidden="true">
                                        <Typed segments={paragraph} typed={count - begin} cursor={active ? "solid" : undefined} />
                                    </span>
                                </p>
                            );
                        })}
                    </div>

                    <div
                        className={`flex items-center space-x-6 pt-2 transition-all duration-500 ${done ? "opacity-100 visible" : "opacity-0 invisible"}`}
                    >
                        {socials.map(({ href, label, Icon }) => (
                            <a key={label} href={href} aria-label={label} className="text-[#c4c4c4] hover:text-[#fe8e0d] transition-colors">
                                <Icon size={24} />
                            </a>
                        ))}
                    </div>
                </div>

                <div
                    className={`w-32 h-32 md:w-48 md:h-48 lg:w-56 lg:h-80 flex-shrink-0 relative z-0 transition-all duration-700 ease-out ${done ? "translate-x-0 opacity-100" : "-translate-x-24 md:-translate-x-96 opacity-0"
                        }`}
                >
                    <ProfilePicture />
                </div>
            </div>
        </section>
    );
}

export default Intro;