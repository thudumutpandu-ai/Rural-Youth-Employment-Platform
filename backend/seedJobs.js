
require("dotenv").config();

const connectDB = require("./config/db");
const Job = require("./models/Job");

const sampleJobs = [
  {
    title: "Computer Operator",
    company: "Digital Village Services",
    description: "Computer operations, data entry and office documentation work.",
    location: {
      village: "Araku",
      city: "Araku Valley",
      district: "Alluri Sitharama Raju",
      state: "Andhra Pradesh",
      address: "Araku Valley, Andhra Pradesh"
    },
    salaryMin: 10000,
    salaryMax: 15000,
    jobType: "Full-time",
    qualification: "Intermediate or Degree",
    skills: ["MS Office", "Typing", "Computer Basics"],
    vacancies: 5,
    contactEmail: "hr@example.com",
    isActive: true
  },
  {
    title: "Junior Web Developer",
    company: "Tech Solutions",
    description: "Work on website development using HTML, CSS and JavaScript.",
    location: {
      village: "Paderu",
      city: "Paderu",
      district: "Alluri Sitharama Raju",
      state: "Andhra Pradesh",
      address: "Paderu, Andhra Pradesh"
    },
    salaryMin: 15000,
    salaryMax: 25000,
    jobType: "Full-time",
    qualification: "Degree or equivalent skills",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    vacancies: 3,
    contactEmail: "careers@example.com",
    isActive: true
  },
  {
    title: "Data Entry Assistant",
    company: "Rural Digital Center",
    description: "Enter and maintain digital records and customer information.",
    location: {
      village: "Hukumpeta",
      city: "Hukumpeta",
      district: "Alluri Sitharama Raju",
      state: "Andhra Pradesh",
      address: "Hukumpeta, Andhra Pradesh"
    },
    salaryMin: 8000,
    salaryMax: 12000,
    jobType: "Part-time",
    qualification: "10th or Intermediate",
    skills: ["Typing", "Data Entry", "MS Excel"],
    vacancies: 4,
    contactEmail: "jobs@example.com",
    isActive: true
  },
  {
    title: "Agriculture Field Assistant",
    company: "Green Village Foundation",
    description: "Assist farmers with field activities and agricultural awareness.",
    location: {
      village: "Chintapalli",
      city: "Chintapalli",
      district: "Alluri Sitharama Raju",
      state: "Andhra Pradesh",
      address: "Chintapalli, Andhra Pradesh"
    },
    salaryMin: 12000,
    salaryMax: 18000,
    jobType: "Full-time",
    qualification: "Intermediate or Agriculture Diploma",
    skills: ["Communication", "Agriculture", "Field Work"],
    vacancies: 6,
    contactEmail: "work@example.com",
    isActive: true
  },
  {
    title: "Customer Support Executive",
    company: "Rural Connect Services",
    description: "Help customers with queries through phone and email.",
    location: {
      village: "Visakhapatnam",
      city: "Visakhapatnam",
      district: "Visakhapatnam",
      state: "Andhra Pradesh",
      address: "Visakhapatnam, Andhra Pradesh"
    },
    salaryMin: 14000,
    salaryMax: 20000,
    jobType: "Full-time",
    qualification: "Intermediate or Degree",
    skills: ["Communication", "English", "Customer Support"],
    vacancies: 5,
    contactEmail: "support@example.com",
    isActive: true
  },
  {
    title: "Solar Panel Technician",
    company: "SunRise Rural Energy",
    description: "Install and maintain solar panels and street lights in nearby villages. Training is provided for freshers.",
    location: {
      village: "Narsipatnam",
      city: "Narsipatnam",
      district: "Anakapalli",
      state: "Andhra Pradesh",
      address: "Narsipatnam, Andhra Pradesh"
    },
    salaryMin: 12000,
    salaryMax: 17000,
    jobType: "Contract",
    qualification: "ITI or Diploma (Electrical)",
    skills: ["Electrical Basics", "Safety", "Field Work"],
    vacancies: 8,
    contactEmail: "solar@example.com",
    isActive: true
  },
  {
    title: "Village Survey Executive (6 months)",
    company: "Grameen Research Trust",
    description: "Visit households and collect survey data using a mobile app for a 6-month rural development study.",
    location: {
      village: "Rampachodavaram",
      city: "Rampachodavaram",
      district: "Alluri Sitharama Raju",
      state: "Andhra Pradesh",
      address: "Rampachodavaram, Andhra Pradesh"
    },
    salaryMin: 9000,
    salaryMax: 13000,
    jobType: "Contract",
    qualification: "Degree (any stream)",
    skills: ["Telugu", "Communication", "Mobile Apps"],
    vacancies: 10,
    contactEmail: "survey@example.com",
    isActive: true
  },
  {
    title: "Digital Marketing Intern",
    company: "Rural Brands Studio",
    description: "Learn social media marketing, poster design and online promotion for local rural businesses.",
    location: {
      village: "Visakhapatnam",
      city: "Visakhapatnam",
      district: "Visakhapatnam",
      state: "Andhra Pradesh",
      address: "Visakhapatnam, Andhra Pradesh"
    },
    salaryMin: 5000,
    salaryMax: 8000,
    jobType: "Internship",
    qualification: "Intermediate or Degree",
    skills: ["Social Media", "Canva", "Communication"],
    vacancies: 6,
    contactEmail: "intern@example.com",
    isActive: true
  },
  {
    title: "Agri-Tech Field Intern",
    company: "Green Village Foundation",
    description: "Work with agriculture officers to teach farmers about soil testing, drip irrigation and mobile farming apps.",
    location: {
      village: "Chintapalli",
      city: "Chintapalli",
      district: "Alluri Sitharama Raju",
      state: "Andhra Pradesh",
      address: "Chintapalli, Andhra Pradesh"
    },
    salaryMin: 6000,
    salaryMax: 9000,
    jobType: "Internship",
    qualification: "Intermediate or Agriculture Diploma",
    skills: ["Agriculture", "Field Work", "Telugu"],
    vacancies: 4,
    contactEmail: "agrintern@example.com",
    isActive: true
  },
  {
    title: "Online Tutor (Maths & English)",
    company: "Vidya Online Classes",
    description: "Teach school students online from your own village. Flexible timings with a good internet connection.",
    location: {
      village: "Work from home",
      city: "Remote",
      district: "Remote",
      state: "Andhra Pradesh",
      address: "Work from home (Remote)"
    },
    salaryMin: 10000,
    salaryMax: 20000,
    jobType: "Remote",
    qualification: "Degree",
    skills: ["Maths", "English", "Teaching", "Video Calls"],
    vacancies: 12,
    contactEmail: "tutor@example.com",
    isActive: true
  },
  {
    title: "Telugu Content Writer",
    company: "Pallelu Media",
    description: "Write news and short articles in Telugu about farming, schemes and rural life. Work from anywhere.",
    location: {
      village: "Work from home",
      city: "Remote",
      district: "Remote",
      state: "Andhra Pradesh",
      address: "Work from home (Remote)"
    },
    salaryMin: 8000,
    salaryMax: 15000,
    jobType: "Remote",
    qualification: "Degree",
    skills: ["Telugu Typing", "Writing", "Internet"],
    vacancies: 5,
    contactEmail: "writer@example.com",
    isActive: true
  },
  {
    title: "Banking Correspondent (Customer Service Point)",
    company: "Gram Seva Kendra",
    description: "Run a customer service point in your own village: help people with bank accounts, deposits and government scheme payments.",
    location: {
      village: "Araku",
      city: "Araku Valley",
      district: "Alluri Sitharama Raju",
      state: "Andhra Pradesh",
      address: "Araku Valley, Andhra Pradesh"
    },
    salaryMin: 9000,
    salaryMax: 14000,
    jobType: "Local",
    qualification: "Intermediate",
    skills: ["Accounts", "Computer Basics", "Customer Service"],
    vacancies: 3,
    contactEmail: "kendra@example.com",
    isActive: true
  },
  {
    title: "Mobile Repair Technician",
    company: "Village Mobile Care",
    description: "Repair phones and sell accessories at a shop in the local market. Hands-on training is provided.",
    location: {
      village: "Paderu",
      city: "Paderu",
      district: "Alluri Sitharama Raju",
      state: "Andhra Pradesh",
      address: "Paderu, Andhra Pradesh"
    },
    salaryMin: 8000,
    salaryMax: 14000,
    jobType: "Local",
    qualification: "10th or ITI",
    skills: ["Mobile Repair", "Soldering", "Customer Service"],
    vacancies: 2,
    contactEmail: "mobilecare@example.com",
    isActive: true
  }
];

const seedJobs = async () => {
  try {
    await connectDB();

    // Remove previously seeded jobs so running the seed twice never duplicates
    await Job.deleteMany({
      contactEmail: { $in: sampleJobs.map((job) => job.contactEmail) }
    });

    await Job.insertMany(sampleJobs);

    console.log(`${sampleJobs.length} sample jobs added successfully!`);

    process.exit(0);
  } catch (error) {
    console.error("Job seeding failed:", error.message);
    process.exit(1);
  }
};

seedJobs();
