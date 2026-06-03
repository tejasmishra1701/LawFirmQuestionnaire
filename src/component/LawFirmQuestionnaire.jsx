import { useState } from "react";

const BCI_NOTICE = "⚠ BCI Rule 36 Note";

const sections = [
  {
    id: "basics",
    icon: "⚖",
    title: "Firm Basics",
    color: "#C9A84C",
    questions: [
      { id: "firm_name", label: "Firm name (as registered / on BCI enrolment)", type: "text", placeholder: "e.g. Sharma & Associates, Advocates & Legal Consultants" },
      { id: "founded", label: "Year established", type: "text", placeholder: "e.g. 2004" },
      { id: "firm_type", label: "Type of legal entity", type: "radio", options: ["Sole proprietorship / individual advocate", "Partnership firm", "Law chambers", "LLP"] },
      { id: "logo", label: "Do you have a logo?", type: "radio", options: ["Yes – file available", "Yes – but needs redesign", "No – needs to be created"] },
      { id: "office_address", label: "Full office address in Gurugram", type: "textarea", placeholder: "e.g. Suite 402, DLF Cyber City, Phase II, Sector 24, Gurugram – 122002, Haryana" },
      { id: "hours", label: "Office hours", type: "text", placeholder: "e.g. Mon–Sat, 9:30 am – 6:30 pm" },
      { id: "phone", label: "Office phone / mobile number", type: "text", placeholder: "+91 XXXXX XXXXX" },
      { id: "email", label: "Office email address", type: "text", placeholder: "contact@firmname.in" },
    ],
  },
  {
    id: "qualifications",
    icon: "🎓",
    title: "Qualifications & Enrolment",
    color: "#5B4A8A",
    note: "Under Rule 36, only academic and professional qualifications are permitted on an advocate's website. We'll display these accurately and factually.",
    questions: [
      { id: "attorney_count", label: "How many advocates should be listed on the site?", type: "text", placeholder: "e.g. 1 senior partner + 3 associates" },
      { id: "enrolment_bars", label: "Bar Council enrolment details for each advocate", type: "textarea", placeholder: "e.g. Adv. Rajesh Sharma – Bar Council of Haryana, Enrolment No. H/XXXX/XXXX\nAdv. Priya Singh – Bar Council of Delhi, Enrolment No. D/XXXX/XXXX" },
      { id: "academic_qualifications", label: "Academic qualifications of each advocate", type: "textarea", placeholder: "e.g. LLB – Campus Law Centre, Delhi University (2001); LLM – NLU Delhi (2003)…" },
      { id: "senior_advocate", label: "Has any advocate been designated Senior Advocate by a High Court or Supreme Court?", type: "radio", options: ["Yes", "No"] },
      { id: "professional_memberships", label: "Professional body memberships (factual only)", type: "textarea", placeholder: "e.g. Supreme Court Bar Association, High Court Bar Association Chandigarh, SCBA…" },
      { id: "headshots", label: "Do you have professional headshots?", type: "radio", options: ["Yes – ready to use", "Need a photo shoot", "Some advocates have them"] },
      { id: "bios_written", label: "Are advocate bios written (qualifications + experience only — no promotional language)?", type: "radio", options: ["Yes – factual bios ready", "Rough drafts exist", "Need to be written"] },
    ],
  },
  {
    id: "practice",
    icon: "📋",
    title: "Areas of Practice",
    color: "#2D6A9F",
    note: "Rule 36 permits listing areas of practice. We list them factually — no superlatives, no 'best', no 'specialising in winning cases' type language.",
    questions: [
      { id: "practice_areas", label: "List all areas of practice", type: "textarea", placeholder: "e.g. Corporate & Commercial Law, Real Estate & Property, Matrimonial & Family, Criminal Defence, Arbitration & Mediation, Debt Recovery, Intellectual Property…" },
      { id: "courts", label: "Courts and tribunals where the firm practises", type: "checkbox", options: ["Supreme Court of India", "Delhi High Court", "Punjab & Haryana High Court", "District Courts – Gurugram", "District Courts – Faridabad", "NCLT / NCLAT", "DRT / DRAT", "Consumer Disputes Forums", "Arbitration (domestic)", "Arbitration (international)"] },
      { id: "geography", label: "Geographic area served (factual statement only)", type: "radio", options: ["Gurugram / Haryana", "Delhi NCR", "Pan-India", "Including NRI / international matters"] },
    ],
  },
  {
    id: "content",
    icon: "✍",
    title: "Website Content",
    color: "#7A5C1E",
    note: "This is the most legally sensitive section. Content must be informational, not promotional. We will flag anything that risks a Rule 36 violation before publishing.",
    questions: [
      { id: "content_language", label: "Website language", type: "radio", options: ["English only", "Hindi only", "Both English & Hindi"] },
      { id: "existing_content", label: "Do you have any existing content we can review?", type: "radio", options: ["Yes – old website / brochures", "Some written content exists", "Starting from scratch"] },
      { id: "copy_owner", label: "Who will draft the text content?", type: "radio", options: ["We'll provide it (we'll review for Rule 36 compliance)", "You write it for us (we'll keep it compliant)", "Collaborative"] },
      {
        id: "educational_articles",
        label: "Do you want an educational legal articles section? (Permissible if genuinely informational — explains law, not promotes firm)",
        type: "radio",
        options: ["Yes – purely educational content", "No – keep the site static", "Not sure – advise us"]
      },
      {
        id: "testimonials_aware",
        label: `${BCI_NOTE_PLACEHOLDER} Client testimonials and reviews are NOT permitted under Rule 36 — they constitute indirect solicitation. Are you aware of this?`,
        type: "radio",
        options: ["Yes – we will not include them", "We were not aware – thank you for flagging", "We'd like to discuss this further"]
      },
      {
        id: "case_results_aware",
        label: `${BCI_NOTE_PLACEHOLDER} Showcasing case results, verdicts, or settlements is prohibited under Rule 36 (it amounts to advertising via cases handled). Are you aware of this?`,
        type: "radio",
        options: ["Yes – we will not include them", "We were not aware – thank you for flagging", "We'd like to seek legal opinion on this"]
      },
    ],
  },
  {
    id: "contact",
    icon: "📞",
    title: "Contact & Enquiries",
    color: "#1A5E8A",
    note: "A contact form is permissible — it's a functional tool, not solicitation. However, language like 'Get a free consultation today!' would be prohibited. The form must be neutral.",
    questions: [
      { id: "lead_channels", label: "How should visitors contact the firm?", type: "checkbox", options: ["Phone call", "WhatsApp (click-to-chat)", "Contact / enquiry form", "Email"] },
      { id: "whatsapp_number", label: "WhatsApp number for the site (if applicable)", type: "text", placeholder: "+91 98XXX XXXXX" },
      {
        id: "form_fields",
        label: "What fields should the contact form include? (Keep it neutral — no 'describe your case' language that implies solicitation)",
        type: "checkbox",
        options: ["Full name", "Mobile number", "Email address", "City", "Nature of legal matter (dropdown — factual categories only)", "Brief message", "Preferred callback time"]
      },
      {
        id: "consultation_language",
        label: "How should the consultation offering be described on the site?",
        type: "radio",
        options: [
          "\"Contact us for an appointment\" (safest, fully compliant)",
          "\"Initial consultation available\" (neutral, generally acceptable)",
          "\"Free consultation\" (higher risk — we advise against this)"
        ]
      },
    ],
  },
  {
    id: "online_presence",
    icon: "🔍",
    title: "Online Presence & SEO",
    color: "#3A7D44",
    note: "Paid advertising (Google Ads, Meta Ads) is explicitly prohibited under Rule 36. Organic SEO via informational content is a grey area — we build it carefully.",
    questions: [
      {
        id: "paid_ads_aware",
        label: `${BCI_NOTE_PLACEHOLDER} Paid advertising campaigns (Google Ads, Meta Ads, LinkedIn Ads) targeting potential clients are prohibited under Rule 36. Are you aware of this?`,
        type: "radio",
        options: ["Yes – we will not run paid ads", "We were not aware – thank you for flagging", "We'd like to discuss the boundaries"]
      },
      { id: "google_business", label: "Do you have a Google Business / Maps listing? (Permitted — it's a directory listing, not advertising)", type: "radio", options: ["Yes – fully set up", "Yes – incomplete / unverified", "No"] },
      { id: "existing_domain", label: "Existing domain / website?", type: "radio", options: ["Yes – keeping it", "Yes – want to change it", "No domain yet"] },
      { id: "social_media", label: "Social media profiles to link on the site (informational only — no promotional posts)", type: "checkbox", options: ["LinkedIn (firm page)", "LinkedIn (personal profiles)", "Facebook (informational page only)", "None"] },
      {
        id: "seo_approach",
        label: "For SEO, which approach do you prefer?",
        type: "radio",
        options: [
          "Educational articles only — explains law, no promotional intent (compliant)",
          "Structured informational pages per practice area (compliant)",
          "Aggressive SEO content — we'll assess compliance case by case",
          "No SEO focus — pure informational site"
        ]
      },
    ],
  },
  {
    id: "technical",
    icon: "⚙",
    title: "Technical Requirements",
    color: "#4A4A6A",
    questions: [
      { id: "platform", label: "Platform preference", type: "radio", options: ["Next.js (recommended for this project)", "WordPress", "No preference – recommend one"] },
      { id: "hosting", label: "Hosting", type: "radio", options: ["We have hosting", "Need you to handle it (India-based server preferred)", "Not sure"] },
      { id: "client_portal", label: "Do you need a client document / case update portal?", type: "radio", options: ["Yes – for existing clients only (not public-facing)", "No", "Maybe later"] },
      { id: "online_payments", label: "Online fee payment for existing clients?", type: "radio", options: ["Yes – Razorpay / UPI (for existing clients only)", "No – handled offline", "Would like this eventually"] },
      { id: "multilingual", label: "Hindi version of the site?", type: "radio", options: ["Yes – full Hindi site", "Yes – bilingual (English + Hindi)", "English only"] },
      { id: "mobile_priority", label: "Most of your clients find you on mobile or desktop?", type: "radio", options: ["Primarily mobile", "Mix of both", "Primarily desktop"] },
    ],
  },
  {
    id: "compliance",
    icon: "🛡",
    title: "BCI Compliance & Disclaimers",
    color: "#8A3030",
    note: "This section is critical. Non-compliance with Rule 36 can result in disciplinary proceedings under Section 35 of the Advocates Act, 1961, including suspension of enrolment.",
    questions: [
      {
        id: "bci_awareness",
        label: "How familiar are you with BCI Rule 36 and the July 2024 / March 2025 BCI directives on digital advertising?",
        type: "radio",
        options: [
          "Fully aware – we've reviewed the directives",
          "Generally aware – please flag anything specific",
          "Not fully aware – please guide us through it"
        ]
      },
      {
        id: "mandatory_disclaimer",
        label: "The site must carry a mandatory BCI disclaimer. Where should it appear?",
        type: "radio",
        options: [
          "Footer of every page (standard practice)",
          "Dedicated disclaimer page + footer link",
          "You decide the best placement"
        ]
      },
      {
        id: "disclaimer_text",
        label: "Preferred disclaimer text approach",
        type: "radio",
        options: [
          "Use standard BCI-approved language (recommended)",
          "We have our own drafted disclaimer – will provide",
          "Please draft one for us to review with our own counsel"
        ]
      },
      { id: "privacy_policy", label: "Privacy Policy & Terms of Use (required under IT Act / DPDP Act 2023)", type: "radio", options: ["We have them – will provide", "Need them drafted", "Not sure if needed"] },
      {
        id: "content_review",
        label: "Before launch, should all content be reviewed by your own legal counsel for Rule 36 compliance?",
        type: "radio",
        options: [
          "Yes – we will have our counsel review before sign-off",
          "We trust your compliance guidance – proceed",
          "We'll review it ourselves"
        ]
      },
    ],
  },
  {
    id: "budget",
    icon: "💼",
    title: "Budget & Timeline",
    color: "#2A4A6A",
    questions: [
      { id: "budget_range", label: "Budget for design & development (INR)", type: "radio", options: ["Under ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000 – ₹2,50,000", "₹2,50,000+", "Flexible – let's discuss"] },
      { id: "launch_date", label: "Target launch date (if any)", type: "text", placeholder: "e.g. Within 6 weeks, before Diwali, no hard deadline…" },
      { id: "ongoing", label: "Support needed after launch?", type: "checkbox", options: ["Hosting & maintenance", "Content updates (educational articles)", "Technical support", "Just the build – we'll manage"] },
      { id: "contact_person", label: "Point of contact — name & designation", type: "text", placeholder: "e.g. Adv. Rajesh Sharma, Senior Partner" },
      { id: "contact_phone", label: "Mobile number", type: "text", placeholder: "+91 XXXXX XXXXX" },
      { id: "contact_email", label: "Email address", type: "text", placeholder: "name@firmname.in" },
      { id: "anything_else", label: "Anything else we should know before we begin?", type: "textarea", placeholder: "Requirements, concerns about compliance, content you've already prepared, upcoming events, anything at all…" },
    ],
  },
];

