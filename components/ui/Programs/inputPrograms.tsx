
'use client'

import { useCallback, useMemo, useState } from "react";
import {
    Search,
    SlidersHorizontal,
    GraduationCap,
    BookOpen,
    Clock3,
    RotateCcw,
    ChevronDown,
    X,
} from "lucide-react";

import { HIGHER_SPECIALTIES, SECONDARY_SPECIALTIES } from "@/data/specialties";
import { ProgramRow } from "@/lib/programm";
import ProgrammCard from "./ProgrammCard";
import PriceList from "./PriceList";
import { useLoadingStore } from "@/components/Load/loadingStore";
import { delay } from "@/lib/delay";

type ActiveTab = "programs" | "programm" | "price" | "forms" | "learn";

const EDUCATION_OPTIONS = [
    "Высшее",
    "Среднее",
    "Среднее общее",
    "Без мед.образования",
    "Все виды образования",
];

const HOURS_OPTIONS = [
    "1176", "576", "528", "504",
    "144", "72", "36",
    "30", "24", "18",
];

const TABS: { id: ActiveTab; label: string }[] = [
    { id: "programs", label: "Каталог" },
    { id: "programm", label: "Программы" },
    { id: "price", label: "Прейскурант" },
    { id: "forms", label: "Формы и анкеты" },
    { id: "learn", label: "Образование" },
];

export default function InputPrograms({
    programs,
}: {
    programs: ProgramRow[];
}) {
    const [inputValue, setInputValue] = useState("");
    const [visibleItems, setVisibleItems] = useState(10);

    const [education, setEducation] = useState("");
    const [category, setCategory] = useState("");
    const [time, setTime] = useState("");
    const [timeSecondary, setTimeSecondary] = useState("");
    const [specialization, setSpecialization] = useState("");

    const [activeTab, setActiveTab] = useState<ActiveTab>("programs");
    const [showFilter, setShowFilter] = useState(false);

    const show = useLoadingStore((s) => s.show);
    const hide = useLoadingStore((s) => s.hide);

    const specialties = useMemo(() => {
        switch (education) {
            case "Высшее":
                return HIGHER_SPECIALTIES;

            case "Среднее":
            case "Среднее общее":
                return SECONDARY_SPECIALTIES;

            default:
                return SECONDARY_SPECIALTIES;
        }
    }, [education]);

    const activeFiltersCount = [
        education,
        category,
        specialization,
        time,
        inputValue,
    ].filter(Boolean).length;

    const filteredPrograms = useMemo(() => {
        let filtered = programs;

        if (inputValue.trim()) {
            const query = inputValue.trim().toLowerCase();

            filtered = filtered.filter((p) =>
                p.name.toLowerCase().includes(query)
            );
        }

        if (education) {
            filtered = filtered.filter((p) => {
                const educations = p.education
                    ?.split(",")
                    .map((e) => e.trim().toLowerCase())
                    .filter(Boolean) ?? [];

                const selected = education.trim().toLowerCase();

                if (selected === "все виды образования") {
                    return true;
                }

                if (selected === "среднее общее") {
                    return educations.includes("среднее общее образование");
                }

                if (selected === "без мед.образования") {
                    return (
                        educations.includes("среднее общее образование") &&
                        p.specialization
                            ?.toLowerCase()
                            .includes("без медицинского образования")
                    );
                }

                return educations.includes(selected);
            });
        }

        if (category) {
            filtered = filtered.filter(
                (p) =>
                    p.category?.trim().toLowerCase() ===
                    category.trim().toLowerCase()
            );
        }

        if (time || timeSecondary) {
            filtered = filtered.filter(
                (p) =>
                    (time && p.time === Number(time)) ||
                    (timeSecondary &&
                        p.time_secondary === Number(timeSecondary))
            );
        }

        if (specialization) {
            const selectedSpecialty = specialization.trim().toLowerCase();

            if (selectedSpecialty !== "все специальности") {
                filtered = filtered.filter((p) => {
                    const programSpecialties = p.specialization
                        ?.split(",")
                        .map((s) => s.trim().toLowerCase())
                        .filter(Boolean) ?? [];

                    return (
                        programSpecialties.includes("все специальности") ||
                        programSpecialties.includes("все направления") ||
                        programSpecialties.includes(selectedSpecialty)
                    );
                });
            }
        }

        return filtered;
    }, [
        programs,
        inputValue,
        education,
        specialization,
        timeSecondary,
        time,
        category,
    ]);

    const handleShowMore = useCallback(async () => {
        show();
        await delay(500);
        setVisibleItems((prev) => prev + 12);
        hide();
    }, [show, hide]);

    const resetFilters = () => {
        setEducation("");
        setCategory("");
        setSpecialization("");
        setTime("");
        setTimeSecondary("");
        setInputValue("");
        setVisibleItems(10);
    };

    const selectEducation = (value: string) => {
        setEducation(value);
        setSpecialization("");
        setTime("");
        setTimeSecondary("");
        setActiveTab("programs");
    };

    const selectHours = (value: string) => {
        const nextValue = time === value ? "" : value;

        setTime(nextValue);
        setTimeSecondary(nextValue);
        setActiveTab("programs");
    };

    return (
        <section className="pb-20">

          

            <div className="relative overflow-hidden rounded-[28px] bg-green px-6 py-10 sm:px-10 sm:py-14 lg:px-14">

                <div className="pointer-events-none absolute -right-20 -top-32 h-[420px] w-[420px] rounded-full border border-white/[0.08]" />

                <div className="pointer-events-none absolute -right-8 -top-20 h-[320px] w-[320px] rounded-full border border-white/[0.08]" />

                <div className="relative z-10 max-w-3xl">

                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-sm text-white/80">
                        <GraduationCap size={17} />
                        Академия медицинского образования
                    </div>

                    <h1 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Каталог образовательных программ
                    </h1>

                    <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
                        Более {programs.length} действующих программ
                        повышения квалификации и профессиональной
                        переподготовки.
                    </p>

                    <div className="mt-9 max-w-2xl">

                        <div className="group flex items-center gap-3 rounded-2xl bg-white p-2 pl-4 shadow-xl shadow-black/10 transition focus-within:ring-4 focus-within:ring-white/20">

                            <Search
                                size={21}
                                className="shrink-0 text-zinc-400"
                            />

                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Название программы или специальность..."
                                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 sm:text-base"
                            />

                            {inputValue && (
                                <button
                                    type="button"
                                    onClick={() => setInputValue("")}
                                    className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-800"
                                    aria-label="Очистить поиск"
                                >
                                    <X size={18} />
                                </button>
                            )}

                        </div>

                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/50">

                        <span className="flex items-center gap-2">
                            <BookOpen size={16} />
                            Актуальные программы
                        </span>

                        <span className="flex items-center gap-2">
                            <GraduationCap size={16} />
                            Медицинское образование
                        </span>

                    </div>

                </div>

            </div>


         

            <div className="mt-8 border-b border-zinc-200">

                <div className="flex gap-1 overflow-x-auto scrollbar-hide">

                    {TABS.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`
                                relative shrink-0 whitespace-nowrap
                                px-4 py-4 text-sm font-medium
                                transition-colors duration-200
                                sm:px-5 sm:text-base
                                ${
                                    activeTab === tab.id
                                        ? "text-[#176B55]"
                                        : "text-zinc-500 hover:text-zinc-900"
                                }
                            `}
                        >
                            {tab.label}

                            {activeTab === tab.id && (
                                <span className="absolute bottom-0 left-4 right-4 h-[3px] rounded-full bg-[#176B55] sm:left-5 sm:right-5" />
                            )}

                        </button>
                    ))}

                </div>

            </div>


            {/* CONTENT */}

            <div className="mt-8 flex flex-col items-start gap-8 xl:flex-row">

                {/* MOBILE FILTER BUTTON */}

                <button
                    type="button"
                    onClick={() => setShowFilter((prev) => !prev)}
                    className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-5 py-4 text-sm font-medium text-zinc-800 shadow-sm transition hover:border-zinc-300 xl:hidden"
                >
                    <span className="flex items-center gap-3">
                        <SlidersHorizontal size={19} />
                        Фильтры

                        {activeFiltersCount > 0 && (
                            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#176B55] px-1.5 text-xs text-white">
                                {activeFiltersCount}
                            </span>
                        )}
                    </span>

                    <ChevronDown
                        size={18}
                        className={`transition-transform ${
                            showFilter ? "rotate-180" : ""
                        }`}
                    />

                </button>


                
{/* SIDEBAR */}

