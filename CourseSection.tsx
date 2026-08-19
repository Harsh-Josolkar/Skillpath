import React, { useState, useEffect, useCallback, useMemo } from "react"
import { addPropertyControls, ControlType } from "framer"
import {
    Sparkles,
    AlertTriangle,
    RotateCw,
    Search,
    Filter,
    ArrowUpDown,
    X,
    SearchX,
} from "lucide-react"
import CourseCard from "./CourseCard.tsx"

interface MyComponentProps {
    accentColor: string
    cardRadius: number
    maxCards: number
    sectionBackground: string
    surfaceBackground: string
    titleColor: string
    bodyColor: string
    borderColor: string
    controlRadius: number
    maxWidth: number
    horizontalPadding: number
    verticalPadding: number
}

export default function CourseSection(props: MyComponentProps) {
    const {
        accentColor = "#2681D1",
        cardRadius = 16,
        maxCards = 12,
        sectionBackground = "#FFFFFF",
        surfaceBackground = "#F0F3FF",
        titleColor = "#0F2A4A",
        bodyColor = "#5E5E5E",
        borderColor = "#DCE6F2",
        controlRadius = 12,
        maxWidth = 1200,
        horizontalPadding = 24,
        verticalPadding = 32,
    } = props

    const [courses, setCourses] = useState<any[]>([])
    const [currency, setCurrency] = useState("INR")
    const [showCurrencyToggle, setShowCurrencyToggle] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const [isError, setIsError] = useState(false)

    const [searchQuery, setSearchQuery] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("All")
    const [sortBy, setSortBy] = useState("default")

    const fetchData = useCallback(async () => {
        setIsLoading(true)
        setIsError(false)
        setCourses([])

        const fetchCourses = async () => {
            const response = await fetch(
                "https://syncsphere-hiv6.onrender.com/assignment/course-data"
            )
            if (!response.ok) throw new Error("Fetch Failed")
            const data = await response.json()
            if (!Array.isArray(data)) throw new Error("Invalid Payload")
            return data
        }

        const fetchCountry = async () => {
            try {
                const response = await fetch(
                    "https://syncsphere-hiv6.onrender.com/assignment/country-code"
                )
                if (!response.ok) return { error: true }
                return await response.json()
            } catch {
                return { error: true }
            }
        }

        try {
            const [coursesRes, countryRes] = await Promise.allSettled([
                fetchCourses(),
                fetchCountry(),
            ])

            if (
                coursesRes.status === "fulfilled" &&
                Array.isArray(coursesRes.value)
            ) {
                setCourses(coursesRes.value)
                setIsError(false)
            } else {
                setIsError(true)
            }

            const countryData =
                countryRes.status === "fulfilled"
                    ? countryRes.value
                    : { error: true }

            if (countryData && typeof countryData.country_code === "string") {
                const code = countryData.country_code.toUpperCase()
                if (code === "IN") {
                    setCurrency("INR")
                    setShowCurrencyToggle(false)
                } else if (code === "US") {
                    setCurrency("USD")
                    setShowCurrencyToggle(false)
                } else {
                    setCurrency("USD")
                    setShowCurrencyToggle(true)
                }
            } else {
                setCurrency("INR")
                setShowCurrencyToggle(true)
            }
        } catch {
            setIsError(true)
            setShowCurrencyToggle(true)
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchData()
    }, [fetchData])

    const categories = useMemo(() => {
        const unique = new Set(
            courses.map((c) => c.mainCategory).filter(Boolean)
        )
        return ["All", ...Array.from(unique)]
    }, [courses])

    const filteredAndSorted = useMemo(() => {
        const filtered = courses.filter((c) => {
            const matchesCat =
                selectedCategory === "All" ||
                c.mainCategory === selectedCategory
            const q = searchQuery.trim().toLowerCase()
            const matchesQ =
                !q ||
                (c.courseName && c.courseName.toLowerCase().includes(q)) ||
                (c.description && c.description.toLowerCase().includes(q))
            return matchesCat && matchesQ
        })

        if (sortBy === "default") return filtered

        return [...filtered].sort((a, b) => {
            const pA =
                currency === "INR"
                    ? (a.pricePaise ?? 0)
                    : (a.priceUsdCents ?? 0)
            const pB =
                currency === "INR"
                    ? (b.pricePaise ?? 0)
                    : (b.priceUsdCents ?? 0)
            return sortBy === "lowToHigh" ? pA - pB : pB - pA
        })
    }, [courses, selectedCategory, searchQuery, sortBy, currency])

    const displayed = filteredAndSorted.slice(0, maxCards)

    return (
        <div
            style={{
                width: "100%",
                minHeight: "400px",
                background: sectionBackground,
                position: "relative",
            }}
        >
            <style>{`
        .sec-wrap { width: 100%; max-width: ${maxWidth}px; margin: 0 auto; padding: ${verticalPadding}px ${horizontalPadding}px; font-family: 'Inter', system-ui, sans-serif; box-sizing: border-box; }
        .sec-hdr { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 24px; border-bottom: 1px solid ${borderColor}; padding-bottom: 16px; }
        .sec-title { font-size: 28px; font-weight: 800; color: ${titleColor}; margin: 0; display: flex; align-items: center; gap: 8px; line-height: 1.15; }
        .flt-bar { display: flex; flex-wrap: wrap; gap: 14px; justify-content: space-between; margin-bottom: 24px; }
        .srch-box { position: relative; flex: 1; min-width: 240px; max-width: 400px; }
        .srch-input { width: 100%; padding: 10px 36px 10px 38px; background: ${surfaceBackground}; border: 1px solid ${borderColor}; border-radius: ${controlRadius}px; color: ${titleColor}; font-size: 14px; outline: none; }
        .srch-input::placeholder { color: ${bodyColor}; opacity: 0.9; }
        .flt-select { padding: 10px 14px; background: ${surfaceBackground}; border: 1px solid ${borderColor}; border-radius: ${controlRadius}px; color: ${titleColor}; font-size: 14px; font-weight: 600; outline: none; cursor: pointer; }
        .grid-layout { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; width: 100%; }
        .cur-btn { padding: 6px 14px; font-size: 13px; font-weight: 600; color: ${bodyColor}; background: transparent; border: none; border-radius: ${Math.max(controlRadius - 4, 6)}px; cursor: pointer; }
        .cur-btn.act { background: #FFFFFF; color: ${accentColor}; box-shadow: inset 0 0 0 1px ${borderColor}; }
        @media (max-width: 960px) {
            .grid-layout { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 680px) {
            .grid-layout { grid-template-columns: 1fr; }
            .srch-box { max-width: none; min-width: 100%; }
        }
      `}</style>

            <div className="sec-wrap">
                <header className="sec-hdr">
                    <div>
                        <h2 className="sec-title">
                            Featured Courses{" "}
                            <Sparkles size={24} color={accentColor} />
                        </h2>
                        <p
                            style={{
                                color: bodyColor,
                                fontSize: "14px",
                                margin: "4px 0 0",
                                lineHeight: "1.4",
                            }}
                        >
                            Explore masterclasses designed for modern creators.
                        </p>
                    </div>
                    {showCurrencyToggle && (
                        <div
                            style={{
                                display: "inline-flex",
                                background: surfaceBackground,
                                padding: "4px",
                                borderRadius: `${controlRadius}px`,
                                border: `1px solid ${borderColor}`,
                            }}
                        >
                            <button
                                className={`cur-btn ${currency === "INR" ? "act" : ""}`}
                                onClick={() => setCurrency("INR")}
                            >
                                ₹ INR
                            </button>
                            <button
                                className={`cur-btn ${currency === "USD" ? "act" : ""}`}
                                onClick={() => setCurrency("USD")}
                            >
                                $ USD
                            </button>
                        </div>
                    )}
                </header>

                {!isLoading && !isError && courses.length > 0 && (
                    <div className="flt-bar">
                        <div className="srch-box">
                            <Search
                                size={16}
                                color={bodyColor}
                                style={{
                                    position: "absolute",
                                    left: 12,
                                    top: 12,
                                }}
                            />
                            <input
                                className="srch-input"
                                placeholder="Search courses..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            {searchQuery && (
                                <X
                                    size={16}
                                    color={bodyColor}
                                    style={{
                                        position: "absolute",
                                        right: 12,
                                        top: 12,
                                        cursor: "pointer",
                                    }}
                                    onClick={() => setSearchQuery("")}
                                />
                            )}
                        </div>
                        <div style={{ display: "flex", gap: "12px" }}>
                            <select
                                className="flt-select"
                                value={selectedCategory}
                                onChange={(e) =>
                                    setSelectedCategory(e.target.value)
                                }
                            >
                                {categories.map((c) => (
                                    <option key={c} value={c}>
                                        {c === "All" ? "All Categories" : c}
                                    </option>
                                ))}
                            </select>
                            <select
                                className="flt-select"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="default">Featured</option>
                                <option value="lowToHigh">
                                    Price: Low to High
                                </option>
                                <option value="highToLow">
                                    Price: High to Low
                                </option>
                            </select>
                        </div>
                    </div>
                )}

                {isLoading && (
                    <div
                        style={{
                            color: bodyColor,
                            padding: "40px",
                            textAlign: "center",
                            background: surfaceBackground,
                            border: `1px solid ${borderColor}`,
                            borderRadius: `${cardRadius}px`,
                        }}
                    >
                        Loading masterclasses...
                    </div>
                )}
                {!isLoading && isError && (
                    <div
                        style={{
                            color: "#ef4444",
                            padding: "40px",
                            textAlign: "center",
                        }}
                    >
                        Unable to load courses.{" "}
                        <button
                            onClick={fetchData}
                            style={{
                                background: accentColor,
                                color: "#fff",
                                border: `1px solid ${accentColor}`,
                                padding: "8px 16px",
                                borderRadius: `${Math.max(controlRadius - 2, 8)}px`,
                                cursor: "pointer",
                                marginLeft: "8px",
                            }}
                        >
                            Retry
                        </button>
                    </div>
                )}

                {!isLoading && !isError && displayed.length > 0 && (
                    <div className="grid-layout">
                        {displayed.map((item) => (
                            <CourseCard
                                key={item.mangoId || item.courseCode}
                                course={item}
                                currency={currency}
                                accentColor={accentColor}
                                cardRadius={cardRadius}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

addPropertyControls(CourseSection, {
    sectionBackground: {
        type: ControlType.Color,
        title: "Section BG",
        defaultValue: "#FFFFFF",
    },
    surfaceBackground: {
        type: ControlType.Color,
        title: "Surface BG",
        defaultValue: "#F0F3FF",
    },
    titleColor: {
        type: ControlType.Color,
        title: "Title",
        defaultValue: "#0F2A4A",
    },
    bodyColor: {
        type: ControlType.Color,
        title: "Body",
        defaultValue: "#5E5E5E",
    },
    borderColor: {
        type: ControlType.Color,
        title: "Border",
        defaultValue: "#DCE6F2",
    },
    accentColor: {
        type: ControlType.Color,
        title: "Accent",
        defaultValue: "#2681D1",
    },
    cardRadius: {
        type: ControlType.Number,
        title: "Radius",
        defaultValue: 16,
        min: 0,
        max: 32,
    },
    maxCards: {
        type: ControlType.Number,
        title: "Max Cards",
        defaultValue: 12,
        min: 1,
        max: 12,
    },
    controlRadius: {
        type: ControlType.Number,
        title: "Control Radius",
        defaultValue: 12,
        min: 8,
        max: 20,
    },
    maxWidth: {
        type: ControlType.Number,
        title: "Max Width",
        defaultValue: 1200,
        min: 900,
        max: 1440,
        step: 10,
    },
    horizontalPadding: {
        type: ControlType.Number,
        title: "Pad X",
        defaultValue: 24,
        min: 12,
        max: 64,
    },
    verticalPadding: {
        type: ControlType.Number,
        title: "Pad Y",
        defaultValue: 32,
        min: 16,
        max: 96,
    },
})