// fix the placeholder constant
sections[3].questions[4].label = "⚠ BCI Rule 36 — Client testimonials and reviews are NOT permitted — they constitute indirect solicitation. Are you aware of this?";
sections[3].questions[5].label = "⚠ BCI Rule 36 — Showcasing case results or verdicts is prohibited (it amounts to advertising via cases handled). Are you aware of this?";
sections[5].questions[0].label = "⚠ BCI Rule 36 — Paid advertising (Google Ads, Meta Ads, LinkedIn Ads) targeting potential clients is prohibited. Are you aware of this?";

// remove placeholder constant refs
const BCI_NOTE_PLACEHOLDER = "⚠ BCI Rule 36";

const totalQuestions = sections.reduce((a, s) => a + s.questions.length, 0);

export default function LawFirmQuestionnaire() {
  const [currentSection, setCurrentSection] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [animating, setAnimating] = useState(false);

  const section = sections[currentSection];
  const answeredCount = Object.keys(answers).filter(k => {
    const v = answers[k];
    return v && (typeof v === "string" ? v.trim() !== "" : v.length > 0);
  }).length;
  const progress = Math.round((answeredCount / totalQuestions) * 100);

  function handleAnswer(qid, value) {
    setAnswers(prev => ({ ...prev, [qid]: value }));
  }

  function handleCheckbox(qid, option) {
    const current = answers[qid] || [];
    const updated = current.includes(option)
      ? current.filter(o => o !== option)
      : [...current, option];
    setAnswers(prev => ({ ...prev, [qid]: updated }));
  }

  function navigate(dir) {
    setAnimating(true);
    setTimeout(() => {
      setCurrentSection(prev => prev + dir);
      setAnimating(false);
    }, 200);
  }

  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", background: "#0D0D0F", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Georgia', serif", padding: "2rem" }}>
        <div style={{ textAlign: "center", maxWidth: 520 }}>
          <div style={{ fontSize: "3.5rem", marginBottom: "1.5rem" }}>⚖</div>
          <h1 style={{ color: "#C9A84C", fontSize: "1.8rem", marginBottom: "1rem", letterSpacing: "0.05em" }}>Thank You</h1>
          <p style={{ color: "#888", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2rem" }}>
            We'll review your responses and be in touch within 1–2 working days to schedule a kickoff call.
          </p>
          <div style={{ background: "#1A1A1E", border: "1px solid #2A2A2E", borderRadius: 8, padding: "1.25rem", textAlign: "left" }}>
            <p style={{ color: "#C9A84C", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Summary</p>
            <p style={{ color: "#666", fontSize: "0.85rem" }}>{answeredCount} of {totalQuestions} questions answered across {sections.length} sections</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0D0D0F", fontFamily: "'Georgia', serif", color: "#E8E4DC" }}>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #1E1E22", padding: "1.25rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, background: "#0D0D0F", zIndex: 50 }}>
        <div>
          <div style={{ fontSize: "0.6rem", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "0.2rem" }}>Website Project Intake · Gurugram · BCI Rule 36 Compliant</div>
          <div style={{ fontSize: "0.95rem", color: "#E8E4DC", letterSpacing: "0.03em" }}>Law Firm Questionnaire</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "0.65rem", color: "#555", marginBottom: "0.35rem" }}>{answeredCount} / {totalQuestions} answered</div>
          <div style={{ width: 130, height: 3, background: "#1E1E22", borderRadius: 2 }}>
            <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #C9A84C, #E8C96A)", borderRadius: 2, transition: "width 0.4s ease" }} />
          </div>
        </div>
      </div>

      <div style={{ display: "flex", maxWidth: 1060, margin: "0 auto", padding: "2rem 1.5rem", gap: "2rem" }}>

        {/* Sidebar */}
        <div style={{ width: 195, flexShrink: 0 }}>
          <div style={{ position: "sticky", top: 80 }}>
            {sections.map((s, i) => {
              const sAnswered = s.questions.filter(q => { const v = answers[q.id]; return v && (typeof v === "string" ? v.trim() !== "" : v.length > 0); }).length;
              const isActive = i === currentSection;
              const isDone = sAnswered === s.questions.length;
              return (
                <button key={s.id}
                  onClick={() => { setAnimating(true); setTimeout(() => { setCurrentSection(i); setAnimating(false); }, 150); }}
                  style={{ display: "flex", alignItems: "center", gap: "0.55rem", width: "100%", padding: "0.55rem 0.7rem", background: isActive ? "#1A1A1E" : "transparent", border: isActive ? `1px solid ${s.color}33` : "1px solid transparent", borderRadius: 6, cursor: "pointer", marginBottom: "0.2rem", transition: "all 0.2s" }}>
                  <span style={{ fontSize: "0.8rem" }}>{s.icon}</span>
                  <span style={{ fontSize: "0.7rem", color: isActive ? "#E8E4DC" : "#555", flex: 1, textAlign: "left", fontFamily: "'Georgia', serif" }}>{s.title}</span>
                  {isDone ? <span style={{ color: "#3A7D44", fontSize: "0.65rem" }}>✓</span>
                    : sAnswered > 0 && <span style={{ color: s.color, fontSize: "0.58rem", fontFamily: "monospace" }}>{sAnswered}/{s.questions.length}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main */}
        <div style={{ flex: 1, opacity: animating ? 0 : 1, transform: animating ? "translateY(8px)" : "translateY(0)", transition: "all 0.2s ease" }}>

          {/* Section header */}
          <div style={{ marginBottom: "1.75rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.7rem", borderBottom: `2px solid ${section.color}`, paddingBottom: "0.6rem", marginBottom: "0.6rem" }}>
              <span style={{ fontSize: "1.3rem" }}>{section.icon}</span>
              <h2 style={{ fontSize: "1.2rem", color: "#E8E4DC", letterSpacing: "0.05em", fontWeight: 400, margin: 0 }}>{section.title}</h2>
            </div>
            {section.note && (
              <div style={{ background: "#1A1208", border: "1px solid #C9A84C33", borderRadius: 6, padding: "0.75rem 1rem", marginBottom: "0.5rem" }}>
                <p style={{ color: "#C9A84C", fontSize: "0.78rem", lineHeight: 1.6, margin: 0 }}>⚖ {section.note}</p>
              </div>
            )}
            <p style={{ color: "#555", fontSize: "0.75rem", letterSpacing: "0.05em" }}>Section {currentSection + 1} of {sections.length}</p>
          </div>

          {/* Questions */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}>
            {section.questions.map((q, qi) => {
              const isBciWarning = q.label.startsWith("⚠");
              return (
                <div key={q.id} style={{ background: isBciWarning ? "#160A0A" : "#111114", border: `1px solid ${isBciWarning ? "#8A303055" : "#1E1E22"}`, borderRadius: 8, padding: "1.1rem 1.4rem" }}>
                  <label style={{ display: "block", marginBottom: "0.7rem", fontSize: "0.85rem", color: isBciWarning ? "#E8A0A0" : "#C8C4BC", letterSpacing: "0.02em", lineHeight: 1.6 }}>
                    <span style={{ color: isBciWarning ? "#E05555" : section.color, marginRight: "0.5rem", fontSize: "0.68rem" }}>
                      {isBciWarning ? "" : String(qi + 1).padStart(2, "0")}
                    </span>
                    {q.label}
                  </label>

                  {q.type === "text" && (
                    <input type="text" value={answers[q.id] || ""} placeholder={q.placeholder} onChange={e => handleAnswer(q.id, e.target.value)}
                      style={{ width: "100%", background: "#0D0D0F", border: `1px solid ${answers[q.id] ? section.color + "55" : "#2A2A2E"}`, borderRadius: 5, padding: "0.6rem 0.85rem", color: "#E8E4DC", fontSize: "0.85rem", fontFamily: "'Georgia', serif", outline: "none", transition: "border-color 0.2s", boxSizing: "border-box" }} />
                  )}

                  {q.type === "textarea" && (
                    <textarea value={answers[q.id] || ""} placeholder={q.placeholder} rows={3} onChange={e => handleAnswer(q.id, e.target.value)}
                      style={{ width: "100%", background: "#0D0D0F", border: `1px solid ${answers[q.id] ? section.color + "55" : "#2A2A2E"}`, borderRadius: 5, padding: "0.6rem 0.85rem", color: "#E8E4DC", fontSize: "0.85rem", fontFamily: "'Georgia', serif", outline: "none", resize: "vertical", transition: "border-color 0.2s", boxSizing: "border-box" }} />
                  )}

                  {q.type === "radio" && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                      {q.options.map(opt => (
                        <label key={opt} style={{ display: "flex", alignItems: "flex-start", gap: "0.7rem", cursor: "pointer", padding: "0.5rem 0.7rem", borderRadius: 5, border: `1px solid ${answers[q.id] === opt ? section.color + "55" : "#1E1E22"}`, background: answers[q.id] === opt ? section.color + "0D" : "transparent", transition: "all 0.15s" }}>
                          <div style={{ width: 13, height: 13, borderRadius: "50%", border: `2px solid ${answers[q.id] === opt ? section.color : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "2px" }}>
                            {answers[q.id] === opt && <div style={{ width: 5, height: 5, borderRadius: "50%", background: section.color }} />}
                          </div>
                          <input type="radio" name={q.id} value={opt} checked={answers[q.id] === opt} onChange={() => handleAnswer(q.id, opt)} style={{ display: "none" }} />
                          <span style={{ fontSize: "0.82rem", color: answers[q.id] === opt ? "#E8E4DC" : "#888", lineHeight: 1.5 }}>{opt}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {q.type === "checkbox" && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                      {q.options.map(opt => {
                        const checked = (answers[q.id] || []).includes(opt);
                        return (
                          <label key={opt} style={{ display: "flex", alignItems: "flex-start", gap: "0.7rem", cursor: "pointer", padding: "0.5rem 0.7rem", borderRadius: 5, border: `1px solid ${checked ? section.color + "55" : "#1E1E22"}`, background: checked ? section.color + "0D" : "transparent", transition: "all 0.15s" }}>
                            <div style={{ width: 13, height: 13, borderRadius: 3, border: `2px solid ${checked ? section.color : "#333"}`, background: checked ? section.color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "2px" }}>
                              {checked && <span style={{ color: "#000", fontSize: "0.5rem", fontWeight: 700 }}>✓</span>}
                            </div>
                            <input type="checkbox" checked={checked} onChange={() => handleCheckbox(q.id, opt)} style={{ display: "none" }} />
                            <span style={{ fontSize: "0.82rem", color: checked ? "#E8E4DC" : "#888", lineHeight: 1.5 }}>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "2rem", paddingTop: "1.25rem", borderTop: "1px solid #1E1E22" }}>
            <button onClick={() => navigate(-1)} disabled={currentSection === 0}
              style={{ background: "transparent", border: "1px solid #2A2A2E", borderRadius: 5, padding: "0.55rem 1.1rem", color: currentSection === 0 ? "#333" : "#888", cursor: currentSection === 0 ? "not-allowed" : "pointer", fontSize: "0.78rem", letterSpacing: "0.08em", fontFamily: "'Georgia', serif" }}>
              ← Previous
            </button>
            <span style={{ color: "#444", fontSize: "0.72rem" }}>{currentSection + 1} / {sections.length}</span>
            {currentSection < sections.length - 1 ? (
              <button onClick={() => navigate(1)}
                style={{ background: section.color, border: "none", borderRadius: 5, padding: "0.55rem 1.4rem", color: "#0D0D0F", cursor: "pointer", fontSize: "0.78rem", letterSpacing: "0.08em", fontFamily: "'Georgia', serif", fontWeight: 600 }}>
                Next →
              </button>
            ) : (
              <button onClick={() => setSubmitted(true)}
                style={{ background: "linear-gradient(135deg, #C9A84C, #E8C96A)", border: "none", borderRadius: 5, padding: "0.6rem 1.6rem", color: "#0D0D0F", cursor: "pointer", fontSize: "0.78rem", letterSpacing: "0.1em", fontFamily: "'Georgia', serif", fontWeight: 700, textTransform: "uppercase" }}>
                Submit
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