<aside
    className={`
        w-full shrink-0 xl:w-[290px]
        ${showFilter ? "block" : "hidden xl:block"}
    `}
>
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-green shadow-sm">

        {/* HEADER */}

        <div className="flex border-b border-zinc-100 px-5 py-4">
            <div className="flex items-center gap-2.5">
               
                <h2 className="text-base font-semibold text-white">
                    Подбор программы
                </h2>
            </div>

            {activeFiltersCount > 0 && (
                <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#EAF4EF] px-2 text-xs font-semibold text-[#176B55]">
                    {activeFiltersCount}
                </span>
            )}
        </div>


        {/* EDUCATION */}

        <div className="border-b border-zinc-100 px-5 py-4">

            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                <GraduationCap size={17} className="text-white" />
                Образование
            </h3>

            <div className="grid grid-cols-1 gap-2">

                {EDUCATION_OPTIONS.map((item) => {
                    const selected = education === item;

                    return (
                        <button
                            key={item}
                            type="button"
                            onClick={() => selectEducation(
                                selected ? "" : item
                            )}
                            className={`
                                rounded-lg border px-2.5 py-2.5
                                text-left text-sm font-medium
                                transition-all duration-150
                                ${
                                    selected
                                        ? "border-[#176B55] bg-[#EAF4EF] text-[#176B55]"
                                        : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50"
                                }
                            `}
                        >
                            {item}
                        </button>
                    );
                })}

            </div>
        </div>


        {/* CATEGORY */}

        <div className="border-b border-zinc-100 px-5 py-4">

            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                <BookOpen size={17} className="text-white" />
                Категория
            </h3>

            <div className="relative">

                <select
                    value={category}
                    onChange={(e) => {
                        setCategory(e.target.value);
                        setActiveTab("programs");
                    }}
                    className="w-full appearance-none rounded-lg border border-zinc-200 bg-white px-3 py-3 pr-9 text-sm text-zinc-700 outline-none transition focus:border-[#176B55] focus:ring-2 focus:ring-[#176B55]/10"
                >
                    <option value="">Все категории</option>
                    <option value="Профессиональная переподготовка">
                        Профессиональная переподготовка
                    </option>
                    <option value="Повышение квалификации">
                        Повышение квалификации
                    </option>
                </select>

                <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400"
                />

            </div>
        </div>


        {/* SPECIALIZATION */}

        {education !== "Без мед.образования" && (

            <div className="border-b border-zinc-100 px-5 py-4">

                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                    <BookOpen size={17} className="text-white" />
                    Направление
                </h3>

                <div className="relative">

                    <select
                        value={specialization}
                        onChange={(e) => {
                            setSpecialization(e.target.value);
                            setActiveTab("programs");
                        }}
                        className="w-full appearance-none rounded-lg border border-zinc-200 bg-white px-3 py-3 pr-9 text-sm text-zinc-700 outline-none transition focus:border-[#176B55] focus:ring-2 focus:ring-[#176B55]/10"
                    >
                        {specialties.map((spec) => (
                            <option key={spec} value={spec}>
                                {spec}
                            </option>
                        ))}
                    </select>

                    <ChevronDown
                        size={16}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400"
                    />

                </div>

            </div>
        )}


        {/* HOURS */}

        <div className="px-5 py-4">

            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                <Clock3 size={17} className="text-white" />
                Количество часов
            </h3>

            <div className="grid grid-cols-3 gap-2">

                {HOURS_OPTIONS.map((item) => {
                    const selected = time === item;

                    return (
                        <button
                            key={item}
                            type="button"
                            onClick={() => selectHours(item)}
                            className={`
                                rounded-lg border py-2.5
                                text-sm font-medium
                                transition-all duration-150
                                ${
                                    selected
                                        ? "border-[#176B55] bg-[#176B55] text-white"
                                        : "border-zinc-200 bg-white text-zinc-600 hover:border-[#176B55]/50 hover:bg-[#EAF4EF] hover:text-[#176B55]"
                                }
                            `}
                        >
                            {item}
                        </button>
                    );
                })}

            </div>
        </div>


        {/* RESET */}

        {activeFiltersCount > 0 && (

            <div className="border-t border-zinc-100 px-5 py-3">

                <button
                    type="button"
                    onClick={resetFilters}
                    className="flex w-full items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-white transition hover:bg-red-50 hover:text-red-600"
                >
                    <RotateCcw size={15} />
                    Сбросить фильтры
                </button>

            </div>
        )}

    </div>
