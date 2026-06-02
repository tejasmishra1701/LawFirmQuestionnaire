import { useState } from "react";

const sections = [
  {
    id: "basics",
    icon: "⚖",
    title: "Firm Basics",
    color: "#C9A84C",
    questions: [
      { id: "firm_name", label: "Firm name", type: "text", placeholder: "e.g. Sharma & Associates Law Offices" },
      { id: "tagline", label: "Tagline or slogan (if any)", type: "text", placeholder: "e.g. Trusted counsel in the NCR since 2001" },
      { id: "founded", label: "Year established", type: "text", placeholder: "e.g. 2008" },
      { id: "logo", label: "Do you have a logo?", type: "radio", options: ["Yes – file available", "Yes – but needs redesign", "No – needs to be created"] },
      { id: "office_address", label: "Office address in Gurugram", type: "textarea", placeholder: "e.g. Suite 402, DLF Cyber City, Phase II, Sector 24, Gurugram – 122002" },
      { id: "hours", label: "Office hours", type: "text", placeholder: "e.g. Mon–Sat, 9:30 am – 6:30 pm" },
    ],
  },
  {
    id: "services",
    icon: "📋",
    title: "Practice Areas",
    color: "#2D6A9F",
    questions: [
      { id: "practice_areas", label: "List all your practice areas", type: "textarea", placeholder: "e.g. Corporate & Commercial, Real Estate, Matrimonial, Criminal, Arbitration, IPR…" },
      { id: "specialization", label: "One area you most want to be known for", type: "text", placeholder: "e.g. RERA disputes, NRI property, high-value divorces…" },
      { id: "courts", label: "Courts / tribunals you primarily practise in", type: "checkbox", options: ["Supreme Court of India", "Delhi High Court", "Punjab & Haryana High Court", "District Courts (Gurugram / Faridabad)", "NCLT / NCLAT", "DRT / DRAT", "Consumer Forums", "Arbitration"] },
      { id: "geography", label: "Area you serve", type: "radio", options: ["Gurugram only", "Gurugram + Delhi NCR", "Pan-India", "International / NRI clients too"] },
      { id: "free_consult", label: "Do you offer a free initial consultation?", type: "radio", options: ["Yes – always", "Yes – for certain cases", "Paid consultation only"] },
    ],
  },
  {
    id: "team",
    icon: "👤",
    title: "Team",
    color: "#5B4A8A",
    questions: [
      { id: "attorney_count", label: "How many advocates should be featured on the site?", type: "text", placeholder: "e.g. 1 senior partner + 3 associates" },
      { id: "headshots", label: "Do you have professional headshots?", type: "radio", options: ["Yes – ready to use", "Need a photo shoot", "Some team members have them"] },
      { id: "bios", label: "Are advocate bios written?", type: "radio", options: ["Yes – fully written", "Rough drafts exist", "Need to be written"] },
      { id: "credentials", label: "Key credentials / memberships to highlight", type: "textarea", placeholder: "e.g. Bar Council of Haryana, Senior Advocate designation, LLM, any rankings or media mentions…" },
    ],
  },
  {
    id: "goals",
    icon: "🎯",
    title: "Goals & Clients",
    color: "#B5451B",
    questions: [
      { id: "primary_goal", label: "What should the website primarily do?", type: "checkbox", options: ["Bring in new individual clients", "Attract corporate / business clients", "Reach NRI clients", "Build credibility & trust", "Rank on Google"] },
      { id: "ideal_client", label: "In one line — who is your best client?", type: "text", placeholder: "e.g. Gurugram HNI in a property dispute, MNC needing a corporate retainer…" },
      { id: "pain_points", label: "What do clients worry about most when they first call you?", type: "textarea", placeholder: "e.g. Cost, timelines, finding someone trustworthy…" },
    ],
  },
  {
    id: "content",
    icon: "✍",
    title: "Content",
    color: "#7A5C1E",
    questions: [
      { id: "existing_content", label: "Do you have existing content we can use?", type: "radio", options: ["Yes – old website / brochures", "Some content exists", "Starting from scratch"] },
      { id: "copy_owner", label: "Who writes the copy?", type: "radio", options: ["We provide it", "You write it for us", "Collaborative"] },
      { id: "content_language", label: "Website language", type: "radio", options: ["English only", "Hindi only", "Both English & Hindi"] },
      { id: "blog", label: "Do you want a legal updates / blog section?", type: "radio", options: ["Yes – we'll maintain it", "Yes – want help with content", "No"] },
      { id: "testimonials", label: "Do you have client testimonials or Google reviews?", type: "radio", options: ["Yes – ready to share", "Have some – need to compile", "None yet"] },
      { id: "faqs", label: "Top 3 questions clients always ask you", type: "textarea", placeholder: "e.g. What are your fees? How long will my case take? Do you handle NRI matters?…" },
    ],
  },
  {
    id: "leads",
    icon: "📞",
    title: "Enquiries & Leads",
    color: "#1A5E8A",
    questions: [
      { id: "lead_channels", label: "How should people reach you from the site?", type: "checkbox", options: ["Phone call", "WhatsApp", "Contact form", "Email", "Appointment booking"] },
      { id: "whatsapp_number", label: "WhatsApp / contact number for the site", type: "text", placeholder: "+91 98XXX XXXXX" },
      { id: "form_fields", label: "What should the enquiry form ask?", type: "checkbox", options: ["Name", "Mobile number", "Email", "City", "Type of legal matter", "Brief description", "Preferred callback time"] },
    ],
  },
  {
    id: "seo",
    icon: "🔍",
    title: "Google & Online Presence",
    color: "#3A7D44",
    questions: [
      { id: "keywords", label: "How do you want clients to find you on Google?", type: "textarea", placeholder: "e.g. 'property lawyer Gurugram', 'best divorce advocate Gurgaon', 'corporate law firm Cyber City'…" },
      { id: "google_business", label: "Do you have a Google Business / Maps listing?", type: "radio", options: ["Yes – fully set up", "Yes – but incomplete", "No"] },
      { id: "social_media", label: "Social media profiles to link on the site", type: "checkbox", options: ["LinkedIn (firm page)", "LinkedIn (personal)", "Facebook", "Instagram", "None"] },
      { id: "existing_domain", label: "Do you have an existing domain / website?", type: "radio", options: ["Yes – keeping it", "Yes – want to change it", "No domain yet"] },
    ],
  },
  {
    id: "technical",
    icon: "⚙",
    title: "Technical Needs",
    color: "#4A4A6A",
    questions: [
      { id: "client_portal", label: "Do you need a client portal (documents, case updates)?", type: "radio", options: ["Yes – essential", "Nice to have", "No"] },
      { id: "online_payments", label: "Should clients be able to pay fees online?", type: "radio", options: ["Yes – via Razorpay / UPI", "No – handled offline / NEFT", "Would like to offer this eventually"] },
      { id: "multilingual", label: "Hindi version of the site?", type: "radio", options: ["Yes – full Hindi site", "Yes – bilingual (English + Hindi)", "English only is fine"] },
    ],
  },
  {
    id: "compliance",
    icon: "🛡",
    title: "BCI & Compliance",
    color: "#8A3030",
    questions: [
      { id: "bci_rules", label: "Are you aware of Bar Council of India rules on advocate advertising?", type: "radio", options: ["Yes – we know the restrictions", "Somewhat – flag anything for us", "No – please advise"] },
      { id: "bci_disclaimer", label: "BCI mandatory disclaimer on all pages?", type: "radio", options: ["Yes – site-wide", "We'll handle this ourselves"] },
      { id: "privacy_policy", label: "Privacy Policy & Terms of Use", type: "radio", options: ["We have them – will provide", "Need them drafted", "Not sure if needed"] },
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
      { id: "ongoing", label: "Support needed after launch?", type: "checkbox", options: ["Hosting & maintenance", "SEO management", "Content updates", "Just the build – we'll manage"] },
      { id: "contact_person", label: "Point of contact name & designation", type: "text", placeholder: "e.g. Adv. Rajesh Sharma, Senior Partner" },
      { id: "contact_phone", label: "Mobile number", type: "text", placeholder: "+91 XXXXX XXXXX" },
      { id: "contact_email", label: "Email address", type: "text", placeholder: "name@firmname.in" },
      { id: "anything_else", label: "Anything else we should know before we begin?", type: "textarea", placeholder: "Must-haves, past experiences, dealbreakers, upcoming events to promote…" },
    ],
  },
];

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
      <div style={{
        minHeight: "100vh", background: "#0D0D0F",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'Georgia', serif", padding: "2rem"
      }}>
        <div style={{ textAlign: "center", maxWidth: 520 }}>
          <div style={{ fontSize: "3.5rem", marginBottom: "1.5rem" }}>⚖</div>
          <h1 style={{ color: "#C9A84C", fontSize: "1.8rem", marginBottom: "1rem", letterSpacing: "0.05em" }}>
            Thank You
          </h1>
          <p style={{ color: "#888", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2rem" }}>
            We'll review your responses and be in touch within 1–2 working days to schedule a kickoff call.
          </p>
          <div style={{ background: "#1A1A1E", border: "1px solid #2A2A2E", borderRadius: 8, padding: "1.25rem", textAlign: "left" }}>
            <p style={{ color: "#C9A84C", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Summary</p>
            <p style={{ color: "#666", fontSize: "0.85rem" }}>
              {answeredCount} of {totalQuestions} questions answered across {sections.length} sections
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0D0D0F", fontFamily: "'Georgia', serif", color: "#E8E4DC" }}>

      {/* Header */}
      <div style={{
        borderBottom: "1px solid #1E1E22", padding: "1.25rem 2rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, background: "#0D0D0F", zIndex: 50
      }}>
        <div>
          <div style={{ fontSize: "0.6rem", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "0.2rem" }}>
            Website Project Intake · Gurugram
          </div>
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
        <div style={{ width: 190, flexShrink: 0 }}>
          <div style={{ position: "sticky", top: 80 }}>
            {sections.map((s, i) => {
              const sAnswered = s.questions.filter(q => {
                const v = answers[q.id];
                return v && (typeof v === "string" ? v.trim() !== "" : v.length > 0);
              }).length;
              const isActive = i === currentSection;
              const isDone = sAnswered === s.questions.length;
              return (
                <button key={s.id}
                  onClick={() => { setAnimating(true); setTimeout(() => { setCurrentSection(i); setAnimating(false); }, 150); }}
                  style={{
                    display: "flex", alignItems: "center", gap: "0.55rem",
                    width: "100%", padding: "0.55rem 0.7rem",
                    background: isActive ? "#1A1A1E" : "transparent",
                    border: isActive ? `1px solid ${s.color}33` : "1px solid transparent",
                    borderRadius: 6, cursor: "pointer", marginBottom: "0.2rem", transition: "all 0.2s"
                  }}>
                  <span style={{ fontSize: "0.8rem" }}>{s.icon}</span>
                  <span style={{ fontSize: "0.7rem", color: isActive ? "#E8E4DC" : "#555", flex: 1, textAlign: "left", fontFamily: "'Georgia', serif" }}>{s.title}</span>
                  {isDone
                    ? <span style={{ color: "#3A7D44", fontSize: "0.65rem" }}>✓</span>
                    : sAnswered > 0 && <span style={{ color: s.color, fontSize: "0.58rem", fontFamily: "monospace" }}>{sAnswered}/{s.questions.length}</span>
                  }
                </button>
              );
            })}
          </div>
        </div>

        {/* Main */}
        <div style={{ flex: 1, opacity: animating ? 0 : 1, transform: animating ? "translateY(8px)" : "translateY(0)", transition: "all 0.2s ease" }}>

          {/* Section header */}
          <div style={{ marginBottom: "1.75rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.7rem", borderBottom: `2px solid ${section.color}`, paddingBottom: "0.6rem", marginBottom: "0.4rem" }}>
              <span style={{ fontSize: "1.3rem" }}>{section.icon}</span>
              <h2 style={{ fontSize: "1.2rem", color: "#E8E4DC", letterSpacing: "0.05em", fontWeight: 400, margin: 0 }}>{section.title}</h2>
            </div>
            <p style={{ color: "#555", fontSize: "0.75rem", letterSpacing: "0.05em" }}>Section {currentSection + 1} of {sections.length}</p>
          </div>

          {/* Questions */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {section.questions.map((q, qi) => (
              <div key={q.id} style={{ background: "#111114", border: "1px solid #1E1E22", borderRadius: 8, padding: "1.1rem 1.4rem" }}>
                <label style={{ display: "block", marginBottom: "0.7rem", fontSize: "0.85rem", color: "#C8C4BC", letterSpacing: "0.02em", lineHeight: 1.5 }}>
                  <span style={{ color: section.color, marginRight: "0.5rem", fontSize: "0.68rem" }}>{String(qi + 1).padStart(2, "0")}</span>
                  {q.label}
                </label>

                {q.type === "text" && (
                  <input type="text" value={answers[q.id] || ""} placeholder={q.placeholder}
                    onChange={e => handleAnswer(q.id, e.target.value)}
                    style={{ width: "100%", background: "#0D0D0F", border: `1px solid ${answers[q.id] ? section.color + "55" : "#2A2A2E"}`, borderRadius: 5, padding: "0.6rem 0.85rem", color: "#E8E4DC", fontSize: "0.85rem", fontFamily: "'Georgia', serif", outline: "none", transition: "border-color 0.2s", boxSizing: "border-box" }} />
                )}

                {q.type === "textarea" && (
                  <textarea value={answers[q.id] || ""} placeholder={q.placeholder} rows={3}
                    onChange={e => handleAnswer(q.id, e.target.value)}
                    style={{ width: "100%", background: "#0D0D0F", border: `1px solid ${answers[q.id] ? section.color + "55" : "#2A2A2E"}`, borderRadius: 5, padding: "0.6rem 0.85rem", color: "#E8E4DC", fontSize: "0.85rem", fontFamily: "'Georgia', serif", outline: "none", resize: "vertical", transition: "border-color 0.2s", boxSizing: "border-box" }} />
                )}

                {q.type === "radio" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                    {q.options.map(opt => (
                      <label key={opt} style={{ display: "flex", alignItems: "center", gap: "0.7rem", cursor: "pointer", padding: "0.45rem 0.7rem", borderRadius: 5, border: `1px solid ${answers[q.id] === opt ? section.color + "55" : "#1E1E22"}`, background: answers[q.id] === opt ? section.color + "0D" : "transparent", transition: "all 0.15s" }}>
                        <div style={{ width: 13, height: 13, borderRadius: "50%", border: `2px solid ${answers[q.id] === opt ? section.color : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          {answers[q.id] === opt && <div style={{ width: 5, height: 5, borderRadius: "50%", background: section.color }} />}
                        </div>
                        <input type="radio" name={q.id} value={opt} checked={answers[q.id] === opt} onChange={() => handleAnswer(q.id, opt)} style={{ display: "none" }} />
                        <span style={{ fontSize: "0.82rem", color: answers[q.id] === opt ? "#E8E4DC" : "#888" }}>{opt}</span>
                      </label>
                    ))}
                  </div>
                )}

                {q.type === "checkbox" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                    {q.options.map(opt => {
                      const checked = (answers[q.id] || []).includes(opt);
                      return (
                        <label key={opt} style={{ display: "flex", alignItems: "center", gap: "0.7rem", cursor: "pointer", padding: "0.45rem 0.7rem", borderRadius: 5, border: `1px solid ${checked ? section.color + "55" : "#1E1E22"}`, background: checked ? section.color + "0D" : "transparent", transition: "all 0.15s" }}>
                          <div style={{ width: 13, height: 13, borderRadius: 3, border: `2px solid ${checked ? section.color : "#333"}`, background: checked ? section.color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            {checked && <span style={{ color: "#000", fontSize: "0.5rem", fontWeight: 700 }}>✓</span>}
                          </div>
                          <input type="checkbox" checked={checked} onChange={() => handleCheckbox(q.id, opt)} style={{ display: "none" }} />
                          <span style={{ fontSize: "0.82rem", color: checked ? "#E8E4DC" : "#888" }}>{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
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
