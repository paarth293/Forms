const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

// Enable CORS for client app
app.use(cors());
app.use(express.json());

// Set up directory for storing uploaded files
const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Serve uploaded files statically
app.use('/uploads', express.static(UPLOAD_DIR));

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname.replace(/[^a-zA-Z0-9]/g, '_') + '-' + uniqueSuffix + ext);
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// GET endpoint to simulate fetching pre-filled ERP data for a student by Roll Number
app.get('/api/student/:rollNumber', async (req, res) => {
  const { rollNumber } = req.params;
  try {
    // Check if student exists in database, or return pre-filled mock data
    let student = await prisma.student.findUnique({
      where: { roll_number: rollNumber },
      include: {
        profile: true,
        academics: true
      }
    });

    if (!student) {
      // Mock data for KIET student
      return res.json({
        success: true,
        isNew: true,
        data: {
          full_name: "Priyanshu Raj",
          roll_number: rollNumber,
          enrollment_number: "EN2200290120150",
          college_email: "priyanshu.raj.cse26@kiet.edu",
          personal_email: "priyanshuraj@gmail.com",
          gender: "MALE",
          branch: "CSE",
          section: "B",
          current_year: "2nd Year",
          current_semester: 4,
          dob: "2004-08-12",
          current_cgpa: 8.45
        }
      });
    }

    return res.json({
      success: true,
      isNew: false,
      data: {
        full_name: student.full_name,
        roll_number: student.roll_number,
        enrollment_number: student.enrollment_number,
        college_email: student.college_email,
        personal_email: student.personal_email,
        gender: student.profile?.gender || "MALE",
        branch: student.academics?.branch || "CSE",
        section: student.academics?.section || "B",
        current_year: student.academics?.current_year || "2nd Year",
        current_semester: student.academics?.current_semester || 4,
        dob: student.profile?.date_of_birth ? student.profile.date_of_birth.toISOString().split('T')[0] : "2004-08-12"
      }
    });
  } catch (error) {
    console.error("Error fetching student profile:", error);
    res.status(500).json({ success: false, message: "Server error occurred" });
  }
});