</aside>



                {/* MAIN CONTENT */}

                <div className="min-w-0 w-full flex-1">

                    {activeTab === "programs" && (

                        <>

                            {/* RESULTS HEADER */}

                            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                                <div>

                                    <h2 className="text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
                                        Образовательные программы
                                    </h2>

                                    <p className="mt-1 text-sm text-zinc-500">
                                        Подберите подходящую программу обучения
                                    </p>

                                </div>

                                <div className="rounded-lg bg-[#EAF4EF] px-3 py-2 text-sm font-medium text-[#176B55]">
                                    Найдено: {filteredPrograms.length}
                                </div>

                            </div>


                            <ProgrammCard
                                filteredPrograms={filteredPrograms}
                                visibleItems={visibleItems}
                                handleShowMore={handleShowMore}
                            />

                        </>

                    )}

                    {activeTab === "programm" && (
                        <PriceList activeId={2} />
                    )}

                    {activeTab === "price" && (
                        <PriceList activeId={3} />
                    )}

                    {activeTab === "forms" && (
                        <PriceList activeId={1} />
                    )}

                    {activeTab === "learn" && (
                        <PriceList activeId={4} />
                    )}


                    {/* EMPTY STATE */}

                    {filteredPrograms.length === 0 &&
                        activeTab === "programs" && (

                            <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white px-6 py-20 text-center">

                                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF4EF]">
                                    <Search
                                        size={28}
                                        className="text-[#176B55]"
                                    />
                                </div>

                                <h2 className="text-xl font-semibold text-zinc-900">
                                    Ничего не найдено
                                </h2>

                                <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500">
                                    По заданным параметрам программы не найдены.
                                    Попробуйте изменить поисковый запрос или
                                    сбросить фильтры.
                                </p>

                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#176B55] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#125642]"
                                >
                                    <RotateCcw size={16} />
                                    Сбросить фильтры
                                </button>

                            </div>

                        )}

                </div>

            </div>

        </section>
    );
}
