import React from "react"
import { addPropertyControls, ControlType } from "framer"
import { ShieldCheck, ShieldAlert, ArrowRight, BookOpen } from "lucide-react"

const categoryGradients: Record<string, string> = {
    "Content Creation": "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
    "Social Media": "linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)",
    Audio: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
    Business: "linear-gradient(135deg, #0b996f 0%, #10b981 100%)",
    Productivity: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)",
    Marketing: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    "Video Editing": "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)",
    Branding: "linear-gradient(135deg, #84cc16 0%, #10b981 100%)",
    Analytics: "linear-gradient(135deg, #6366f1 0%, #3b82f6 100%)",
    default: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
}

const formatCoursePrice = (course: any, currency = "INR") => {
    if (!course) return ""
    if (currency === "INR") {
        const paise = course.pricePaise ?? 0
        const rupees = Math.round(paise / 100)
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(rupees)
    } else {
        const cents = course.priceUsdCents ?? 0
        const dollars = cents / 100
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 2,
        }).format(dollars)
    }
}

interface MyComponentProps {
    course: any
    currency: "INR" | "USD"
    accentColor: string
    cardRadius: number
    cardBackground: string
    titleColor: string
    bodyColor: string
    borderColor: string
}

export default function CourseCard(props: MyComponentProps) {
    const {
        course = {
            courseName: "Sample Masterclass",
            description:
                "Learn step-by-step practical workflows built for modern creators and professionals.",
            mainCategory: "Content Creation",
            pricePaise: 199900,
            priceUsdCents: 3999,
            refundable: true,
            shortCourse: "Masterclass",
        },
        currency = "INR",
        accentColor = "#2681D1",
        cardRadius = 16,
        cardBackground = "#FFFFFF",
        titleColor = "#0F2A4A",
        bodyColor = "#5E5E5E",
        borderColor = "#DCE6F2",
    } = props

    const {
        courseName = "Untitled Course",
        description = "",
        mainCategory = "General",
        refundable = true,
    } = course || {}

    const gradient =
        categoryGradients[mainCategory] || categoryGradients["default"]
    const formattedPrice = formatCoursePrice(course, currency)

    return (
        <div style={{ width: "100%", height: "100%", position: "relative" }}>
            <style>{`
        .framer-course-card {
          position: relative; display: flex; flex-direction: column;
          background-color: ${cardBackground}; border: 1px solid ${borderColor};
          overflow: hidden; box-shadow: 0 8px 18px rgba(15, 42, 74, 0.08);
          font-family: 'Inter', system-ui, sans-serif; transition: all 0.25s ease;
          height: 100%; color: ${bodyColor};
        }
        .framer-course-card:hover { transform: translateY(-3px); border-color: ${accentColor}; box-shadow: 0 12px 24px rgba(15, 42, 74, 0.12); }
        .framer-card-cover { position: relative; height: 160px; width: 100%; display: flex; align-items: center; justify-content: center; }
        .framer-card-cover::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(15,42,74,0.12) 100%); }
        .framer-badges-top { position: absolute; top: 12px; left: 12px; right: 12px; display: flex; justify-content: flex-end; }
        .framer-badge { position: relative; z-index: 1; padding: 4px 10px; font-size: 11px; font-weight: 700; text-transform: uppercase; border-radius: 20px; background: rgba(255,255,255,0.9); color: #0f2a4a; border: 1px solid rgba(15,42,74,0.1); }
        .framer-card-body { padding: 20px; display: flex; flex-direction: column; flex-grow: 1; gap: 12px; }
        .framer-card-title { font-size: 19px; font-weight: 700; color: ${titleColor}; margin: 0; line-height: 1.35; }
        .framer-card-desc { font-size: 14px; line-height: 1.5; color: ${bodyColor}; margin: 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis; }
        .framer-card-meta { display: flex; align-items: center; justify-content: space-between; padding-top: 12px; border-top: 1px dashed ${borderColor}; margin-top: auto; }
        .framer-card-footer { display: flex; align-items: center; justify-content: space-between; padding-top: 8px; }
        .framer-price-val { font-size: 22px; font-weight: 800; color: ${titleColor}; }
        .framer-enroll-btn { display: inline-flex; align-items: center; gap: 6px; padding: 10px 18px; font-size: 13px; font-weight: 700; border-radius: 10px; color: #fff; background: ${accentColor}; border: 1px solid ${accentColor}; cursor: pointer; }
      `}</style>
            <article
                className="framer-course-card"
                style={{ borderRadius: `${cardRadius}px` }}
            >
                <div
                    className="framer-card-cover"
                    style={{ background: gradient }}
                >
                    <div className="framer-badges-top">
                        <span className="framer-badge">{mainCategory}</span>
                    </div>
                    <BookOpen
                        size={40}
                        color="rgba(255,255,255,0.9)"
                        style={{ position: "relative", zIndex: 1 }}
                    />
                </div>
                <div className="framer-card-body">
                    <h3 className="framer-card-title">{courseName}</h3>
                    <p className="framer-card-desc">{description}</p>
                    <div className="framer-card-meta">
                        <span
                            style={{
                                color: refundable ? accentColor : bodyColor,
                                display: "flex",
                                gap: "4px",
                                fontSize: "12px",
                                fontWeight: 600,
                            }}
                        >
                            {refundable ? (
                                <ShieldCheck size={14} />
                            ) : (
                                <ShieldAlert size={14} />
                            )}
                            {refundable ? "100% Refundable" : "Non-refundable"}
                        </span>
                        <span style={{ fontSize: "12px", color: bodyColor }}>
                            {course.shortCourse || "Course"}
                        </span>
                    </div>
                    <div className="framer-card-footer">
                        <div>
                            <div
                                style={{
                                    fontSize: "11px",
                                    textTransform: "uppercase",
                                    fontWeight: 600,
                                    color: bodyColor,
                                }}
                            >
                                Price
                            </div>
                            <div className="framer-price-val">
                                {formattedPrice}
                            </div>
                        </div>
                        <button className="framer-enroll-btn">
                            Enroll Now <ArrowRight size={14} />
                        </button>
                    </div>
                </div>
            </article>
        </div>
    )
}

addPropertyControls(CourseCard, {
    cardBackground: {
        type: ControlType.Color,
        title: "Card BG",
        defaultValue: "#FFFFFF",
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
    currency: {
        type: ControlType.Enum,
        title: "Currency",
        options: ["INR", "USD"],
        optionTitles: ["INR (₹)", "USD ($)"],
        defaultValue: "INR",
    },
})