// POST endpoint to handle form submission
app.post('/api/submit', upload.any(), async (req, res) => {
  try {
    const textData = {};
    
    // Parse any stringified JSON values from multipart form-data
    for (const key in req.body) {
      try {
        textData[key] = JSON.parse(req.body[key]);
      } catch (e) {
        textData[key] = req.body[key];
      }
    }

    const {
      roll_number,
      full_name,
      enrollment_number,
      college_email,
      personal_email,
      gender,
      dob,
      coding_profiles,
      internships,
      certifications,
      achievements,
      research_papers,
      placement_preferences,
      declaration
    } = textData;

    if (!roll_number) {
      return res.status(400).json({ success: false, message: "Roll number is required" });
    }

    // Map uploaded files to their fields
    const fileMap = {};
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        // Build file URL path
        fileMap[file.fieldname] = `http://localhost:${PORT}/uploads/${file.filename}`;
      });
    }

    console.log(`Processing form submission for student: ${roll_number}`);

    // Create database records inside a Prisma transaction
    const result = await prisma.$transaction(async (tx) => {
      // 1. Ensure Student Record exists (Upsert Identity)
      const student = await tx.student.upsert({
        where: { roll_number: roll_number },
        update: {
          full_name: full_name || "Priyanshu Raj",
          enrollment_number: enrollment_number || "EN2200290120150",
          college_email: college_email || "priyanshu.raj.cse26@kiet.edu",
          personal_email: personal_email || "priyanshuraj@gmail.com",
        },
        create: {
          full_name: full_name || "Priyanshu Raj",
          roll_number: roll_number,
          enrollment_number: enrollment_number || "EN2200290120150",
          college_email: college_email || "priyanshu.raj.cse26@kiet.edu",
          personal_email: personal_email || "priyanshuraj@gmail.com",
          password_hash: "kiet_default_hash", // mock pass
        }
      });

      const studentId = student.id;

      // 2. Insert/Update StudentProfile (Personal Details)
      await tx.studentProfile.upsert({
        where: { student_id: studentId },
        update: {
          mobile_number: "9999999999", // mock phone
          gender: gender || "MALE",
          date_of_birth: new Date(dob || "2004-08-12"),
          category: "GENERAL",
          profile_photo_url: fileMap['profile_photo'] || "http://localhost:5000/uploads/default-profile.png",
        },
        create: {
          student_id: studentId,
          mobile_number: "9999999999",
          gender: gender || "MALE",
          date_of_birth: new Date(dob || "2004-08-12"),
          category: "GENERAL",
          passport_available: "NO",
          profile_photo_url: fileMap['profile_photo'] || "http://localhost:5000/uploads/default-profile.png",
        }
      });

      // 3. Save Coding Profiles
      if (coding_profiles && typeof coding_profiles === 'object') {
        const platforms = ['GitHub', 'LinkedIn', 'LeetCode', 'Codeforces', 'GeeksforGeeks', 'CodeChef', 'HackerRank'];
        for (const platform of platforms) {
          const usernameKey = `${platform.toLowerCase()}_username`;
          const urlKey = `${platform.toLowerCase()}_url`;
          const usernameVal = coding_profiles[usernameKey] || "";
          const urlVal = coding_profiles[urlKey] || "";

          if (usernameVal || urlVal) {
            await tx.studentCodingProfile.upsert({
              where: {
                student_id_platform: {
                  student_id: studentId,
                  platform: platform
                }
              },
              update: {
                username: usernameVal,
                profile_url: urlVal
              },
              create: {
                student_id: studentId,
                platform: platform,
                username: usernameVal,
                profile_url: urlVal
              }
            });
          }
        }
      }

      // 4. Save Resume PDF
      const resumeUrl = fileMap['resume_pdf'];
      if (resumeUrl) {
        // Deactivate past resumes
        await tx.studentResume.updateMany({
          where: { student_id: studentId },
          data: { is_active: false }
        });
        // Create new active resume
        await tx.studentResume.create({
          data: {
            student_id: studentId,
            resume_url: resumeUrl,
            use_platform_builder: false,
            is_active: true
          }
        });
      }

      // 5. Save Internships
      if (internships && Array.isArray(internships)) {
        // Soft delete/Clear old entries to keep simple
        await tx.studentInternship.deleteMany({
          where: { student_id: studentId }
        });

        for (let i = 0; i < internships.length; i++) {
          const intern = internships[i];
          const offerLetterField = `internships[${i}].offer_letter`;
          const certField = `internships[${i}].certificate`;
          const recommendationField = `internships[${i}].recommendation`;

          await tx.studentInternship.create({
            data: {
              student_id: studentId,
              company_name: intern.company_name,
              role: intern.role,
              type: intern.type || "TECHNICAL",
              start_date: new Date(intern.start_date || Date.now()),
              end_date: intern.is_ongoing ? null : new Date(intern.end_date || Date.now()),
              is_ongoing: !!intern.is_ongoing,
              stipend_per_month: parseInt(intern.stipend) || 0,
              work_mode: intern.work_mode || "ONSITE",
              location: intern.location || "",
              description: intern.description || "",
              offer_letter_url: fileMap[offerLetterField] || "http://localhost:5000/uploads/placeholder.pdf",
              certificate_url: fileMap[certField] || null,
              recommendation_url: fileMap[recommendationField] || null,
              verification_status: "PENDING"
            }
          });
        }
      }

      // 6. Save Certifications
      if (certifications && Array.isArray(certifications)) {
        await tx.studentCertification.deleteMany({
          where: { student_id: studentId }
        });

        for (let i = 0; i < certifications.length; i++) {
          const cert = certifications[i];
          const certFileField = `certifications[${i}].file`;

          await tx.studentCertification.create({
            data: {
              student_id: studentId,
              name: cert.name,
              organization: cert.organization,
              platform: cert.platform || "",
              issue_date: new Date(cert.issue_date || Date.now()),
              has_expiry: !!cert.has_expiry,
              expiry_date: cert.has_expiry ? new Date(cert.expiry_date) : null,
              credential_id: cert.credential_id || "",
              credential_url: cert.credential_url || "",
              certificate_url: fileMap[certFileField] || "http://localhost:5000/uploads/placeholder.pdf",
              verification_status: "PENDING"
            }
          });
        }
      }

      // 7. Save Achievements
      if (achievements && Array.isArray(achievements)) {
        await tx.studentAchievement.deleteMany({
          where: { student_id: studentId }
        });

        for (let i = 0; i < achievements.length; i++) {
          const ach = achievements[i];
          const achFileField = `achievements[${i}].file`;

          await tx.studentAchievement.create({
            data: {
              student_id: studentId,
              title: ach.title,
              type: ach.type || "OTHER",
              level: ach.level || "COLLEGE",
              organizer: ach.organizer || "",
              date: new Date(ach.date || Date.now()),
              position: ach.position || "",
              participation_type: ach.participation_type || "INDIVIDUAL",
              team_size: parseInt(ach.team_size) || 1,
              description: ach.description || "",
              certificate_url: fileMap[achFileField] || null,
              verification_status: "PENDING"
            }
          });
        }
      }

      // 8. Save Research Papers
      if (research_papers && Array.isArray(research_papers)) {
        await tx.studentResearchPaper.deleteMany({
          where: { student_id: studentId }
        });

        for (let i = 0; i < research_papers.length; i++) {
          const paper = research_papers[i];
          const paperFileField = `research_papers[${i}].file`;

          await tx.studentResearchPaper.create({
            data: {
              student_id: studentId,
              title: paper.title,
              authors: paper.authors,
              publication_type: paper.type || "JOURNAL",
              journal_name: paper.journal_name || "",
              publication_date: new Date(paper.date || Date.now()),
              doi: paper.doi || "",
              publication_url: paper.url || "",
              abstract: paper.abstract || "",
              pdf_url: fileMap[paperFileField] || null
            }
          });
        }
      }

      // 9. Save Placement Preferences
      if (placement_preferences && typeof placement_preferences === 'object') {
        const pref = placement_preferences;
        const placedOfferField = `placement_preferences.placed_offer`;

        await tx.studentPlacementPreference.upsert({
          where: { student_id: studentId },
          update: {
            interested_placement: !!pref.interested_placement,
            interested_higher_ed: !!pref.interested_higher_ed,
            higher_studies_plan: pref.higher_studies_plan || null,
            interested_startup: !!pref.interested_startup,
            preferred_roles: pref.preferred_roles || [],
            preferred_work_mode: pref.preferred_work_mode || [],
            preferred_locations: pref.preferred_locations || [],
            expected_ctc_lpa: parseFloat(pref.expected_ctc) || null,
            open_to_internship_conv: !!pref.open_to_internship_conv,
            bond_acceptance: pref.bond_acceptance || "NO",
            open_to_night_shifts: !!pref.open_to_night_shifts,
            already_placed: !!pref.already_placed,
            placed_company_name: pref.already_placed ? pref.placed_company_name : null,
            placed_role: pref.already_placed ? pref.placed_role : null,
            placed_package_lpa: pref.already_placed ? parseFloat(pref.placed_package) : null,
            placed_offer_url: pref.already_placed ? (fileMap[placedOfferField] || null) : null
          },
          create: {
            student_id: studentId,
            interested_placement: !!pref.interested_placement,
            interested_higher_ed: !!pref.interested_higher_ed,
            higher_studies_plan: pref.higher_studies_plan || null,
            interested_startup: !!pref.interested_startup,
            preferred_roles: pref.preferred_roles || [],
            preferred_work_mode: pref.preferred_work_mode || [],
            preferred_locations: pref.preferred_locations || [],
            expected_ctc_lpa: parseFloat(pref.expected_ctc) || null,
            open_to_internship_conv: !!pref.open_to_internship_conv,
            bond_acceptance: pref.bond_acceptance || "NO",
            open_to_night_shifts: !!pref.open_to_night_shifts,
            already_placed: !!pref.already_placed,
            placed_company_name: pref.already_placed ? pref.placed_company_name : null,
            placed_role: pref.already_placed ? pref.placed_role : null,
            placed_package_lpa: pref.already_placed ? parseFloat(pref.placed_package) : null,
            placed_offer_url: pref.already_placed ? (fileMap[placedOfferField] || null) : null
          }
        });
      }

      // 10. Save Declaration & Consent
      if (declaration && typeof declaration === 'object') {
        const dec = declaration;
        await tx.studentDeclaration.upsert({
          where: { student_id: studentId },
          update: {
            info_correct: !!dec.info_correct,
            consent_placement: !!dec.consent_placement,
            consent_companies: !!dec.consent_companies,
            understand_debarment: !!dec.understand_debarment,
            digital_signature: dec.digital_signature || ""
          },
          create: {
            student_id: studentId,
            info_correct: !!dec.info_correct,
            consent_placement: !!dec.consent_placement,
            consent_companies: !!dec.consent_companies,
            understand_debarment: !!dec.understand_debarment,
            digital_signature: dec.digital_signature || ""
          }
        });
      }

      return { studentId, roll_number };
    });

    res.json({ success: true, message: "Form submitted successfully", data: result });

  } catch (error) {
    console.error("Error submitting placement form:", error);
    res.status(500).json({ success: false, message: "Server error occurred while saving placement details", error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`KIET Placement Form Server running on http://localhost:${PORT}`);
});
