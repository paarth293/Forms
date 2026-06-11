'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Briefcase, Award, CheckCircle, FileText, 
  Plus, Trash2, ArrowRight, ArrowLeft, Send,
  Globe, AlertCircle, Building, BookOpen, Loader2
} from 'lucide-react';

const STYLES = {
  activeStep: "border-blue-600 bg-blue-50 text-blue-700",
  inactiveStep: "border-gray-200 bg-white text-gray-500 hover:border-gray-300",
  completedStep: "border-green-600 bg-green-50 text-green-700",
  input: "w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-sm text-gray-800 placeholder-gray-400 bg-white",
  disabledInput: "w-full px-4 py-2.5 rounded-lg border border-gray-100 bg-gray-50 text-gray-500 text-sm cursor-not-allowed",
  label: "block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5",
  card: "bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative",
  btnPrimary: "flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-white font-bold text-sm bg-blue-600 hover:bg-blue-700 hover:shadow-md transition-all",
  btnSecondary: "flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-gray-700 font-bold text-sm bg-white border border-gray-200 hover:bg-gray-50 transition-all",
  btnDanger: "flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-red-600 font-semibold text-xs bg-red-50 hover:bg-red-100 transition-all",
};

export default function PlacementForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const [errors, setErrors] = useState({});

  // ── Pre-filled ERP Data ──────────────────────────────
  const [studentInfo, setStudentInfo] = useState({
    full_name: "Priyanshu Raj",
    roll_number: "2200290120150",
    enrollment_number: "EN2200290120150",
    college_email: "priyanshu.raj.cse26@kiet.edu",
    personal_email: "priyanshuraj@gmail.com",
    gender: "MALE",
    branch: "Computer Science & Engineering",
    section: "B",
    current_year: "2nd Year",
    current_semester: 4,
    dob: "2004-08-12",
    current_cgpa: 8.45
  });

  useEffect(() => {
    // Try to fetch real student profile from database if server is up
    fetch(`http://localhost:5000/api/student/2200290120150`)
      .then(res => res.json())
      .then(res => {
        if (res.success && res.data) {
          setStudentInfo(prev => ({ ...prev, ...res.data }));
        }
      })
      .catch(err => console.log("Server not running yet, using local pre-filled mock profile data."))
      .finally(() => setLoading(false));
  }, []);

  // ── Form Content State ──────────────────────────────
  const [codingProfiles, setCodingProfiles] = useState({
    github_username: "", github_url: "",
    linkedin_url: "",
    leetcode_username: "", leetcode_url: "",
    codeforces_username: "", codeforces_url: "",
    gfg_username: "", gfg_url: "",
    codechef_username: "", codechef_url: "",
    hackerrank_username: "", hackerrank_url: ""
  });

  const [resumePdf, setResumePdf] = useState(null);

  const [internships, setInternships] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [researchPapers, setResearchPapers] = useState([]);

  const [placementPreferences, setPlacementPreferences] = useState({
    interested_placement: true,
    interested_higher_ed: false,
    higher_studies_plan: "",
    interested_startup: false,
    preferred_roles: [],
    preferred_work_mode: [],
    preferred_locations: [],
    expected_ctc: "",
    open_to_internship_conv: true,
    bond_acceptance: "NO",
    open_to_night_shifts: false,
    already_placed: false,
    placed_company_name: "",
    placed_role: "",
    placed_package: "",
    placed_offer: null
  });

  const [declaration, setDeclaration] = useState({
    info_correct: false,
    consent_placement: false,
    consent_companies: false,
    understand_debarment: false,
    digital_signature: ""
  });

  // ── Dynamic Array Handlers ──────────────────────────────
  const addInternship = () => {
    setInternships([...internships, {
      company_name: "", role: "", type: "TECHNICAL",
      start_date: "", end_date: "", is_ongoing: false,
      stipend: "", work_mode: "ONSITE", location: "",
      description: "", offer_letter: null, certificate: null, recommendation: null
    }]);
  };
  const removeInternship = (index) => {
    setInternships(internships.filter((_, i) => i !== index));
  };
  const handleInternshipChange = (index, field, value) => {
    const updated = [...internships];
    updated[index][field] = value;
    setInternships(updated);
  };

  const addCertification = () => {
    setCertifications([...certifications, {
      name: "", organization: "", platform: "",
      issue_date: "", has_expiry: false, expiry_date: "",
      credential_id: "", credential_url: "", file: null
    }]);
  };
  const removeCertification = (index) => {
    setCertifications(certifications.filter((_, i) => i !== index));
  };
  const handleCertificationChange = (index, field, value) => {
    const updated = [...certifications];
    updated[index][field] = value;
    setCertifications(updated);
  };

  const addAchievement = () => {
    setAchievements([...achievements, {
      title: "", type: "HACKATHON", level: "COLLEGE",
      organizer: "", date: "", position: "",
      participation_type: "INDIVIDUAL", team_size: "1",
      description: "", file: null
    }]);
  };
  const removeAchievement = (index) => {
    setAchievements(achievements.filter((_, i) => i !== index));
  };
  const handleAchievementChange = (index, field, value) => {
    const updated = [...achievements];
    updated[index][field] = value;
    setAchievements(updated);
  };

  const addResearchPaper = () => {
    setResearchPapers([...researchPapers, {
      title: "", authors: "", type: "JOURNAL",
      journal_name: "", date: "", doi: "",
      url: "", abstract: "", file: null
    }]);
  };
  const removeResearchPaper = (index) => {
    setResearchPapers(researchPapers.filter((_, i) => i !== index));
  };
  const handleResearchPaperChange = (index, field, value) => {
    const updated = [...researchPapers];
    updated[index][field] = value;
    setResearchPapers(updated);
  };

  // ── Step Navigation Validation ──────────────────────────────
  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!codingProfiles.github_username) newErrors.github_username = "GitHub username is required";
      if (!codingProfiles.github_url) newErrors.github_url = "GitHub URL is required";
      if (!codingProfiles.linkedin_url) newErrors.linkedin_url = "LinkedIn profile URL is required";
      if (!resumePdf) newErrors.resume_pdf = "Please upload your current resume PDF";
    }
    if (step === 2) {
      internships.forEach((intern, i) => {
        if (!intern.company_name) newErrors[`intern_${i}_company`] = "Company name is required";
        if (!intern.role) newErrors[`intern_${i}_role`] = "Internship role is required";
        if (!intern.start_date) newErrors[`intern_${i}_start`] = "Start date is required";
        if (!intern.is_ongoing && !intern.end_date) newErrors[`intern_${i}_end`] = "End date is required";
        if (!intern.offer_letter) newErrors[`intern_${i}_letter`] = "Offer letter upload is required";
      });
    }
    if (step === 3) {
      certifications.forEach((cert, i) => {
        if (!cert.name) newErrors[`cert_${i}_name`] = "Certification name is required";
        if (!cert.organization) newErrors[`cert_${i}_org`] = "Issuing organization is required";
        if (!cert.issue_date) newErrors[`cert_${i}_issue`] = "Issue date is required";
        if (cert.has_expiry && !cert.expiry_date) newErrors[`cert_${i}_expiry`] = "Expiry date is required";
        if (!cert.file) newErrors[`cert_${i}_file`] = "Certificate PDF upload is required";
      });
      achievements.forEach((ach, i) => {
        if (!ach.title) newErrors[`ach_${i}_title`] = "Achievement title is required";
        if (!ach.organizer) newErrors[`ach_${i}_org`] = "Organizer is required";
        if (!ach.date) newErrors[`ach_${i}_date`] = "Achievement date is required";
      });
    }
    if (step === 5) {
      if (placementPreferences.already_placed) {
        if (!placementPreferences.placed_company_name) newErrors.placed_company = "Company name is required";
        if (!placementPreferences.placed_role) newErrors.placed_role = "Placed role is required";
        if (!placementPreferences.placed_package) newErrors.placed_pkg = "Package details are required";
        if (!placementPreferences.placed_offer) newErrors.placed_offer = "Placed offer letter file is required";
      }
    }
    if (step === 6) {
      if (!declaration.info_correct) newErrors.info_correct = "You must confirm that all details are correct";
      if (!declaration.consent_placement) newErrors.consent_placement = "Consent to share details with the placement cell is required";
      if (!declaration.consent_companies) newErrors.consent_companies = "Consent to share profiles with hiring companies is required";
      if (!declaration.understand_debarment) newErrors.understand_debarment = "Confirmation of debarment policy terms is required";
      if (!declaration.digital_signature) newErrors.digital_signature = "Digital signature is required";
      else if (declaration.digital_signature.toLowerCase().trim() !== studentInfo.full_name.toLowerCase().trim()) {
        newErrors.digital_signature = `Signature must match your full name: "${studentInfo.full_name}"`;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setActiveStep(prev => prev - 1);
  };

  // ── Form Submission ──────────────────────────────
  const handleSubmit = async () => {
    if (!validateStep(6)) return;
    setSubmitting(true);

    try {
      const formData = new FormData();

      // Basic ERP Student Data
      formData.append("roll_number", studentInfo.roll_number);
      formData.append("full_name", studentInfo.full_name);
      formData.append("enrollment_number", studentInfo.enrollment_number);
      formData.append("college_email", studentInfo.college_email);
      formData.append("personal_email", studentInfo.personal_email);
      formData.append("gender", studentInfo.gender);
      formData.append("dob", studentInfo.dob);

      // Coding Profiles
      formData.append("coding_profiles", JSON.stringify(codingProfiles));

      // Resume File
      if (resumePdf) {
        formData.append("resume_pdf", resumePdf);
      }

      // Internships (Remove file fields before stringifying JSON metadata)
      const internshipMeta = internships.map((intern, idx) => {
        const { offer_letter, certificate, recommendation, ...rest } = intern;
        if (offer_letter) formData.append(`internships[${idx}].offer_letter`, offer_letter);
        if (certificate) formData.append(`internships[${idx}].certificate`, certificate);
        if (recommendation) formData.append(`internships[${idx}].recommendation`, recommendation);
        return rest;
      });
      formData.append("internships", JSON.stringify(internshipMeta));

      // Certifications
      const certMeta = certifications.map((cert, idx) => {
        const { file, ...rest } = cert;
        if (file) formData.append(`certifications[${idx}].file`, file);
        return rest;
      });
      formData.append("certifications", JSON.stringify(certMeta));

      // Achievements
      const achMeta = achievements.map((ach, idx) => {
        const { file, ...rest } = ach;
        if (file) formData.append(`achievements[${idx}].file`, file);
        return rest;
      });
      formData.append("achievements", JSON.stringify(achMeta));

      // Research Papers
      const paperMeta = researchPapers.map((paper, idx) => {
        const { file, ...rest } = paper;
        if (file) formData.append(`research_papers[${idx}].file`, file);
        return rest;
      });
      formData.append("research_papers", JSON.stringify(paperMeta));

      // Placement Preferences
      const { placed_offer, ...prefRest } = placementPreferences;
      if (placed_offer) formData.append("placement_preferences.placed_offer", placed_offer);
      formData.append("placement_preferences", JSON.stringify(prefRest));

      // Declaration
      formData.append("declaration", JSON.stringify(declaration));

      const response = await fetch("http://localhost:5000/api/submit", {
        method: "POST",
        body: formData,
      });

      const resData = await response.json();
      if (resData.success) {
        router.push("/success");
      } else {
        alert(resData.message || "Failed to submit form details.");
      }
    } catch (err) {
      console.error(err);
      alert("Error submitting data. Please ensure the backend server is running on http://localhost:5000.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={32} className="animate-spin text-blue-600" />
          <p className="text-sm font-semibold text-gray-500">Loading student profile metadata...</p>
        </div>
      </div>
    );
  }

  const stepsList = [
    { num: 1, label: "Coding & Resume" },
    { num: 2, label: "Internships" },
    { num: 3, label: "Certifications & Achievements" },
    { num: 4, label: "Research Papers" },
    { num: 5, label: "Placement Prefs" },
    { num: 6, label: "Declaration" }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
      {/* ── HEADER (KIET University Branding) ────────────────────────────── */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <img 
              src="/kiet_logo.png" 
              alt="KIET University Logo" 
              className="h-16 w-auto object-contain"
            />
            <div className="h-12 w-px bg-gray-200 hidden sm:block" />
            <div>
              <h1 className="text-xl font-extrabold text-[#0F172A] tracking-tight">KIET Deemed to be University</h1>
              <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mt-0.5">Department of Computer Science & Engineering</p>
            </div>
          </div>
          
          {/* Pre-filled Student Badge */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center gap-3 self-start md:self-auto">
            <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
              PR
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800 leading-tight">{studentInfo.full_name}</p>
              <p className="text-xs text-slate-500 mt-0.5">Roll No: {studentInfo.roll_number} · CSE (Section {studentInfo.section})</p>
            </div>
          </div>
        </div>
      </header>

      {/* ── MAIN LAYOUT ────────────────────────────── */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Left Navigation Steps (Desktop Only) */}
        <aside className="lg:w-1/4 flex-shrink-0">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm sticky top-28 space-y-4">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">Form Progress</h2>
            <nav className="flex flex-col gap-2">
              {stepsList.map(step => {
                const isActive = activeStep === step.num;
                const isCompleted = activeStep > step.num;
                return (
                  <button
                    key={step.num}
                    onClick={() => validateStep(activeStep) && setActiveStep(step.num)}
                    disabled={step.num > activeStep}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg border text-left text-xs font-bold transition-all ${
                      isActive ? STYLES.activeStep : isCompleted ? STYLES.completedStep : STYLES.inactiveStep
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-[10px] ${
                      isCompleted ? "bg-green-600 text-white border-green-600" : "border-current"
                    }`}>
                      {isCompleted ? "✓" : step.num}
                    </span>
                    <span className="truncate">{step.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Form Form area (75%) */}
        <div className="flex-1 flex flex-col">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8 flex-1">
            
            {/* Step Heading */}
            <div className="border-b border-gray-100 pb-4 mb-6">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Step {activeStep} of 6</span>
              <h2 className="text-2xl font-black text-slate-900 mt-1">
                {stepsList.find(s => s.num === activeStep)?.label}
              </h2>
            </div>

            {/* Error Message Box */}
            {Object.keys(errors).length > 0 && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg flex gap-3 items-start mb-6 text-sm">
                <AlertCircle className="flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="font-bold">Please correct the following errors before proceeding:</p>
                  <ul className="list-disc list-inside mt-1 space-y-0.5 text-xs text-red-600">
                    {Object.values(errors).map((err, idx) => <li key={idx}>{err}</li>)}
                  </ul>
                </div>
              </div>
            )}

            {/* ── STEP PANELS ────────────────────────────── */}
            
            {/* STEP 1: Coding Profiles & Resume */}
            {activeStep === 1 && (
              <div className="space-y-6">
                <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-xl flex gap-3 text-xs text-blue-800 leading-relaxed">
                  <Globe className="text-blue-600 mt-0.5" size={18} />
                  <p>
                    <strong>Placement requirement:</strong> Provide active links to your coding platform profiles so they can be integrated with your placement readiness score and ranking boards. LinkedIn and GitHub profiles are mandatory.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={STYLES.label}>GitHub Username <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      placeholder="e.g. priyanshuraj" 
                      className={STYLES.input} 
                      value={codingProfiles.github_username}
                      onChange={e => setCodingProfiles({...codingProfiles, github_username: e.target.value, github_url: `https://github.com/${e.target.value}`})}
                    />
                  </div>
                  <div>
                    <label className={STYLES.label}>GitHub Profile URL <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      placeholder="https://github.com/username" 
                      className={STYLES.input} 
                      value={codingProfiles.github_url}
                      onChange={e => setCodingProfiles({...codingProfiles, github_url: e.target.value})}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className={STYLES.label}>LinkedIn Profile URL <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      placeholder="https://linkedin.com/in/username" 
                      className={STYLES.input} 
                      value={codingProfiles.linkedin_url}
                      onChange={e => setCodingProfiles({...codingProfiles, linkedin_url: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className={STYLES.label}>LeetCode Username</label>
                    <input 
                      type="text" 
                      placeholder="LeetCode username" 
                      className={STYLES.input} 
                      value={codingProfiles.leetcode_username}
                      onChange={e => setCodingProfiles({...codingProfiles, leetcode_username: e.target.value, leetcode_url: `https://leetcode.com/${e.target.value}`})}
                    />
                  </div>
                  <div>
                    <label className={STYLES.label}>LeetCode URL</label>
                    <input 
                      type="text" 
                      placeholder="https://leetcode.com/username" 
                      className={STYLES.input} 
                      value={codingProfiles.leetcode_url}
                      onChange={e => setCodingProfiles({...codingProfiles, leetcode_url: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className={STYLES.label}>Codeforces Username</label>
                    <input 
                      type="text" 
                      placeholder="Codeforces handle" 
                      className={STYLES.input} 
                      value={codingProfiles.codeforces_username}
                      onChange={e => setCodingProfiles({...codingProfiles, codeforces_username: e.target.value, codeforces_url: `https://codeforces.com/profile/${e.target.value}`})}
                    />
                  </div>
                  <div>
                    <label className={STYLES.label}>Codeforces URL</label>
                    <input 
                      type="text" 
                      placeholder="https://codeforces.com/profile/username" 
                      className={STYLES.input} 
                      value={codingProfiles.codeforces_url}
                      onChange={e => setCodingProfiles({...codingProfiles, codeforces_url: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className={STYLES.label}>GeeksforGeeks Username</label>
                    <input 
                      type="text" 
                      placeholder="GFG alias" 
                      className={STYLES.input} 
                      value={codingProfiles.gfg_username}
                      onChange={e => setCodingProfiles({...codingProfiles, gfg_username: e.target.value, gfg_url: `https://www.geeksforgeeks.org/user/${e.target.value}`})}
                    />
                  </div>
                  <div>
                    <label className={STYLES.label}>GeeksforGeeks URL</label>
                    <input 
                      type="text" 
                      placeholder="https://auth.geeksforgeeks.org/user/username" 
                      className={STYLES.input} 
                      value={codingProfiles.gfg_url}
                      onChange={e => setCodingProfiles({...codingProfiles, gfg_url: e.target.value})}
                    />
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <label className={STYLES.label}>Upload Latest Resume (PDF Format, Max 5MB) <span className="text-red-500">*</span></label>
                  <div className="mt-2 border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:bg-gray-50 transition cursor-pointer relative">
                    <input 
                      type="file" 
                      accept=".pdf" 
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={e => setResumePdf(e.target.files[0])}
                    />
                    <FileText className="mx-auto text-gray-400 mb-2" size={24} />
                    {resumePdf ? (
                      <p className="text-sm font-bold text-green-600">Selected Resume: {resumePdf.name}</p>
                    ) : (
                      <>
                        <p className="text-xs font-bold text-slate-800">Drag & drop your resume PDF, or click to browse</p>
                        <p className="text-[10px] text-gray-400 mt-1">Accepts PDF files only up to 5MB</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Internships */}
            {activeStep === 2 && (
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-4">
                  <p className="text-xs text-gray-500">Provide details for all past and current professional internship assignments.</p>
                  <button onClick={addInternship} className={STYLES.btnSecondary}>
                    <Plus size={16} /> Add Internship
                  </button>
                </div>

                {internships.length === 0 ? (
                  <div className="text-center py-10 border border-gray-200 rounded-xl bg-gray-50/50">
                    <Briefcase className="mx-auto text-gray-300 mb-2" size={32} />
                    <p className="text-sm font-bold text-slate-600">No Internships Added Yet</p>
                    <p className="text-xs text-gray-400 mt-0.5">Click "+ Add Internship" above to include your experience details.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {internships.map((intern, idx) => (
                      <div key={idx} className={STYLES.card}>
                        <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
                          <span className="text-xs font-extrabold text-blue-600 uppercase">Internship #{idx + 1}</span>
                          <button onClick={() => removeInternship(idx)} className={STYLES.btnDanger}>
                            <Trash2 size={13} /> Remove
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className={STYLES.label}>Company Name <span className="text-red-500">*</span></label>
                            <input 
                              type="text" 
                              placeholder="e.g. Google India" 
                              className={STYLES.input}
                              value={intern.company_name}
                              onChange={e => handleInternshipChange(idx, 'company_name', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className={STYLES.label}>Role / Title <span className="text-red-500">*</span></label>
                            <input 
                              type="text" 
                              placeholder="e.g. Software Engineer Intern" 
                              className={STYLES.input}
                              value={intern.role}
                              onChange={e => handleInternshipChange(idx, 'role', e.target.value)}
                            />
                          </div>

                          <div>
                            <label className={STYLES.label}>Internship Type</label>
                            <select 
                              className={STYLES.input}
                              value={intern.type}
                              onChange={e => handleInternshipChange(idx, 'type', e.target.value)}
                            >
                              <option value="TECHNICAL">Technical</option>
                              <option value="NON_TECHNICAL">Non-Technical</option>
                              <option value="RESEARCH">Research</option>
                            </select>
                          </div>

                          <div>
                            <label className={STYLES.label}>Stipend per Month (INR) (Check 0 if Unpaid)</label>
                            <input 
                              type="number" 
                              placeholder="Stipend amount in INR" 
                              className={STYLES.input}
                              value={intern.stipend}
                              onChange={e => handleInternshipChange(idx, 'stipend', e.target.value)}
                            />
                          </div>

                          <div>
                            <label className={STYLES.label}>Start Date <span className="text-red-500">*</span></label>
                            <input 
                              type="date" 
                              className={STYLES.input}
                              value={intern.start_date}
                              onChange={e => handleInternshipChange(idx, 'start_date', e.target.value)}
                            />
                          </div>

                          <div>
                            <label className={STYLES.label}>End Date <span className="text-red-500">*</span></label>
                            <input 
                              type="date" 
                              disabled={intern.is_ongoing}
                              className={intern.is_ongoing ? STYLES.disabledInput : STYLES.input}
                              value={intern.is_ongoing ? "" : intern.end_date}
                              onChange={e => handleInternshipChange(idx, 'end_date', e.target.value)}
                            />
                            <label className="flex items-center gap-2 mt-2 text-xs font-semibold text-gray-500 cursor-pointer">
                              <input 
                                type="checkbox" 
                                checked={intern.is_ongoing}
                                onChange={e => handleInternshipChange(idx, 'is_ongoing', e.target.checked)}
                              />
                              This role is currently ongoing
                            </label>
                          </div>

                          <div>
                            <label className={STYLES.label}>Work Mode</label>
                            <select 
                              className={STYLES.input}
                              value={intern.work_mode}
                              onChange={e => handleInternshipChange(idx, 'work_mode', e.target.value)}
                            >
                              <option value="ONSITE">Onsite</option>
                              <option value="HYBRID">Hybrid</option>
                              <option value="REMOTE">Remote</option>
                            </select>
                          </div>

                          <div>
                            <label className={STYLES.label}>Location</label>
                            <input 
                              type="text" 
                              placeholder="City name" 
                              disabled={intern.work_mode === 'REMOTE'}
                              className={intern.work_mode === 'REMOTE' ? STYLES.disabledInput : STYLES.input}
                              value={intern.work_mode === 'REMOTE' ? "" : intern.location}
                              onChange={e => handleInternshipChange(idx, 'location', e.target.value)}
                            />
                          </div>

                          <div className="md:col-span-2">
                            <label className={STYLES.label}>Description of Work</label>
                            <textarea 
                              rows="3" 
                              placeholder="Describe your responsibilities, key features developed, or tools used..." 
                              className={STYLES.input}
                              value={intern.description}
                              onChange={e => handleInternshipChange(idx, 'description', e.target.value)}
                            />
                          </div>

                          {/* Upload Fields */}
                          <div>
                            <label className={STYLES.label}>Upload Offer Letter (PDF) <span className="text-red-500">*</span></label>
                            <input 
                              type="file" 
                              accept=".pdf" 
                              className={STYLES.input}
                              onChange={e => handleInternshipChange(idx, 'offer_letter', e.target.files[0])}
                            />
                            {intern.offer_letter && <p className="text-[10px] text-green-600 font-bold mt-1">Uploaded: {intern.offer_letter.name}</p>}
                          </div>

                          <div>
                            <label className={STYLES.label}>Completion Certificate (PDF)</label>
                            <input 
                              type="file" 
                              accept=".pdf" 
                              className={STYLES.input}
                              onChange={e => handleInternshipChange(idx, 'certificate', e.target.files[0])}
                            />
                            {intern.certificate && <p className="text-[10px] text-green-600 font-bold mt-1">Uploaded: {intern.certificate.name}</p>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* STEP 3: Certifications & Achievements */}
            {activeStep === 3 && (
              <div className="space-y-8">
                {/* Certifications Block */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-base font-bold text-slate-800 flex items-center gap-1.5"><CheckCircle className="text-blue-600" size={18} /> Professional Certifications</h3>
                    <button onClick={addCertification} className={STYLES.btnSecondary}>
                      <Plus size={16} /> Add Certification
                    </button>
                  </div>

                  {certifications.length === 0 ? (
                    <div className="text-center py-6 border border-gray-200 rounded-xl bg-gray-50/50 mb-6">
                      <p className="text-xs text-gray-500">No certifications listed yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-4 mb-6">
                      {certifications.map((cert, idx) => (
                        <div key={idx} className={STYLES.card}>
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-xs font-bold text-blue-600">Certification #{idx + 1}</span>
                            <button onClick={() => removeCertification(idx)} className={STYLES.btnDanger}><Trash2 size={12} /> Remove</button>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className={STYLES.label}>Certification Title <span className="text-red-500">*</span></label>
                              <input 
                                type="text" 
                                placeholder="AWS Certified Solutions Architect" 
                                className={STYLES.input}
                                value={cert.name}
                                onChange={e => handleCertificationChange(idx, 'name', e.target.value)}
                              />
                            </div>
                            <div>
                              <label className={STYLES.label}>Issuing Organization <span className="text-red-500">*</span></label>
                              <input 
                                type="text" 
                                placeholder="AWS / Microsoft / Google" 
                                className={STYLES.input}
                                value={cert.organization}
                                onChange={e => handleCertificationChange(idx, 'organization', e.target.value)}
                              />
                            </div>
                            <div>
                              <label className={STYLES.label}>Platform (Optional)</label>
                              <input 
                                type="text" 
                                placeholder="e.g. Coursera / NPTEL" 
                                className={STYLES.input}
                                value={cert.platform}
                                onChange={e => handleCertificationChange(idx, 'platform', e.target.value)}
                              />
                            </div>
                            <div>
                              <label className={STYLES.label}>Issue Date <span className="text-red-500">*</span></label>
                              <input 
                                type="date" 
                                className={STYLES.input}
                                value={cert.issue_date}
                                onChange={e => handleCertificationChange(idx, 'issue_date', e.target.value)}
                              />
                            </div>
                            <div>
                              <label className={STYLES.label}>Expiry Date</label>
                              <input 
                                type="date" 
                                disabled={!cert.has_expiry}
                                className={!cert.has_expiry ? STYLES.disabledInput : STYLES.input}
                                value={cert.has_expiry ? cert.expiry_date : ""}
                                onChange={e => handleCertificationChange(idx, 'expiry_date', e.target.value)}
                              />
                              <label className="flex items-center gap-2 mt-2 text-xs font-semibold text-gray-500">
                                <input 
                                  type="checkbox" 
                                  checked={!cert.has_expiry}
                                  onChange={e => handleCertificationChange(idx, 'has_expiry', !e.target.checked)}
                                />
                                Certification does not expire
                              </label>
                            </div>
                            <div>
                              <label className={STYLES.label}>Upload Certificate PDF <span className="text-red-500">*</span></label>
                              <input 
                                type="file" 
                                accept=".pdf" 
                                className={STYLES.input}
                                onChange={e => handleCertificationChange(idx, 'file', e.target.files[0])}
                              />
                              {cert.file && <p className="text-[10px] text-green-600 mt-1">Selected: {cert.file.name}</p>}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Achievements Block */}
                <div className="border-t border-gray-100 pt-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-base font-bold text-slate-800 flex items-center gap-1.5"><Award className="text-blue-600" size={18} /> Extracurricular Achievements</h3>
                    <button onClick={addAchievement} className={STYLES.btnSecondary}>
                      <Plus size={16} /> Add Achievement
                    </button>
                  </div>

                  {achievements.length === 0 ? (
                    <div className="text-center py-6 border border-gray-200 rounded-xl bg-gray-50/50">
                      <p className="text-xs text-gray-500">No achievements listed yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {achievements.map((ach, idx) => (
                        <div key={idx} className={STYLES.card}>
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-xs font-bold text-blue-600">Achievement #{idx + 1}</span>
                            <button onClick={() => removeAchievement(idx)} className={STYLES.btnDanger}><Trash2 size={12} /> Remove</button>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className={STYLES.label}>Achievement Title <span className="text-red-500">*</span></label>
                              <input 
                                type="text" 
                                placeholder="1st position in Smart India Hackathon" 
                                className={STYLES.input}
                                value={ach.title}
                                onChange={e => handleAchievementChange(idx, 'title', e.target.value)}
                              />
                            </div>
                            <div>
                              <label className={STYLES.label}>Organizer / Institution <span className="text-red-500">*</span></label>
                              <input 
                                type="text" 
                                placeholder="Ministry of Education / College" 
                                className={STYLES.input}
                                value={ach.organizer}
                                onChange={e => handleAchievementChange(idx, 'organizer', e.target.value)}
                              />
                            </div>
                            <div>
                              <label className={STYLES.label}>Achievement Type</label>
                              <select 
                                className={STYLES.input}
                                value={ach.type}
                                onChange={e => handleAchievementChange(idx, 'type', e.target.value)}
                              >
                                <option value="HACKATHON">Hackathon</option>
                                <option value="CODING_COMPETITION">Coding Competition</option>
                                <option value="RESEARCH">Research</option>
                                <option value="ACADEMIC">Academic Excellence</option>
                                <option value="LEADERSHIP">Leadership</option>
                                <option value="OTHER">Other</option>
                              </select>
                            </div>
                            <div>
                              <label className={STYLES.label}>Achievement Level</label>
                              <select 
                                className={STYLES.input}
                                value={ach.level}
                                onChange={e => handleAchievementChange(idx, 'level', e.target.value)}
                              >
                                <option value="COLLEGE">College</option>
                                <option value="DISTRICT">District</option>
                                <option value="STATE">State</option>
                                <option value="NATIONAL">National</option>
                                <option value="INTERNATIONAL">International</option>
                              </select>
                            </div>
                            <div>
                              <label className={STYLES.label}>Date Received <span className="text-red-500">*</span></label>
                              <input 
                                type="date" 
                                className={STYLES.input}
                                value={ach.date}
                                onChange={e => handleAchievementChange(idx, 'date', e.target.value)}
                              />
                            </div>
                            <div>
                              <label className={STYLES.label}>Certificate Upload (PDF / JPG)</label>
                              <input 
                                type="file" 
                                accept=".pdf,image/*" 
                                className={STYLES.input}
                                onChange={e => handleAchievementChange(idx, 'file', e.target.files[0])}
                              />
                              {ach.file && <p className="text-[10px] text-green-600 mt-1">Selected: {ach.file.name}</p>}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STEP 4: Research Papers */}
            {activeStep === 4 && (
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-4">
                  <p className="text-xs text-gray-500">Provide details of any technical research work or papers published during your course (Optional).</p>
                  <button onClick={addResearchPaper} className={STYLES.btnSecondary}>
                    <Plus size={16} /> Add Publication
                  </button>
                </div>

                {researchPapers.length === 0 ? (
                  <div className="text-center py-10 border border-gray-200 rounded-xl bg-gray-50/50">
                    <BookOpen className="mx-auto text-gray-300 mb-2" size={32} />
                    <p className="text-sm font-bold text-slate-600">No Research Publications Added</p>
                    <p className="text-xs text-gray-400 mt-0.5">Click "+ Add Publication" above if you have published papers.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {researchPapers.map((paper, idx) => (
                      <div key={idx} className={STYLES.card}>
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-xs font-bold text-blue-600">Publication #{idx + 1}</span>
                          <button onClick={() => removeResearchPaper(idx)} className={STYLES.btnDanger}><Trash2 size={12} /> Remove</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="md:col-span-2">
                            <label className={STYLES.label}>Paper Title <span className="text-red-500">*</span></label>
                            <input 
                              type="text" 
                              placeholder="e.g. Real-Time Object Detection Using Deep Learning models" 
                              className={STYLES.input}
                              value={paper.title}
                              onChange={e => handleResearchPaperChange(idx, 'title', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className={STYLES.label}>Authors (Comma-separated) <span className="text-red-500">*</span></label>
                            <input 
                              type="text" 
                              placeholder="Priyanshu Raj, Dr. A.K. Sharma" 
                              className={STYLES.input}
                              value={paper.authors}
                              onChange={e => handleResearchPaperChange(idx, 'authors', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className={STYLES.label}>Publication Type</label>
                            <select 
                              className={STYLES.input}
                              value={paper.type}
                              onChange={e => handleResearchPaperChange(idx, 'type', e.target.value)}
                            >
                              <option value="JOURNAL">Journal</option>
                              <option value="CONFERENCE">Conference</option>
                              <option value="WORKSHOP">Workshop</option>
                              <option value="PREPRINT">Preprint</option>
                            </select>
                          </div>
                          <div>
                            <label className={STYLES.label}>Journal / Conference Name <span className="text-red-500">*</span></label>
                            <input 
                              type="text" 
                              placeholder="IEEE Explorer / Springer" 
                              className={STYLES.input}
                              value={paper.journal_name}
                              onChange={e => handleResearchPaperChange(idx, 'journal_name', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className={STYLES.label}>Publication Date <span className="text-red-500">*</span></label>
                            <input 
                              type="date" 
                              className={STYLES.input}
                              value={paper.date}
                              onChange={e => handleResearchPaperChange(idx, 'date', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className={STYLES.label}>DOI String (Optional)</label>
                            <input 
                              type="text" 
                              placeholder="10.1000/xyz123" 
                              className={STYLES.input}
                              value={paper.doi}
                              onChange={e => handleResearchPaperChange(idx, 'doi', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className={STYLES.label}>Publication Link URL</label>
                            <input 
                              type="text" 
                              placeholder="https://doi.org/10.1000/xyz123" 
                              className={STYLES.input}
                              value={paper.url}
                              onChange={e => handleResearchPaperChange(idx, 'url', e.target.value)}
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className={STYLES.label}>Upload Paper PDF (Optional)</label>
                            <input 
                              type="file" 
                              accept=".pdf" 
                              className={STYLES.input}
                              onChange={e => handleResearchPaperChange(idx, 'file', e.target.files[0])}
                            />
                            {paper.file && <p className="text-[10px] text-green-600 mt-1">Selected: {paper.file.name}</p>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* STEP 5: Placement & Career Preferences */}
            {activeStep === 5 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-slate-50 p-5 rounded-xl border border-slate-200">
                  <label className="flex items-center gap-3 bg-white p-3 rounded-lg border cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={placementPreferences.interested_placement}
                      onChange={e => setPlacementPreferences({...placementPreferences, interested_placement: e.target.checked})}
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-800">Campus Placements</p>
                      <p className="text-[10px] text-gray-500">Interested in Jobs</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 bg-white p-3 rounded-lg border cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={placementPreferences.interested_higher_ed}
                      onChange={e => setPlacementPreferences({...placementPreferences, interested_higher_ed: e.target.checked})}
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-800">Higher Studies</p>
                      <p className="text-[10px] text-gray-500">GATE / CAT / MS Abroad</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 bg-white p-3 rounded-lg border cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={placementPreferences.interested_startup}
                      onChange={e => setPlacementPreferences({...placementPreferences, interested_startup: e.target.checked})}
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-800">Startups / Incubation</p>
                      <p className="text-[10px] text-gray-500">Entrepreneurship track</p>
                    </div>
                  </label>
                </div>

                {placementPreferences.interested_higher_ed && (
                  <div>
                    <label className={STYLES.label}>Higher Studies Track Preference</label>
                    <select 
                      className={STYLES.input}
                      value={placementPreferences.higher_studies_plan}
                      onChange={e => setPlacementPreferences({...placementPreferences, higher_studies_plan: e.target.value})}
                    >
                      <option value="">Select an option</option>
                      <option value="MTECH">M.Tech</option>
                      <option value="MS_ABROAD">MS Abroad</option>
                      <option value="MBA">MBA</option>
                      <option value="GATE">GATE Preparation</option>
                      <option value="GRE">GRE / IELTS</option>
                      <option value="CAT">CAT Preparation</option>
                      <option value="OTHER">Other</option>
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={STYLES.label}>Expected Minimum CTC (in LPA)</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 6.5" 
                      className={STYLES.input}
                      value={placementPreferences.expected_ctc}
                      onChange={e => setPlacementPreferences({...placementPreferences, expected_ctc: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className={STYLES.label}>Bond Acceptance Terms</label>
                    <select 
                      className={STYLES.input}
                      value={placementPreferences.bond_acceptance}
                      onChange={e => setPlacementPreferences({...placementPreferences, bond_acceptance: e.target.value})}
                    >
                      <option value="YES_ANY">Yes - Accept any bond conditions</option>
                      <option value="YES_UP_TO_1_YEAR">Yes - Up to 1 year bond terms</option>
                      <option value="YES_UP_TO_2_YEARS">Yes - Up to 2 years bond terms</option>
                      <option value="NO">No - Not accepting any bonds</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-2">
                  <label className="flex items-center gap-2.5 text-xs font-bold text-slate-800 cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={placementPreferences.open_to_internship_conv}
                      onChange={e => setPlacementPreferences({...placementPreferences, open_to_internship_conv: e.target.checked})}
                    />
                    I am open to internship-to-fulltime-conversion opportunities
                  </label>
                  <label className="flex items-center gap-2.5 text-xs font-bold text-slate-800 cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={placementPreferences.open_to_night_shifts}
                      onChange={e => setPlacementPreferences({...placementPreferences, open_to_night_shifts: e.target.checked})}
                    />
                    I am open to working in flexible/night shifts
                  </label>
                </div>

                {/* Pre-placement check */}
                <div className="border-t border-gray-100 pt-6">
                  <label className="flex items-center gap-3 bg-blue-50/50 p-4 rounded-xl border border-blue-100 cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={placementPreferences.already_placed}
                      onChange={e => setPlacementPreferences({...placementPreferences, already_placed: e.target.checked})}
                    />
                    <div>
                      <p className="text-xs font-black text-blue-900">Have you already secured an off-campus/on-campus placement offer?</p>
                      <p className="text-[10px] text-blue-600/70">Check this box if you hold a valid placement offer</p>
                    </div>
                  </label>

                  {placementPreferences.already_placed && (
                    <div className="mt-4 p-5 border border-gray-200 rounded-xl space-y-4 bg-gray-50/50 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <p className="text-xs font-bold text-slate-700">Enter Placed Details</p>
                      </div>
                      <div>
                        <label className={STYLES.label}>Company Name <span className="text-red-500">*</span></label>
                        <input 
                          type="text" 
                          placeholder="e.g. TCS" 
                          className={STYLES.input}
                          value={placementPreferences.placed_company_name}
                          onChange={e => setPlacementPreferences({...placementPreferences, placed_company_name: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className={STYLES.label}>Role Name <span className="text-red-500">*</span></label>
                        <input 
                          type="text" 
                          placeholder="e.g. System Engineer" 
                          className={STYLES.input}
                          value={placementPreferences.placed_role}
                          onChange={e => setPlacementPreferences({...placementPreferences, placed_role: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className={STYLES.label}>Package (in LPA) <span className="text-red-500">*</span></label>
                        <input 
                          type="number" 
                          placeholder="e.g. 7.2" 
                          className={STYLES.input}
                          value={placementPreferences.placed_package}
                          onChange={e => setPlacementPreferences({...placementPreferences, placed_package: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className={STYLES.label}>Upload Offer Letter (PDF) <span className="text-red-500">*</span></label>
                        <input 
                          type="file" 
                          accept=".pdf" 
                          className={STYLES.input}
                          onChange={e => setPlacementPreferences({...placementPreferences, placed_offer: e.target.files[0]})}
                        />
                        {placementPreferences.placed_offer && <p className="text-[10px] text-green-600 mt-1">Selected: {placementPreferences.placed_offer.name}</p>}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STEP 6: Declaration */}
            {activeStep === 6 && (
              <div className="space-y-6">
                <div className="bg-amber-50 border border-amber-200 text-amber-900 p-4 rounded-xl text-xs leading-relaxed space-y-1">
                  <p className="font-bold">Important Declaration Terms:</p>
                  <p>By signing digitally, you agree that all information entered is accurate. Providing falsified information or documents will result in debarment from the college placement drives.</p>
                </div>

                <div className="space-y-4">
                  <label className="flex items-start gap-3 bg-white p-3 rounded-lg border cursor-pointer select-none text-xs">
                    <input 
                      type="checkbox" 
                      className="mt-0.5"
                      checked={declaration.info_correct}
                      onChange={e => setDeclaration({...declaration, info_correct: e.target.checked})}
                    />
                    <div>
                      <p className="font-bold text-slate-800">Correct Information Confirmation</p>
                      <p className="text-gray-500 mt-0.5">I declare that all details, marks, links, and documents uploaded here are correct to the best of my knowledge.</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 bg-white p-3 rounded-lg border cursor-pointer select-none text-xs">
                    <input 
                      type="checkbox" 
                      className="mt-0.5"
                      checked={declaration.consent_placement}
                      onChange={e => setDeclaration({...declaration, consent_placement: e.target.checked})}
                    />
                    <div>
                      <p className="font-bold text-slate-800">Placement Cell Consent</p>
                      <p className="text-gray-500 mt-0.5">I authorize the KIET placement cell to verify my credentials, scores, and upload items for administrative records.</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 bg-white p-3 rounded-lg border cursor-pointer select-none text-xs">
                    <input 
                      type="checkbox" 
                      className="mt-0.5"
                      checked={declaration.consent_companies}
                      onChange={e => setDeclaration({...declaration, consent_companies: e.target.checked})}
                    />
                    <div>
                      <p className="font-bold text-slate-800">Company Data Sharing Consent</p>
                      <p className="text-gray-500 mt-0.5">I consent to sharing my profile statistics, skills, and coding credentials with external recruiters visiting the campus.</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 bg-white p-3 rounded-lg border cursor-pointer select-none text-xs">
                    <input 
                      type="checkbox" 
                      className="mt-0.5"
                      checked={declaration.understand_debarment}
                      onChange={e => setDeclaration({...declaration, understand_debarment: e.target.checked})}
                    />
                    <div>
                      <p className="font-bold text-slate-800">Debarment Policy Understanding</p>
                      <p className="text-gray-500 mt-0.5">I confirm that I understand the student code of conduct and debarment terms defined by the institution.</p>
                    </div>
                  </label>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <label className={STYLES.label}>Digital Signature (Type your Full Name to sign) <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    placeholder={`Must match "${studentInfo.full_name}"`} 
                    className="w-full max-w-md px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 font-mono italic text-lg tracking-wide text-slate-800"
                    value={declaration.digital_signature}
                    onChange={e => setDeclaration({...declaration, digital_signature: e.target.value})}
                  />
                  <p className="text-[10px] text-gray-400 mt-1">This digital signature serves as a formal confirmation of your submission details.</p>
                </div>
              </div>
            )}

            {/* ── FOOTER ACTIONS ────────────────────────────── */}
            <div className="border-t border-gray-100 pt-6 mt-8 flex justify-between">
              {activeStep > 1 ? (
                <button onClick={handlePrev} className={STYLES.btnSecondary}>
                  <ArrowLeft size={16} /> Back
                </button>
              ) : (
                <div />
              )}

              {activeStep < 6 ? (
                <button onClick={handleNext} className={STYLES.btnPrimary}>
                  Next <ArrowRight size={16} />
                </button>
              ) : (
                <button 
                  onClick={handleSubmit} 
                  disabled={submitting}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-white font-bold text-sm bg-green-600 hover:bg-green-700 hover:shadow-md transition-all disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      Submit Application <Send size={16} />
                    </>
                  )}
                </button>
              )}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
