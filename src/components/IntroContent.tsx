export type Segment = { text: string; className?: string; atomic?: boolean };

const underline = "border-b-2 border-[#fe8e0d] font-normal pb-0.5";

export const title: Segment[] = [{ text: "myself" }];

export const paragraphs: Segment[][] = [
    [
        { text: "This is " },
        { text: "Aranyak Samui", className: "bg-white text-black px-1 font-bold" },
        { text: " " },
        { text: "👋🏽", atomic: true },
        { text: "!" },
    ],
    [
        { text: "A " },
        { text: "developer", className: underline },
        { text: ", a " },
        { text: "visual artist", className: underline },
        { text: " and a " },
        { text: "creator", className: underline },
        { text: "." },
    ],
    [
        {
            text: "I'm a Full-Stack Developer with a passion for blending software engineering with digital art. My day-to-day involves building scalable apps (MERN) and automating tasks with Python. Beyond the web, I channel my creativity into developing video games and XR (Unity), crafting 2D/3D art. I love using this mix of logic and design to build cool, functional things!",
        },
    ],
];

/** An emoji is one keystroke; normal text is one keystroke per character. */
export const toUnits = (s: Segment) => (s.atomic ? [s.text] : Array.from(s.text));

export const TITLE_SPEED = 110;
const BODY_SPEED = 18;

function rhythm(block: Segment[], speed: number, leadIn: number) {
    const units = block.flatMap(toUnits);
    return units.map((unit, i) => {
        if (i === 0) return leadIn;
        const prev = units[i - 1];
        if (".!?".includes(prev) && unit === " ") return speed + 280;
        if (prev === ",") return speed + 140;
        return speed;
    });
}

export const delays: number[] = [
    ...rhythm(title, TITLE_SPEED, 0),
    ...paragraphs.flatMap((p) => rhythm(p, BODY_SPEED, 350)),
];