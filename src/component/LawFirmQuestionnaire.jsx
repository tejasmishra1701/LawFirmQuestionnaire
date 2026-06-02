import { useState } from "react";

const sections = [
  {
    id: "brand",
    icon: "⚖",
    title: "Business & Brand",
    color: "#C9A84C",
    questions: [
      { id: "firm_name", label: "Firm name", type: "text", placeholder: "e.g. Sharma & Associates Law Offices" },
      { id: "tagline", label: "Tagline or slogan (if any)", type: "text", placeholder: "e.g. Trusted counsel in the NCR since 2001" },
      { id: "founded", label: "Year established", type: "text", placeholder: "e.g. 2008" },
      { id: "firm_type", label: "Type of legal entity", type: "radio", options: ["Sole proprietorship / individual advocate", "Partnership firm", "LLP", "Law chambers"] },
      { id: "logo", label: "Do you have logo files ready?", type: "radio", options: ["Yes – SVG/PNG available", "Yes – but needs cleanup", "No – needs to be created"] },
      { id: "brand_colors", label: "Do you have brand colours / fonts defined?", type: "radio", options: ["Yes – exact hex codes", "Rough idea only", "Starting from scratch"] },
      { id: "tone", label: "What tone should your website convey?", type: "checkbox", options: ["Formal & authoritative", "Warm & approachable", "Bold & aggressive", "Calm & reassuring", "Modern & tech-forward"] },
      { id: "inspiration", label: "Any websites you admire (legal or otherwise)?", type: "textarea", placeholder: "List URLs or describe what you like about them…" },
    ],
  },
  {
    id: "services",
    icon: "📋",
    title: "Practice Areas & Services",
    color: "#2D6A9F",
    questions: [
      { id: "practice_areas", label: "List all your practice areas", type: "textarea", placeholder: "e.g. Corporate & Commercial, Real Estate / Property, Matrimonial & Family, Criminal, Debt Recovery, Arbitration, IPR, Employment…" },
      { id: "courts", label: "Which courts / tribunals do you primarily practise in?", type: "checkbox", options: ["Punjab & Haryana High Court", "Delhi High Court", "Supreme Court of India", "District Courts (Gurugram / Faridabad)", "NCLT / NCLAT", "DRT / DRAT", "Consumer Forums", "Arbitration (domestic & international)", "Other tribunals"] },
      { id: "specialization", label: "Any niche or specialisation you want to be known for?", type: "textarea", placeholder: "e.g. RERA disputes, NCR real estate, NRI property matters, startup / VC deals…" },
      { id: "free_consult", label: "Do you offer a free initial consultation?", type: "radio", options: ["Yes – always", "Yes – for certain cases", "Paid consultation only"] },
      { id: "consult_format", label: "How do consultations happen?", type: "checkbox", options: ["In-person at office", "Phone call", "Video call (Zoom / Meet)", "WhatsApp consultation", "Any of the above"] },
      { id: "geography", label: "What geographic area do you serve?", type: "radio", options: ["Gurugram only", "Gurugram + Delhi NCR", "Haryana statewide", "Pan-India", "International / NRI clients"] },
    ],
  },
  {
    id: "team",
    icon: "👤",
    title: "Team & Credibility",
    color: "#5B4A8A",
    questions: [
      { id: "attorney_count", label: "How many advocates / lawyers should be featured?", type: "text", placeholder: "e.g. 1 senior partner + 4 associates" },
      { id: "headshots", label: "Do you have professional headshots?", type: "radio", options: ["Yes – ready to use", "Need a photo shoot", "Some team members have them"] },
      { id: "bios", label: "Do you have written advocate bios?", type: "radio", options: ["Yes – fully written", "Rough drafts exist", "Need to be written"] },
      { id: "credentials", label: "Enrolment bars, designations & memberships to feature", type: "textarea", placeholder: "e.g. Bar Council of Haryana, Senior Advocate designation, SCBA member, BCI enrolment number, LLM / PhD…" },
      { id: "awards", label: "Any rankings, awards, or media mentions?", type: "textarea", placeholder: "e.g. Legal500 India, Chambers & Partners, Best Lawyers India, featured in The Hindu / Business Standard…" },
      { id: "staff", label: "Should paralegals or support staff be featured?", type: "radio", options: ["Yes", "No", "Only certain staff"] },
    ],
  },
  {
    id: "location",
    icon: "📍",
    title: "Location & Operations",
    color: "#2A7A5A",
    questions: [
      { id: "office_address", label: "Full office address in Gurugram", type: "textarea", placeholder: "e.g. Suite 402, DLF Cyber City, Phase II, Sector 24, Gurugram – 122002, Haryana" },
      { id: "office_count", label: "Number of office locations", type: "radio", options: ["Gurugram only", "Gurugram + Delhi", "Gurugram + multiple NCR offices", "4+ locations across India"] },
      { id: "office_photos", label: "Do you have professional office photos?", type: "radio", options: ["Yes – exterior & interior", "Partial photos only", "No photos yet"] },
      { id: "hours", label: "Office hours (include Saturday / court day availability)", type: "textarea", placeholder: "e.g. Mon–Sat 9:30 am – 6:30 pm, closed on national holidays…" },
      { id: "virtual", label: "Do clients need to visit in person?", type: "radio", options: ["Yes – primarily in-person", "Mostly virtual / remote", "Mix of both"] },
      { id: "parking", label: "Should parking / metro access info appear on the site?", type: "radio", options: ["Yes – it's a client convenience", "No", "Not sure"] },
    ],
  },
  {
    id: "goals",
    icon: "🎯",
    title: "Goals & Target Audience",
    color: "#B5451B",
    questions: [
      { id: "primary_goal", label: "Primary goal of the website", type: "checkbox", options: ["Generate new leads (individuals)", "Attract corporate / business clients", "Build credibility & trust", "Serve existing clients", "Rank on Google India", "Reach NRI / international clients", "All of the above"] },
      { id: "ideal_client", label: "Describe your ideal client", type: "textarea", placeholder: "e.g. Gurugram-based HNI in a property dispute, MNC needing ongoing corporate retainer, NRI with ancestral land issue in Haryana…" },
      { id: "client_language", label: "What language(s) do your clients primarily speak?", type: "checkbox", options: ["English", "Hindi", "Haryanvi", "Punjabi", "Other"] },
      { id: "pain_points", label: "What are clients most anxious or confused about?", type: "textarea", placeholder: "e.g. Court delays, legal fees, not knowing who to trust, language barriers, long property disputes…" },
      { id: "unwanted", label: "Any client types or case types you do NOT want?", type: "textarea", placeholder: "This helps us fine-tune your messaging…" },
    ],
  },
  {
    id: "content",
    icon: "✍",
    title: "Content & Copy",
    color: "#7A5C1E",
    questions: [
      { id: "existing_content", label: "Do you have existing content (old site, brochures, profiles)?", type: "radio", options: ["Yes – substantial content", "Some content exists", "Starting from scratch"] },
      { id: "copy_owner", label: "Who will write the copy?", type: "radio", options: ["We'll provide it", "You write it for us", "Collaborative effort"] },
      { id: "content_language", label: "Website content language(s)", type: "checkbox", options: ["English only", "Hindi only", "Both English & Hindi", "English + other regional language"] },
      { id: "blog", label: "Do you want a blog / legal updates section?", type: "radio", options: ["Yes – we'll maintain it", "Yes – want help with content", "No blog needed"] },
      { id: "blog_topics", label: "If yes, what topics? (helps with SEO planning)", type: "textarea", placeholder: "e.g. RERA updates, Haryana property laws, Supreme Court judgements, matrimonial law changes…" },
      { id: "faqs", label: "List 3–5 FAQs your clients always ask", type: "textarea", placeholder: "e.g. What are your fees? How long does a property case take in Gurugram district court? Do you handle NRI matters?…" },
      { id: "testimonials", label: "Do you have client testimonials or reviews?", type: "checkbox", options: ["Written testimonials", "Google reviews to pull from", "Justdial / Sulekha reviews", "Video testimonials", "None yet"] },
      { id: "case_results", label: "Do you want to highlight notable case outcomes?", type: "radio", options: ["Yes – we have outcomes ready", "Yes – need to compile them", "No – client confidentiality concerns"] },
    ],
  },
  {
    id: "leads",
    icon: "📞",
    title: "Lead Generation & Conversion",
    color: "#1A5E8A",
    questions: [
      { id: "lead_channels", label: "How should leads come in?", type: "checkbox", options: ["Phone / mobile call", "WhatsApp (click-to-chat)", "Contact form", "Live chat", "Email", "Calendly / appointment booking", "All channels"] },
      { id: "whatsapp_number", label: "WhatsApp business number for the site?", type: "text", placeholder: "e.g. +91 98XXX XXXXX" },
      { id: "form_fields", label: "What fields should the contact / enquiry form include?", type: "checkbox", options: ["Full name", "Mobile number", "Email", "City", "Type of legal matter", "Brief description", "Preferred callback time", "How did you hear about us"] },
      { id: "crm", label: "Do you use any CRM or case management software?", type: "text", placeholder: "e.g. MyAdvo, Vakeel, custom spreadsheet, none…" },
      { id: "after_submit", label: "What happens after someone submits the form?", type: "textarea", placeholder: "e.g. Auto-reply via email/WhatsApp, staff calls back within 2 hours…" },
      { id: "chat", label: "Do you want a chat widget on the site?", type: "radio", options: ["Yes – live chat with staff", "Yes – AI / bot chat", "No chat needed"] },
    ],
  },
  {
    id: "seo",
    icon: "🔍",
    title: "SEO & Online Presence",
    color: "#3A7D44",
    questions: [
      { id: "keywords", label: "What keywords / searches do you want to rank for?", type: "textarea", placeholder: "e.g. 'property lawyer Gurugram', 'best divorce advocate Gurgaon', 'corporate law firm Cyber City'…" },
      { id: "google_business", label: "Do you have a Google Business Profile (Google Maps listing)?", type: "radio", options: ["Yes – fully set up", "Yes – but incomplete / unverified", "No"] },
      { id: "justdial", label: "Are you listed on Indian business directories?", type: "checkbox", options: ["Justdial", "Sulekha", "IndiaMart", "Lawrato", "Vakil Search", "MyAdvo", "LawRato", "None yet"] },
      { id: "social_media", label: "Which social media profiles do you have or want?", type: "checkbox", options: ["LinkedIn (firm page)", "LinkedIn (personal profiles)", "Instagram", "Facebook", "YouTube", "X (Twitter)", "None"] },
      { id: "existing_domain", label: "Do you have an existing domain?", type: "radio", options: ["Yes – keeping it", "Yes – want to change it", "No domain yet"] },
      { id: "analytics", label: "Is Google Analytics / Search Console set up?", type: "radio", options: ["Yes", "No – need it set up", "Not sure"] },
    ],
  },
  {
    id: "technical",
    icon: "⚙",
    title: "Technical & Integrations",
    color: "#4A4A6A",
    questions: [
      { id: "platform", label: "Platform preference for the website", type: "radio", options: ["WordPress", "Webflow", "Custom build", "No preference – recommend one"] },
      { id: "hosting", label: "Hosting situation", type: "radio", options: ["We have hosting", "Need you to handle it (India-based server preferred)", "Not sure"] },
      { id: "practice_mgmt", label: "Practice / case management software in use?", type: "text", placeholder: "e.g. Vakeel, CaseMine, custom Excel tracker, none…" },
      { id: "client_portal", label: "Do you need a client portal (documents, case updates)?", type: "radio", options: ["Yes – essential", "Nice to have", "No"] },
      { id: "online_payments", label: "Do clients pay fees online?", type: "radio", options: ["Yes – need payment gateway (Razorpay / PayU etc.)", "No – handled offline / NEFT", "Want to offer this"] },
      { id: "multilingual", label: "Hindi or other language version of the site needed?", type: "radio", options: ["Yes – full Hindi site", "Yes – bilingual (English + Hindi)", "English only"] },
      { id: "ecourt_links", label: "Should the site link to eCourts / case status tools?", type: "radio", options: ["Yes – useful for clients", "No", "Not sure"] },
    ],
  },
  {
    id: "compliance",
    icon: "🛡",
    title: "Legal & BCI Compliance",
    color: "#8A3030",
    questions: [
      { id: "bci_rules", label: "Are you aware of Bar Council of India rules on advocate advertising?", type: "radio", options: ["Yes – we know the restrictions", "Somewhat – need guidance", "No – please flag issues for us"] },
      { id: "bci_disclaimer", label: "BCI mandatory disclaimer on all pages?", type: "radio", options: ["Yes – include site-wide", "Yes – on specific pages", "We'll handle this ourselves"] },
      { id: "no_guarantee", label: "Standard disclaimer: \"Past results do not guarantee future outcomes\"", type: "radio", options: ["Yes – include on all pages", "Yes – on case results / testimonials pages only", "We'll handle this"] },
      { id: "privacy_policy", label: "Privacy Policy & Terms of Use (required under IT Act / DPDP Act 2023)", type: "radio", options: ["We have them – will provide", "Need them drafted", "Not aware – please advise"] },
      { id: "dpdp", label: "DPDP Act 2023 / cookie consent compliance", type: "radio", options: ["Yes – ensure full compliance", "Basic compliance is fine", "Not sure what's needed"] },
      { id: "nri_disclaimer", label: "Do you need any specific NRI / cross-border legal disclaimer?", type: "radio", options: ["Yes", "No", "Not sure"] },
    ],
  },
  {
    id: "budget",
    icon: "💼",
    title: "Budget & Timeline",
    color: "#2A4A6A",
    questions: [
      { id: "budget_range", label: "Approximate budget for design & development (INR)", type: "radio", options: ["Under ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000 – ₹2,50,000", "₹2,50,000+", "Flexible – let's discuss"] },
      { id: "launch_date", label: "Do you have a target launch date?", type: "text", placeholder: "e.g. Within 6 weeks, before Diwali, flexible…" },
      { id: "ongoing", label: "Do you need ongoing support after launch?", type: "checkbox", options: ["Monthly hosting & maintenance", "SEO management", "Content / blog updates", "Social media integration updates", "Just the build – we'll handle the rest"] },
      { id: "contact_person", label: "Who is the main point of contact for approvals?", type: "text", placeholder: "Name and designation…" },
      { id: "contact_phone", label: "Their mobile number", type: "text", placeholder: "+91 XXXXX XXXXX" },
      { id: "contact_email", label: "Their email address", type: "text", placeholder: "name@firmname.in" },
      { id: "anything_else", label: "Anything else we should know?", type: "textarea", placeholder: "Previous bad experiences, specific requirements, absolute must-haves or dealbreakers, security concerns, upcoming events / seminars to promote…" },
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
        <div style={{ textAlign: "center", maxWidth: 560 }}>
          <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>⚖</div>
          <h1 style={{ color: "#C9A84C", fontSize: "2rem", marginBottom: "1rem", letterSpacing: "0.05em" }}>
            Thank You
          </h1>
          <p style={{ color: "#888", fontSize: "1.1rem", lineHeight: 1.7, marginBottom: "2rem" }}>
            Your questionnaire has been submitted. We'll review your responses and be in touch within 1–2 working days to schedule your kickoff call.
          </p>
          <div style={{
            background: "#1A1A1E", border: "1px solid #2A2A2E",
            borderRadius: 8, padding: "1.5rem", textAlign: "left"
          }}>
            <p style={{ color: "#C9A84C", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Summary
            </p>
            <p style={{ color: "#666", fontSize: "0.9rem" }}>
              {answeredCount} of {totalQuestions} questions answered across {sections.length} sections
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh", background: "#0D0D0F",
      fontFamily: "'Georgia', serif", color: "#E8E4DC"
    }}>
      {/* Header */}
      <div style={{
        borderBottom: "1px solid #1E1E22",
        padding: "1.5rem 2rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, background: "#0D0D0F", zIndex: 50
      }}>
        <div>
          <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "0.25rem" }}>
            Website Project Intake · Gurugram, Haryana
          </div>
          <div style={{ fontSize: "1rem", color: "#E8E4DC", letterSpacing: "0.03em" }}>
            Law Firm Questionnaire
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "0.7rem", color: "#555", marginBottom: "0.4rem" }}>
            {answeredCount} / {totalQuestions} answered
          </div>
          <div style={{ width: 140, height: 3, background: "#1E1E22", borderRadius: 2 }}>
            <div style={{
              width: `${progress}%`, height: "100%",
              background: `linear-gradient(90deg, #C9A84C, #E8C96A)`,
              borderRadius: 2, transition: "width 0.4s ease"
            }} />
          </div>
        </div>
      </div>

      <div style={{ display: "flex", maxWidth: 1100, margin: "0 auto", padding: "2rem 1.5rem", gap: "2rem" }}>
        {/* Sidebar nav */}
        <div style={{ width: 200, flexShrink: 0 }}>
          <div style={{ position: "sticky", top: 90 }}>
            {sections.map((s, i) => {
              const sAnswered = s.questions.filter(q => {
                const v = answers[q.id];
                return v && (typeof v === "string" ? v.trim() !== "" : v.length > 0);
              }).length;
              const isActive = i === currentSection;
              const isDone = sAnswered === s.questions.length;
              return (
                <button
                  key={s.id}
                  onClick={() => { setAnimating(true); setTimeout(() => { setCurrentSection(i); setAnimating(false); }, 150); }}
                  style={{
                    display: "flex", alignItems: "center", gap: "0.6rem",
                    width: "100%", padding: "0.6rem 0.75rem",
                    background: isActive ? "#1A1A1E" : "transparent",
                    border: isActive ? `1px solid ${s.color}33` : "1px solid transparent",
                    borderRadius: 6, cursor: "pointer", marginBottom: "0.25rem",
                    transition: "all 0.2s"
                  }}
                >
                  <span style={{ fontSize: "0.85rem" }}>{s.icon}</span>
                  <span style={{
                    fontSize: "0.72rem", color: isActive ? "#E8E4DC" : "#555",
                    letterSpacing: "0.03em", flex: 1, textAlign: "left",
                    fontFamily: "'Georgia', serif"
                  }}>
                    {s.title}
                  </span>
                  {isDone && (
                    <span style={{ color: "#3A7D44", fontSize: "0.7rem" }}>✓</span>
                  )}
                  {!isDone && sAnswered > 0 && (
                    <span style={{ color: s.color, fontSize: "0.6rem", fontFamily: "monospace" }}>
                      {sAnswered}/{s.questions.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main content */}
        <div style={{
          flex: 1, opacity: animating ? 0 : 1,
          transform: animating ? "translateY(8px)" : "translateY(0)",
          transition: "all 0.2s ease"
        }}>
          {/* Section header */}
          <div style={{ marginBottom: "2rem" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "0.75rem",
              borderBottom: `2px solid ${section.color}`,
              paddingBottom: "0.75rem", marginBottom: "0.5rem"
            }}>
              <span style={{ fontSize: "1.4rem" }}>{section.icon}</span>
              <h2 style={{
                fontSize: "1.3rem", color: "#E8E4DC",
                letterSpacing: "0.05em", fontWeight: 400, margin: 0
              }}>
                {section.title}
              </h2>
            </div>
            <p style={{ color: "#555", fontSize: "0.8rem", letterSpacing: "0.05em" }}>
              Section {currentSection + 1} of {sections.length}
            </p>
          </div>

          {/* Questions */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
            {section.questions.map((q, qi) => (
              <div key={q.id} style={{
                background: "#111114",
                border: "1px solid #1E1E22",
                borderRadius: 8, padding: "1.25rem 1.5rem"
              }}>
                <label style={{
                  display: "block", marginBottom: "0.75rem",
                  fontSize: "0.85rem", color: "#C8C4BC",
                  letterSpacing: "0.02em", lineHeight: 1.5
                }}>
                  <span style={{ color: section.color, marginRight: "0.5rem", fontSize: "0.7rem" }}>
                    {String(qi + 1).padStart(2, "0")}
                  </span>
                  {q.label}
                </label>

                {(q.type === "text") && (
                  <input
                    type="text"
                    value={answers[q.id] || ""}
                    placeholder={q.placeholder}
                    onChange={e => handleAnswer(q.id, e.target.value)}
                    style={{
                      width: "100%", background: "#0D0D0F",
                      border: `1px solid ${answers[q.id] ? section.color + "55" : "#2A2A2E"}`,
                      borderRadius: 5, padding: "0.65rem 0.9rem",
                      color: "#E8E4DC", fontSize: "0.85rem",
                      fontFamily: "'Georgia', serif", outline: "none",
                      transition: "border-color 0.2s", boxSizing: "border-box"
                    }}
                  />
                )}

                {q.type === "textarea" && (
                  <textarea
                    value={answers[q.id] || ""}
                    placeholder={q.placeholder}
                    onChange={e => handleAnswer(q.id, e.target.value)}
                    rows={3}
                    style={{
                      width: "100%", background: "#0D0D0F",
                      border: `1px solid ${answers[q.id] ? section.color + "55" : "#2A2A2E"}`,
                      borderRadius: 5, padding: "0.65rem 0.9rem",
                      color: "#E8E4DC", fontSize: "0.85rem",
                      fontFamily: "'Georgia', serif", outline: "none",
                      resize: "vertical", transition: "border-color 0.2s",
                      boxSizing: "border-box"
                    }}
                  />
                )}

                {q.type === "radio" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {q.options.map(opt => (
                      <label key={opt} style={{
                        display: "flex", alignItems: "center", gap: "0.75rem",
                        cursor: "pointer", padding: "0.5rem 0.75rem",
                        borderRadius: 5, border: `1px solid ${answers[q.id] === opt ? section.color + "55" : "#1E1E22"}`,
                        background: answers[q.id] === opt ? section.color + "0D" : "transparent",
                        transition: "all 0.15s"
                      }}>
                        <div style={{
                          width: 14, height: 14, borderRadius: "50%",
                          border: `2px solid ${answers[q.id] === opt ? section.color : "#333"}`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          flexShrink: 0, transition: "border-color 0.15s"
                        }}>
                          {answers[q.id] === opt && (
                            <div style={{ width: 6, height: 6, borderRadius: "50%", background: section.color }} />
                          )}
                        </div>
                        <input
                          type="radio"
                          name={q.id}
                          value={opt}
                          checked={answers[q.id] === opt}
                          onChange={() => handleAnswer(q.id, opt)}
                          style={{ display: "none" }}
                        />
                        <span style={{ fontSize: "0.83rem", color: answers[q.id] === opt ? "#E8E4DC" : "#888" }}>
                          {opt}
                        </span>
                      </label>
                    ))}
                  </div>
                )}

                {q.type === "checkbox" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {q.options.map(opt => {
                      const checked = (answers[q.id] || []).includes(opt);
                      return (
                        <label key={opt} style={{
                          display: "flex", alignItems: "center", gap: "0.75rem",
                          cursor: "pointer", padding: "0.5rem 0.75rem",
                          borderRadius: 5, border: `1px solid ${checked ? section.color + "55" : "#1E1E22"}`,
                          background: checked ? section.color + "0D" : "transparent",
                          transition: "all 0.15s"
                        }}>
                          <div style={{
                            width: 14, height: 14, borderRadius: 3,
                            border: `2px solid ${checked ? section.color : "#333"}`,
                            background: checked ? section.color : "transparent",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            flexShrink: 0, transition: "all 0.15s"
                          }}>
                            {checked && <span style={{ color: "#000", fontSize: "0.55rem", fontWeight: 700 }}>✓</span>}
                          </div>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleCheckbox(q.id, opt)}
                            style={{ display: "none" }}
                          />
                          <span style={{ fontSize: "0.83rem", color: checked ? "#E8E4DC" : "#888" }}>
                            {opt}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "center", marginTop: "2.5rem", paddingTop: "1.5rem",
            borderTop: "1px solid #1E1E22"
          }}>
            <button
              onClick={() => navigate(-1)}
              disabled={currentSection === 0}
              style={{
                background: "transparent",
                border: "1px solid #2A2A2E",
                borderRadius: 5, padding: "0.6rem 1.25rem",
                color: currentSection === 0 ? "#333" : "#888",
                cursor: currentSection === 0 ? "not-allowed" : "pointer",
                fontSize: "0.8rem", letterSpacing: "0.08em",
                fontFamily: "'Georgia', serif", transition: "all 0.15s"
              }}
            >
              ← Previous
            </button>

            <span style={{ color: "#444", fontSize: "0.75rem", letterSpacing: "0.05em" }}>
              {currentSection + 1} / {sections.length}
            </span>

            {currentSection < sections.length - 1 ? (
              <button
                onClick={() => navigate(1)}
                style={{
                  background: section.color,
                  border: "none", borderRadius: 5,
                  padding: "0.6rem 1.5rem",
                  color: "#0D0D0F", cursor: "pointer",
                  fontSize: "0.8rem", letterSpacing: "0.08em",
                  fontFamily: "'Georgia', serif", fontWeight: 600,
                  transition: "opacity 0.15s"
                }}
              >
                Next →
              </button>
            ) : (
              <button
                onClick={() => setSubmitted(true)}
                style={{
                  background: `linear-gradient(135deg, #C9A84C, #E8C96A)`,
                  border: "none", borderRadius: 5,
                  padding: "0.65rem 1.75rem",
                  color: "#0D0D0F", cursor: "pointer",
                  fontSize: "0.8rem", letterSpacing: "0.1em",
                  fontFamily: "'Georgia', serif", fontWeight: 700,
                  textTransform: "uppercase"
                }}
              >
                Submit Questionnaire
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
