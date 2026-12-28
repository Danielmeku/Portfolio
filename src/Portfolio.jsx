import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Check,
  Copy,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  Link as LinkIcon,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';

// ============================================================================
// DEFAULT PORTFOLIO DATA FOR DANIEL MEKURIAW
// Safe placeholders (#linkedin, #github) are used by default so you can paste
// your real links in Edit Mode, and relative ./images/... paths are wired in
// with graceful fallbacks and live Replace Image upload support.
// ============================================================================
const INITIAL_DATA = {
  profile: {
    brand: 'Daniel Mekuriaw',
    name: 'Daniel Mekuriaw',
    greeting: 'ሰላም / Selam — Welcome',
    availability: 'Open to Data Analysis Jobs',
    headline: 'Daniel Mekuriaw — Data Analyst & Statistics Student',
    subheadline:
      'Statistics undergraduate at Addis Ababa University with 2 data internships and 8 end-to-end projects across SQL, Python, R, Power BI, and Excel. Turning 100K+ records into clear, decision-ready insights.',
    email: 'danielmekuriaw72@gmail.com',
    phone: '+251 988 088 293',
    location: 'Addis Ababa, Ethiopia',
    linkedinUrl: 'https://www.linkedin.com/in/daniel-mekuriaw-103714314/',
    githubUrl: 'https://github.com/Danielmeku',
    avatar: './images/daniel-portrait.jpg',
    bio: 'I am a Statistics undergraduate at Addis Ababa University (expected mid-2027) focused on turning messy real-world datasets into clear, actionable insights. Across two data internships and eight end-to-end projects, I have worked with SQL, Python, R, Power BI, and Excel on datasets spanning 100K+ records—covering revenue drivers, customer segmentation, statistical modeling, and interactive dashboards. Remote-ready: I work in GitHub, document projects clearly in READMEs, and communicate findings in writing.',
    education: {
      school: 'Addis Ababa University',
      degree: "Bachelor's in Statistics",
      period: '2023 — Expected mid-2027',
      coursework: [
        'Linear Regression',
        'Categorical Data Analysis',
        'Statistical Computing',
        'Basic Statistics',
        'Probability Theory',
        'Sampling Theory',
        'Design of Experiments',
      ],
    },
    languagesSpoken: ['English (Intermediate)', 'Amharic (Native)'],
    skills: [
      {
        group: 'Languages',
        items: [
          'SQL (CTEs, Window Functions)',
          'Python (pandas, NumPy, scikit-learn, Statsmodels, Matplotlib)',
          'R (tidyverse, ggplot2, car, MASS)',
        ],
      },
      {
        group: 'BI & Spreadsheets',
        items: [
          'Power BI (Dashboards & DAX)',
          'Excel (Pivot Tables, Slicers, Dashboards)',
          'Google Sheets & API',
        ],
      },
      {
        group: 'Analysis & Stats',
        items: [
          'EDA & Data Cleaning',
          'Regression & Diagnostics',
          'Statistical Testing (ANOVA, t-test, Chi-square)',
          'Customer Segmentation & Data Storytelling',
        ],
      },
      {
        group: 'Tools & Workflow',
        items: [
          'Jupyter Notebooks',
          'Streamlit & Plotly',
          'Git / GitHub',
          'Automated Reporting (ReportLab)',
        ],
      },
    ],
  },
  projects: [
    {
      id: 'ethiopian-job-market',
      featured: true,
      title: 'Ethiopian Job Market Scraper & Dashboard',
      category: 'Data Pipeline & BI',
      year: '2026',
      tech: ['Python', 'BeautifulSoup', 'Google Sheets API', 'Streamlit', 'Plotly'],
      metrics: [
        '588 active listings analyzed',
        '37 remote roles · 509 on-site',
        '8.9 days avg deadline',
      ],
      description:
        'Real-time intelligence pipeline scraping public Telegram job posts from the past 7 days into Google Sheets, powering a filterable Streamlit dashboard with KPI cards, Top 10 Common Job Titles, and Workplace Flexibility breakdown (86.6% On-site, 7.14% Hybrid, 6.29% Remote).',
      image: './images/ethiopian-job-market.jpg',
      accent: 'from-[#1A1D20] via-[#1E5631]/90 to-[#1A1D20]',
      role: 'Data Analyst & Pipeline Developer',
      timeline: 'End-to-End Personal Project',
      overview:
        'Built an automated scraper targeting public Telegram job channels, parsing title, workplace type, employment type, location, salary, and deadline into Google Sheets. The Streamlit frontend provides interactive filtering, 4 KPI cards, and 6 Plotly charts.',
      outcomes: [
        '588 active job listings ingested and structured into a live pipeline',
        'Workplace breakdown: 86.6% On-site, 7.14% Hybrid, 6.29% Remote',
        'Helps job seekers compare remote vs on-site roles and deadline urgency in one view',
      ],
    },
    {
      id: 'autostat-analyzer',
      featured: false,
      title: 'AutoStat Analyzer',
      category: 'Statistical Workspace',
      year: '2026',
      tech: ['Python', 'Streamlit', 'Statsmodels', 'scikit-learn', 'Plotly', 'ReportLab'],
      metrics: ['Hypothesis Testing', 'Regression Diagnostics', 'Automated PDF'],
      description:
        'Interactive statistical workspace for data cleaning, IQR outlier flags, hypothesis testing (Welch t-test, ANOVA, chi-square, Mann-Whitney, Fisher exact), regression diagnostics (VIF, Box-Cox, WLS), PCA/K-means, and automated PDF reports backed by automated tests.',
      image: './images/autostat-analyzer.jpg',
      accent: 'from-[#1A1D20] via-[#262B30] to-[#1E5631]',
      role: 'Creator & Statistics Developer',
      timeline: 'End-to-End Project',
      overview:
        'Designed a full statistical analysis workspace where users can upload a dataset, inspect and clean it, run parametric and non-parametric hypothesis tests, diagnose regression assumptions, compare models, and export formatted one-page or detailed PDF reports.',
      outcomes: [
        'Supports Welch t-test, ANOVA, chi-square, Mann-Whitney, and Fisher exact tests',
        'Includes VIF, Cook’s distance, WLS, Box-Cox, PCA, and K-means clustering',
        'Backed by an automated test suite running on GitHub Actions',
      ],
    },
    {
      id: 'data-professions-survey',
      featured: false,
      title: 'Data Professions Survey Dashboard',
      category: 'Power BI Dashboard',
      year: '2025',
      tech: ['Power BI', 'Data Storytelling', 'KPI Design'],
      metrics: ['630 respondents', '29.87 avg age', '4.27/10 salary satisfaction'],
      description:
        'Dashboard of 630 respondents (avg age 29.87). Data Scientists earn the highest average salary, Python is the favorite language (400+ votes), and salary satisfaction (4.27/10) trails work-life balance (5.74/10).',
      image: './images/powerbi-survey.png',
      accent: 'from-[#1E5631] via-[#1A1D20] to-[#23272B]',
      role: 'BI Analyst',
      timeline: 'Portfolio Project',
      overview:
        'Transformed global survey responses from 630 data professionals into a clear Power BI report comparing salaries by role, country distribution, favorite programming languages, and happiness gauges.',
      outcomes: [
        'Data Scientists reported the highest average salary among surveyed roles',
        'Python led as favorite programming language with 400+ votes',
        'Compensation satisfaction (4.27/10) lagged work-life balance (5.74/10)',
      ],
    },
    {
      id: 'sql-sales-analysis',
      featured: false,
      title: 'Sales, Customer & Product Analysis',
      category: 'SQL Analytics',
      year: '2025',
      tech: ['SQL', 'CTEs', 'Window Functions'],
      metrics: ['VIP / Regular / New', 'YoY Benchmarks', 'Running Totals'],
      description:
        'Tracked yearly/monthly sales trends, product performance vs prior year and average, and segmented customers into VIP, Regular, and New by lifespan and spend.',
      image: './images/sql-analysis.jpg',
      accent: 'from-[#1A1D20] via-[#1F3A2A] to-[#1A1D20]',
      role: 'SQL Data Analyst',
      timeline: 'Portfolio Project',
      overview:
        'Wrote structured SQL Server queries using CTEs and window functions (AVG OVER, LAG OVER, CASE WHEN) to benchmark annual product sales against historical averages and prior-year performance.',
      outcomes: [
        'Built customer segments (VIP, Regular, New) using lifespan and total spend',
        'Automated YoY growth flags (increasing, decreasing, no change)',
        'Produced customer report with recency, average order value, and monthly spend',
      ],
    },
    {
      id: 'excel-purchase-bike',
      featured: false,
      title: 'Customer Purchase & Bike Sales Analysis',
      category: 'Excel Dashboards',
      year: '2025',
      tech: ['Excel', 'Pivot Tables', 'Slicers', 'Dashboards'],
      metrics: ['$3.27M income', '8,260 units sold', '48.1% bike conversion'],
      description:
        'Two Excel dashboards: (a) 1,800 purchase records ($3,266,656.80 income, 8,260 units sold, Tablet top product at 15.93%, May peak month) and (b) 1,000 bike customers (48.1% conversion, middle-aged ~55% vs 31–36%).',
      image: './images/excel-dashboard.jpg',
      accent: 'from-[#1E5631] via-[#1A2920] to-[#1A1D20]',
      role: 'Data Analyst Intern & Project',
      timeline: 'Coding Samurai & Portfolio',
      overview:
        'Cleaned raw purchase and customer spreadsheets, engineered derived age-range features with nested IF formulas, and created interactive pivot-table dashboards with year slicers (2023–2025).',
      outcomes: [
        'Purchase analysis: $3,266,656.80 total income across 8,260 units sold',
        'Tablet was the top-selling product (15.93%) and May was peak revenue month',
        'Bike analysis: middle-aged buyers converted at ~55% vs 31–36% for other groups',
      ],
    },
    {
      id: 'house-price-r',
      featured: false,
      title: 'House Price Prediction & Diagnostics',
      category: 'Statistical Modeling (R)',
      year: '2025',
      tech: ['R', 'Regression', 'Box-Cox', 'WLS', 'Diagnostics'],
      metrics: ['4,000 properties', '16 variables', 'Skewness ~19.6'],
      description:
        "Modeled 4,000 properties (16 variables) with extreme skewness (~19.6), applying Box-Cox transformation, Cook's distance, Breusch-Pagan, White, Shapiro-Wilk, VIF checks, and weighted least squares.",
      image: './images/r-residuals.png',
      accent: 'from-[#3D2B1F] via-[#1A1D20] to-[#5E3A1C]',
      role: 'Statistical Modeler',
      timeline: 'Portfolio Project',
      overview:
        'Addressed severe right-skewness and heteroscedasticity in property prices across 16 predictors by comparing log and Box-Cox transformations, subset selection, and weighted least squares (WLS/FGLS).',
      outcomes: [
        'Corrected extreme price skewness (~19.6) using Box-Cox transformation',
        'Validated model assumptions via Breusch-Pagan, White, Shapiro-Wilk, and VIF',
        'Identified influential observations using Cook’s distance and Residuals vs Fitted plots',
      ],
    },
    {
      id: 'ad-sales-prediction',
      featured: false,
      title: 'Advertising Sales Prediction App',
      category: 'Machine Learning App',
      year: '2025',
      tech: ['Python', 'scikit-learn', 'Streamlit'],
      metrics: ['200 ad records', 'Channel-impact rank', 'CSV batch predict'],
      description:
        'Linear regression model and interactive Streamlit app on 200 ad-budget records (TV, radio, newspaper) with predicted sales, budget allocation chart, channel-impact ranking, and CSV batch predictions.',
      image: './images/ad-sales-prediction.jpg',
      accent: 'from-[#4A1C17] via-[#1A1D20] to-[#262A2E]',
      role: 'Data Science Intern',
      timeline: 'Coding Samurai (Oct–Nov 2025)',
      overview:
        'Explored TV, radio, and newspaper advertising budgets using pair plots and correlation matrices, trained a scikit-learn linear regression model, and deployed an interactive Streamlit tool for budget simulation.',
      outcomes: [
        'Interactive sliders predict sales and show real-time budget allocation',
        'Ranked channel impact per $1K spent to guide budget allocation',
        'Supports CSV upload for batch sales predictions',
      ],
    },
    {
      id: 'movie-rating-analysis',
      featured: false,
      title: 'Movie Rating Analysis',
      category: 'Exploratory Data Analysis',
      year: '2025',
      tech: ['Python', 'pandas', 'Matplotlib'],
      metrics: ['99,343 matched rows', 'Drama: 44,434', 'Film-Noir: 3.96★'],
      description:
        'Merged 100,004 ratings with 27,278 movies (99,343 matched rows). Drama led volume (44,434 ratings) while Film-Noir led average rating (3.96 vs Horror 3.32).',
      image: './images/movie-genres.jpg',
      accent: 'from-[#1A1D20] via-[#2B261E] to-[#1E5631]',
      role: 'Data Science Intern',
      timeline: 'DevTech (Nov 2025)',
      overview:
        'Cleaned and merged movie metadata with user ratings in pandas to compare genre popularity against average rating quality and uncover underserved high-rated niches.',
      outcomes: [
        'Drama (44,434), Comedy (38,040), and Action (26,765) drew the most ratings',
        'Average ratings spanned 0.64 stars from Film-Noir (3.96) to Horror (3.32)',
        'Highlighted Film-Noir as a high-rated niche worth testing in recommendations',
      ],
    },
  ],
  experience: [
    {
      id: 'coding-samurai',
      role: 'Data Science Intern',
      company: 'Coding Samurai',
      period: 'Oct — Nov 2025',
      highlights: [
        'Built a linear regression model and interactive Streamlit app on 200 ad-budget records (TV, radio, newspaper) with predicted sales, budget allocation charts, and CSV batch predictions.',
        'Built an Excel workbook and dashboard from 1,800 purchase records ($3,266,656.80 income, 8,260 units sold, Tablet top product at 15.93%, May peak revenue month).',
      ],
    },
    {
      id: 'devtech',
      role: 'Data Science Intern',
      company: 'DevTech',
      period: 'Nov 2025 (1 month)',
      highlights: [
        'Merged 100,004 ratings with 27,278 movies (99,343 matched rows) in pandas: Drama drew 44,434 ratings while Film-Noir led average rating (3.96 vs Horror 3.32).',
        'Cleaned a 96,453-row weather dataset, removing invalid zero-pressure readings and a constant column: cloudy conditions made up ~79% of observations and feels-like ran ~1°C below actual.',
      ],
    },
  ],
  certificates: [
    {
      id: 'simplilearn',
      title: 'Data Analytics Projects',
      issuer: 'Simplilearn SkillUP',
      date: 'Feb 27, 2026',
      credentialId: 'Code: 9897851',
      image: './images/cert-simplilearn-data-analytics.jpg',
    },
    {
      id: 'infnova',
      title: 'Data Analytics & Visualization Using Python',
      issuer: 'INFNOVA Technologies & Orange Digital Center Liberia',
      date: 'Mar 16–18, 2026',
      credentialId: 'Certificate of Completion',
      image: './images/cert-infnova-python-analytics.jpg',
    },
    {
      id: 'cert-coding-samurai',
      title: 'Internship Experience Certificate',
      issuer: 'Coding Samurai (MSME)',
      date: 'Nov 15, 2025',
      credentialId: 'CID: CSIP8664',
      image: './images/cert-coding-samurai-internship.jpg',
    },
    {
      id: 'cert-devtech',
      title: 'Internship Certificate of Completion',
      issuer: 'DevTech',
      date: 'Nov 8, 2025',
      credentialId: 'QR Verified',
      image: './images/cert-devtech-internship.jpg',
    },
    {
      id: 'hackerrank',
      title: 'Problem Solving (Basic)',
      issuer: 'HackerRank',
      date: 'Mar 27, 2025',
      credentialId: 'ID: A829C84D50E7',
      image: './images/cert-hackerrank-problem-solving.jpg',
    },
    {
      id: 'udacity',
      title: 'Data Analysis Fundamentals (Nanodegree)',
      issuer: 'Udacity',
      date: 'Oct 29, 2024',
      credentialId: 'ID: 65a91e72-76cb-11ef-919e-87624a991ed3',
      image: './images/cert-udacity-data-analysis.jpg',
    },
  ],
};

const STORAGE_KEY = 'daniel_mekuriaw_portfolio_ethiopian_v3';

// ============================================================================
// SUBTLE TRADITIONAL ETHIOPIAN TIBEB GEOMETRIC BORDER COMPONENT
// ============================================================================
function TibebBorder({ height = 6, className = '', opacity = 1 }) {
  const patternId = React.useId().replace(/:/g, '');
  return (
    <div
      className={`w-full overflow-hidden leading-none select-none ${className}`}
      style={{ height, opacity }}
      aria-hidden="true"
    >
      <svg className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <pattern
            id={`tibeb-${patternId}`}
            width="48"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <rect width="48" height="12" fill="#1A1D20" />
            <polygon points="0,6 6,0 12,6 6,12" fill="#1E5631" />
            <polygon points="4,6 6,3 8,6 6,9" fill="#F9F7F2" />
            <polygon points="12,6 18,0 24,6 18,12" fill="#D99B26" />
            <polygon points="16,6 18,3 20,6 18,9" fill="#1A1D20" />
            <polygon points="24,6 30,0 36,6 30,12" fill="#B83A2D" />
            <polygon points="28,6 30,3 32,6 30,9" fill="#F9F7F2" />
            <polygon points="36,6 42,0 48,6 42,12" fill="#1E5631" />
            <polygon points="40,6 42,3 44,6 42,9" fill="#D99B26" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#tibeb-${patternId})`} />
      </svg>
    </div>
  );
}

// ============================================================================
// BILINGUAL SECTION HEADER COMPONENT
// ============================================================================
function BilingualHeading({ title, amharic, subtitle, rightContent }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-10">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="inline-block w-5 h-[2px] bg-[#B83A2D]" />
          <span className="text-xs font-semibold tracking-wide text-[#1E5631]">
            {amharic}
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1A1D20]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-[#1A1D20]/65 mt-1 max-w-2xl">{subtitle}</p>
        )}
      </div>
      {rightContent}
    </div>
  );
}

// ============================================================================
// INLINE EDITABLE TEXT COMPONENT
// ============================================================================
function EditableText({
  value,
  onChange,
  editMode,
  className = '',
  multiline = false,
  placeholder = 'Click to edit...',
}) {
  if (!editMode) {
    return <span className={className}>{value}</span>;
  }

  const sharedClasses = `${className} bg-white/95 text-[#1A1D20] border border-dashed border-[#D99B26] rounded-md px-2 py-0.5 focus:outline-none focus:border-[#1E5631] focus:ring-2 focus:ring-[#1E5631]/15 transition w-full`;

  if (multiline) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className={`${sharedClasses} resize-y`}
        onClick={(e) => e.stopPropagation()}
      />
    );
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={sharedClasses}
      onClick={(e) => e.stopPropagation()}
    />
  );
}

// ============================================================================
// IMAGE REPLACEMENT MODAL
// ============================================================================
function ImageReplaceModal({ target, onClose, onSave }) {
  const [urlInput, setUrlInput] = useState(target?.currentSrc || '');
  const [previewSrc, setPreviewSrc] = useState(target?.currentSrc || '');
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    setUrlInput(target?.currentSrc || '');
    setPreviewSrc(target?.currentSrc || '');
    setError('');
  }, [target]);

  if (!target) return null;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, WebP, SVG, GIF).');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === 'string') {
        setPreviewSrc(result);
        setUrlInput('');
      }
    };
    reader.onerror = () => {
      setError('Could not read the selected file. Please try another image.');
    };
    reader.readAsDataURL(file);
  };

  const handleApplyUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setError('');
    setPreviewSrc(trimmed);
  };

  const handleConfirm = () => {
    if (!previewSrc) {
      setError('Please upload an image or enter a valid URL.');
      return;
    }
    onSave(previewSrc);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white border border-[#1A1D20]/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1A1D20]/10">
          <div>
            <h3 className="text-base font-semibold text-[#1A1D20]">
              Replace Image
            </h3>
            <p className="text-xs text-[#1A1D20]/60 mt-0.5">{target.label}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#1A1D20]/60 hover:text-[#1A1D20] hover:bg-[#F9F7F2] transition"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F9F7F2] border border-[#1A1D20]/10">
            {previewSrc ? (
              <img
                src={previewSrc}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={() =>
                  setError('Unable to load image from that URL or local path.')
                }
              />
            ) : (
              <div className="flex h-full items-center justify-center text-[#1A1D20]/40 text-sm">
                No image selected
              </div>
            )}
          </div>

          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#D99B26] bg-[#F9F7F2] hover:bg-[#D99B26]/10 px-4 py-3 text-sm font-medium text-[#1A1D20] transition"
            >
              <Upload className="w-4 h-4 text-[#1E5631]" />
              Upload from your computer
            </button>
          </div>

          <div className="relative flex items-center">
            <div className="flex-grow border-t border-[#1A1D20]/10" />
            <span className="mx-3 text-[11px] uppercase tracking-wider text-[#1A1D20]/45">
              or paste URL / path
            </span>
            <div className="flex-grow border-t border-[#1A1D20]/10" />
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <LinkIcon className="w-4 h-4 text-[#1A1D20]/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="./images/your-image.png or https://..."
                className="w-full rounded-xl border border-[#1A1D20]/15 bg-white pl-9 pr-3 py-2.5 text-sm text-[#1A1D20] focus:outline-none focus:border-[#1E5631] transition"
              />
            </div>
            <button
              type="button"
              onClick={handleApplyUrl}
              className="px-4 py-2.5 rounded-xl bg-[#F9F7F2] hover:bg-[#1A1D20]/10 text-sm font-medium text-[#1A1D20] transition"
            >
              Preview
            </button>
          </div>

          {error && (
            <p className="text-xs text-[#B83A2D] bg-[#B83A2D]/8 border border-[#B83A2D]/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 px-6 py-4 bg-[#F9F7F2] border-t border-[#1A1D20]/10">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium text-[#1A1D20]/65 hover:text-[#1A1D20] transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-5 py-2 rounded-xl bg-[#1E5631] hover:bg-[#164225] text-sm font-medium text-[#F9F7F2] transition"
          >
            Save Image
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PROJECT VISUAL FALLBACK (Clean editorial placeholder with Tibeb accent)
// ============================================================================
function ProjectCover({ project }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project.image]);

  if (project.image && !imgError) {
    return (
      <img
        src={project.image}
        alt={project.title}
        onError={() => setImgError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${project.accent} p-6 flex flex-col justify-between text-[#F9F7F2] relative overflow-hidden`}
    >
      <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-[#D99B26]/10 blur-2xl" />
      <div className="absolute left-0 top-0 right-0">
        <TibebBorder height={4} opacity={0.85} />
      </div>
      <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-[#F9F7F2]/75 pt-2">
        <span>{project.category}</span>
        <span className="text-[#D99B26] font-semibold">{project.year}</span>
      </div>
      <div className="space-y-3 relative z-10">
        <div className="flex items-center gap-2 text-[#F9F7F2]/90">
          <BarChart3 className="w-4 h-4 text-[#D99B26]" />
          <span className="text-xs font-medium">{project.tech.slice(0, 3).join(' · ')}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.metrics.map((m, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-md bg-[#F9F7F2]/10 border border-[#D99B26]/25 text-[11px] font-medium text-[#F9F7F2]"
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PORTRAIT IMAGE WITH GRACEFUL MONOGRAM FALLBACK
// ============================================================================
function PortraitFrame({ src, name }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [src]);

  if (src && !imgError) {
    return (
      <img
        src={src}
        alt={name}
        onError={() => setImgError(true)}
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#1A1D20] via-[#1E5631]/90 to-[#1A1D20] flex flex-col items-center justify-center text-[#F9F7F2] p-6 text-center relative">
      <div className="absolute top-0 left-0 right-0">
        <TibebBorder height={5} />
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <TibebBorder height={5} />
      </div>
      <span className="text-5xl font-semibold tracking-tighter mb-2 text-[#F9F7F2]">
        DM
      </span>
      <span className="text-xs font-medium text-[#D99B26]">{name}</span>
      <span className="text-[11px] text-[#F9F7F2]/70 mt-1">Data Analyst · የዳታ ተንታኝ</span>
    </div>
  );
}

// ============================================================================
// CASE STUDY MODAL
// ============================================================================
function CaseStudyModal({ project, onClose, editMode, onOpenImageEditor }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl my-auto rounded-2xl bg-white border border-[#1A1D20]/15 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1A1D20]/10 sticky top-0 bg-white/95 backdrop-blur-sm z-10">
          <div className="flex items-center gap-2 text-xs font-medium text-[#1E5631]">
            <span>{project.category}</span>
            <span>·</span>
            <span className="text-[#D99B26] font-semibold">{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#1A1D20]/60 hover:text-[#1A1D20] hover:bg-[#F9F7F2] transition"
            aria-label="Close case study"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-7">
          <div className="space-y-2.5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1A1D20]">
              {project.title}
            </h2>
            <p className="text-base text-[#1A1D20]/70 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="relative group aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#1A1D20]/10">
            <ProjectCover project={project} />
            {editMode && (
              <button
                type="button"
                onClick={() =>
                  onOpenImageEditor({
                    type: 'project',
                    id: project.id,
                    label: `${project.title} cover image`,
                    currentSrc: project.image,
                  })
                }
                className="absolute bottom-4 right-4 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1A1D20]/90 text-[#F9F7F2] text-xs font-medium shadow-lg hover:bg-[#1A1D20] transition"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Replace Image
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-y border-[#1A1D20]/10">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#1A1D20]/45 font-semibold">
                Role
              </p>
              <p className="text-sm font-medium text-[#1A1D20] mt-1">
                {project.role}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#1A1D20]/45 font-semibold">
                Context
              </p>
              <p className="text-sm font-medium text-[#1A1D20] mt-1">
                {project.timeline}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#1A1D20]/45 font-semibold">
                Year
              </p>
              <p className="text-sm font-medium text-[#1A1D20] mt-1">
                {project.year}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#1A1D20]">Overview</h3>
            <p className="text-sm sm:text-[15px] text-[#1A1D20]/75 leading-relaxed">
              {project.overview}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#1A1D20]">
              Key Findings & Outcomes
            </h3>
            <ul className="space-y-2.5">
              {project.outcomes.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-[#1A1D20]/80 bg-[#F9F7F2] border border-[#1A1D20]/8 rounded-xl px-4 py-3"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B26]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.tech.map((t, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-full bg-[#1E5631]/10 border border-[#1E5631]/20 text-xs font-medium text-[#1E5631]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================
export default function App() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_DATA;
    } catch {
      return INITIAL_DATA;
    }
  });

  const [editMode, setEditMode] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [imageTarget, setImageTarget] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toast, setToast] = useState('');

  // Load Google Fonts: Plus Jakarta Sans + Noto Sans Ethiopic
  useEffect(() => {
    const fontId = 'ethiopian-portfolio-fonts';
    if (!document.getElementById(fontId)) {
      const link = document.createElement('link');
      link.id = fontId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors on large base64 uploads
    }
  }, [data]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const updateProfile = (field, value) => {
    setData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        [field]: value,
      },
    }));
  };

  const updateProject = (id, field, value) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === id ? { ...p, [field]: value } : p
      ),
    }));
  };

  const updateCertificate = (id, field, value) => {
    setData((prev) => ({
      ...prev,
      certificates: prev.certificates.map((c) =>
        c.id === id ? { ...c, [field]: value } : c
      ),
    }));
  };

  const handleSaveImage = (newSrc) => {
    if (!imageTarget) return;
    if (imageTarget.type === 'avatar') {
      updateProfile('avatar', newSrc);
      showToast('Portrait updated');
    } else if (imageTarget.type === 'project') {
      updateProject(imageTarget.id, 'image', newSrc);
      showToast('Project image updated');
    } else if (imageTarget.type === 'certificate') {
      updateCertificate(imageTarget.id, 'image', newSrc);
      showToast('Certificate image updated');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.profile.email);
      setCopiedEmail(true);
      showToast('Email copied to clipboard');
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      showToast('Copy failed — please copy manually');
    }
  };

  const handleExportConfig = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-config.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported portfolio-config.json');
  };

  const handleResetDefaults = () => {
    setData(INITIAL_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast('Reset to default portfolio');
  };

  const activeProject = data.projects.find((p) => p.id === activeProjectId);

  return (
    <div
      className="min-h-screen bg-[#F9F7F2] text-[#1A1D20] selection:bg-[#1E5631] selection:text-[#F9F7F2] scroll-smooth"
      style={{
        fontFamily:
          "'Plus Jakarta Sans', 'Noto Sans Ethiopic', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#1A1D20] text-[#F9F7F2] text-xs font-medium shadow-lg flex items-center gap-2 border border-[#D99B26]/40">
          <Check className="w-3.5 h-3.5 text-[#D99B26]" />
          {toast}
        </div>
      )}

      {/* ================================================================ */}
      {/* STICKY TOP NAVIGATION BAR WITH THIN TIBEB RIBBON                 */}
      {/* ================================================================ */}
      <header className="sticky top-0 z-40 bg-[#F9F7F2]/92 backdrop-blur-md border-b border-[#1A1D20]/10">
        <TibebBorder height={4} />
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm sm:text-[15px] font-semibold tracking-tight text-[#1A1D20] hover:text-[#1E5631] transition"
          >
            <span className="inline-flex h-7 w-7 rounded-md bg-[#1A1D20] text-[#D99B26] items-center justify-center text-xs font-bold">
              DM
            </span>
            <span>{data.profile.brand}</span>
          </a>

          <nav className="flex items-center gap-1 sm:gap-2">
            {[
              { label: 'Work', href: '#work' },
              { label: 'Experience', href: '#experience' },
              { label: 'Credentials', href: '#credentials' },
              { label: 'About', href: '#about' },
              { label: 'Contact', href: '#contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hidden md:inline-block px-3 py-1.5 text-sm text-[#1A1D20]/70 hover:text-[#1E5631] font-medium transition"
              >
                {item.label}
              </a>
            ))}

            <div className="hidden md:block h-4 w-px bg-[#1A1D20]/15 mx-1" />

            <button
              type="button"
              onClick={() => setEditMode((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                editMode
                  ? 'bg-[#D99B26] text-[#1A1D20] border-[#D99B26] shadow-sm'
                  : 'bg-white text-[#1A1D20] border-[#1A1D20]/20 hover:border-[#D99B26]'
              }`}
            >
              {editMode ? (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Done Editing</span>
                </>
              ) : (
                <>
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Mode</span>
                </>
              )}
            </button>
          </nav>
        </div>

        {/* Edit Mode Toolbar */}
        {editMode && (
          <div className="bg-white border-b border-[#D99B26]/40">
            <div className="max-w-5xl mx-auto px-5 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#1A1D20]/75">
                <Sparkles className="w-3.5 h-3.5 text-[#D99B26]" />
                <span>
                  <strong className="text-[#1A1D20]">Edit Mode:</strong> Click
                  text to edit inline, paste your real links below, or click{' '}
                  <strong className="text-[#1A1D20]">Replace Image</strong> on
                  any card.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportConfig}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#1E5631] hover:bg-[#164225] text-[#F9F7F2] transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export JSON
                </button>
                <button
                  type="button"
                  onClick={handleResetDefaults}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#1A1D20]/70 hover:text-[#B83A2D] hover:bg-[#B83A2D]/10 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* ================================================================ */}
        {/* HERO SECTION WITH FAINT TIBEB WATERMARK & AMHARIC GREETING       */}
        {/* ================================================================ */}
        <section className="relative pt-16 pb-16 sm:pt-24 sm:pb-20 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-x-0 top-6 flex flex-col gap-16 opacity-[0.045]"
            aria-hidden="true"
          >
            <TibebBorder height={14} />
            <TibebBorder height={14} />
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
            <div className="md:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E5631]/10 border border-[#1E5631]/25 text-xs font-semibold text-[#1E5631]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1E5631] opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1E5631]" />
                  </span>
                  <EditableText
                    value={data.profile.availability}
                    onChange={(val) => updateProfile('availability', val)}
                    editMode={editMode}
                  />
                </div>
                <span className="text-xs font-semibold tracking-wide text-[#D99B26]">
                  {data.profile.greeting}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-[#1A1D20]">
                <EditableText
                  value={data.profile.headline}
                  onChange={(val) => updateProfile('headline', val)}
                  editMode={editMode}
                  multiline
                />
              </h1>

              <p className="text-base sm:text-lg text-[#1A1D20]/70 leading-relaxed max-w-2xl">
                <EditableText
                  value={data.profile.subheadline}
                  onChange={(val) => updateProfile('subheadline', val)}
                  editMode={editMode}
                  multiline
                />
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm text-[#1A1D20]/75 pt-1">
                <a
                  href={`mailto:${data.profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#B83A2D] transition"
                >
                  <Mail className="w-4 h-4 text-[#1E5631]" />
                  <span>{data.profile.email}</span>
                </a>
                <a
                  href={`tel:${data.profile.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#B83A2D] transition"
                >
                  <Phone className="w-4 h-4 text-[#1E5631]" />
                  <span>{data.profile.phone}</span>
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#D99B26]" />
                  <span>{data.profile.location}</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B83A2D] hover:bg-[#992E23] text-[#F9F7F2] text-sm font-semibold shadow-sm transition"
                >
                  View Projects
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={data.profile.linkedinUrl || '#linkedin'}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#1A1D20]/15 hover:border-[#D99B26] text-[#1A1D20] text-sm font-medium transition"
                >
                  LinkedIn
                  <ExternalLink className="w-3.5 h-3.5 text-[#1E5631]" />
                </a>
                <a
                  href={data.profile.githubUrl || '#github'}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#1A1D20]/15 hover:border-[#D99B26] text-[#1A1D20] text-sm font-medium transition"
                >
                  GitHub
                  <ExternalLink className="w-3.5 h-3.5 text-[#1E5631]" />
                </a>
              </div>

              {/* Editable Link Inputs in Edit Mode */}
              {editMode && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 max-w-xl">
                  <label className="text-xs font-medium text-[#1A1D20]/70 space-y-1">
                    <span>LinkedIn URL</span>
                    <input
                      type="text"
                      value={data.profile.linkedinUrl}
                      onChange={(e) =>
                        updateProfile('linkedinUrl', e.target.value)
                      }
                      placeholder="https://www.linkedin.com/in/..."
                      className="w-full rounded-lg border border-dashed border-[#D99B26] bg-white px-3 py-1.5 text-xs text-[#1A1D20] focus:outline-none focus:border-[#1E5631]"
                    />
                  </label>
                  <label className="text-xs font-medium text-[#1A1D20]/70 space-y-1">
                    <span>GitHub URL</span>
                    <input
                      type="text"
                      value={data.profile.githubUrl}
                      onChange={(e) =>
                        updateProfile('githubUrl', e.target.value)
                      }
                      placeholder="https://github.com/..."
                      className="w-full rounded-lg border border-dashed border-[#D99B26] bg-white px-3 py-1.5 text-xs text-[#1A1D20] focus:outline-none focus:border-[#1E5631]"
                    />
                  </label>
                </div>
              )}
            </div>

            {/* Editorial Portrait Photo Slot with Tibeb Corner Accent */}
            <div className="md:col-span-4 flex flex-col items-start md:items-end">
              <div className="relative p-2 rounded-2xl bg-white border border-[#1A1D20]/10 shadow-sm">
                <div className="relative aspect-[4/5] w-[240px] sm:w-[255px] rounded-xl overflow-hidden bg-[#1A1D20]">
                  <PortraitFrame src={data.profile.avatar} name={data.profile.name} />

                  {editMode && (
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-4 text-center">
                      <button
                        type="button"
                        onClick={() =>
                          setImageTarget({
                            type: 'avatar',
                            label: 'Upload your color portrait photo',
                            currentSrc: data.profile.avatar,
                          })
                        }
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-[#1A1D20] text-xs font-semibold shadow-lg hover:bg-[#F9F7F2] transition"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        Replace Image
                      </button>
                      <p className="text-[11px] text-white/90 mt-2">
                        Upload your color portrait
                      </p>
                    </div>
                  )}
                </div>
                <div className="mt-2">
                  <TibebBorder height={5} className="rounded-b-md" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <TibebBorder height={4} opacity={0.85} />

        {/* ================================================================ */}
        {/* SELECTED PROJECTS (2-COLUMN GRID)                                */}
        {/* ================================================================ */}
        <section id="work" className="py-20">
          <BilingualHeading
            amharic="የተመረጡ ፕሮጀክቶች"
            title="Selected Work"
            subtitle="8 end-to-end analytics, BI, SQL, and statistical modeling projects. Click any card for full case-study details."
            rightContent={
              <span className="hidden sm:inline-block text-xs font-semibold text-[#1E5631] bg-[#1E5631]/10 px-3 py-1 rounded-full">
                {data.projects.length} Projects
              </span>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
            {data.projects.map((project) => (
              <article
                key={project.id}
                className={`group flex flex-col rounded-2xl bg-white border border-[#1A1D20]/10 hover:border-[#D99B26] p-3.5 transition-all duration-300 shadow-[0_1px_3px_rgba(26,29,32,0.03)] hover:shadow-md ${
                  !editMode ? 'cursor-pointer' : ''
                } ${project.featured ? 'md:col-span-2' : ''}`}
                onClick={() => {
                  if (!editMode) setActiveProjectId(project.id);
                }}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-xl border border-[#1A1D20]/10 mb-4 ${
                    project.featured ? 'aspect-[16/8]' : 'aspect-[4/3]'
                  }`}
                >
                  <ProjectCover project={project} />

                  {project.featured && !editMode && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#B83A2D] text-[#F9F7F2] text-[11px] font-semibold shadow-sm">
                      Featured Project
                    </span>
                  )}

                  {!editMode && (
                    <div className="absolute top-4 right-4 h-9 w-9 rounded-full bg-[#F9F7F2]/95 border border-[#D99B26]/50 flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-xs">
                      <ArrowUpRight className="w-4 h-4 text-[#1A1D20]" />
                    </div>
                  )}

                  {editMode && (
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setImageTarget({
                            type: 'project',
                            id: project.id,
                            label: `${project.title} screenshot`,
                            currentSrc: project.image,
                          });
                        }}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#1A1D20] text-xs font-semibold shadow-lg hover:bg-[#F9F7F2] transition"
                      >
                        <ImageIcon className="w-4 h-4" />
                        Replace Image
                      </button>
                    </div>
                  )}
                </div>

                <div className="px-1.5 pb-1.5 flex flex-col flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight text-[#1A1D20] group-hover:text-[#1E5631] transition flex-1">
                      <EditableText
                        value={project.title}
                        onChange={(val) => updateProject(project.id, 'title', val)}
                        editMode={editMode}
                      />
                    </h3>
                    <span className="text-xs font-semibold text-[#D99B26] whitespace-nowrap">
                      {project.year}
                    </span>
                  </div>

                  <p className="text-sm text-[#1A1D20]/70 leading-relaxed mt-1.5">
                    <EditableText
                      value={project.description}
                      onChange={(val) => updateProject(project.id, 'description', val)}
                      editMode={editMode}
                      multiline
                    />
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-[#1A1D20]/8">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-full bg-[#1E5631]/8 border border-[#1E5631]/20 text-[11px] font-medium text-[#1E5631]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <TibebBorder height={4} opacity={0.85} />

        {/* ================================================================ */}
        {/* WORK EXPERIENCE SECTION                                          */}
        {/* ================================================================ */}
        <section id="experience" className="py-20">
          <BilingualHeading
            amharic="የሥራ ልምድ"
            title="Experience"
            subtitle="Hands-on data science internships delivering analytical apps, dashboards, and cleaned datasets."
          />

          <div className="space-y-6">
            {data.experience.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl bg-white border border-[#1A1D20]/10 hover:border-[#D99B26] p-6 sm:p-7 transition"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-[#1E5631]/10 border border-[#1E5631]/20 flex items-center justify-center">
                      <Briefcase className="w-4 h-4 text-[#1E5631]" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#1A1D20]">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-[#B83A2D]">{exp.company}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#1A1D20]/70 bg-[#F9F7F2] border border-[#1A1D20]/15 px-3 py-1 rounded-full w-fit">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {exp.highlights.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#1A1D20]/75 leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B26]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <TibebBorder height={4} opacity={0.85} />

        {/* ================================================================ */}
        {/* CREDENTIALS & CERTIFICATIONS (3-COLUMN GRID)                     */}
        {/* ================================================================ */}
        <section id="credentials" className="py-20">
          <BilingualHeading
            amharic="የምስክር ወረቀቶች"
            title="Credentials & Certificates"
            subtitle="Verified certificates across data analytics, Python visualization, and problem solving."
            rightContent={
              <span className="hidden sm:inline-block text-xs font-semibold text-[#1E5631] bg-[#1E5631]/10 px-3 py-1 rounded-full">
                {data.certificates.length} Verified
              </span>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.certificates.map((cert) => (
              <div
                key={cert.id}
                className="group rounded-2xl bg-white border border-[#1A1D20]/10 hover:border-[#D99B26] overflow-hidden flex flex-col transition shadow-[0_1px_3px_rgba(26,29,32,0.03)]"
              >
                <div className="relative aspect-[16/10] w-full bg-[#F9F7F2] border-b border-[#1A1D20]/10 flex items-center justify-center overflow-hidden">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-[#1A1D20]/35">
                      <Award className="w-8 h-8 stroke-[1.5] text-[#D99B26]" />
                      <span className="text-[11px] font-medium">Certificate Preview</span>
                    </div>
                  )}

                  {editMode && (
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() =>
                          setImageTarget({
                            type: 'certificate',
                            id: cert.id,
                            label: `${cert.title} certificate`,
                            currentSrc: cert.image,
                          })
                        }
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white text-[#1A1D20] text-xs font-semibold shadow-lg hover:bg-[#F9F7F2] transition"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        Replace Image
                      </button>
                    </div>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1E5631] bg-[#1E5631]/10 border border-[#1E5631]/20 px-2.5 py-0.5 rounded-full">
                      <ShieldCheck className="w-3 h-3" />
                      Verified
                    </div>
                    <h3 className="text-sm font-semibold text-[#1A1D20] leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-[#1A1D20]/65">{cert.issuer}</p>
                  </div>

                  <div className="pt-3 border-t border-[#1A1D20]/8 flex flex-col gap-0.5 text-[11px] text-[#1A1D20]/60">
                    <span className="font-semibold text-[#1A1D20]">{cert.date}</span>
                    <span className="truncate" title={cert.credentialId}>
                      {cert.credentialId}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <TibebBorder height={4} opacity={0.85} />

        {/* ================================================================ */}
        {/* EDUCATION, ABOUT & SKILLS SECTION                                */}
        {/* ================================================================ */}
        <section id="about" className="py-20">
          <BilingualHeading
            amharic="ትምህርት እና ክህሎቶች"
            title="Education & Skills"
            subtitle="Statistical foundations from Addis Ababa University paired with modern analytics tooling."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm sm:text-[15px] text-[#1A1D20]/75 leading-relaxed">
                <EditableText
                  value={data.profile.bio}
                  onChange={(val) => updateProfile('bio', val)}
                  editMode={editMode}
                  multiline
                />
              </p>

              <div className="rounded-2xl bg-white border border-[#1A1D20]/10 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-xl bg-[#1E5631]/10 border border-[#1E5631]/20 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 text-[#1E5631]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#1A1D20]">
                      {data.profile.education.school}
                    </h3>
                    <p className="text-sm text-[#1A1D20]/75">
                      {data.profile.education.degree}
                    </p>
                    <p className="text-xs font-medium text-[#D99B26] mt-0.5">
                      {data.profile.education.period}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1D20]/50 mb-2">
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {data.profile.education.coursework.map((course, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-full bg-[#F9F7F2] border border-[#1A1D20]/10 text-xs text-[#1A1D20]/80"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-[#1A1D20]/75">
                <Globe className="w-4 h-4 text-[#1E5631]" />
                <span className="font-semibold text-[#1A1D20]">Languages:</span>
                <span>{data.profile.languagesSpoken.join(' · ')}</span>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
              {data.profile.skills.map((category, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-[#1A1D20]/10 hover:border-[#D99B26] p-5 space-y-3 transition"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B83A2D]">
                    {category.group}
                  </h3>
                  <ul className="space-y-1.5">
                    {category.items.map((skill, sIdx) => (
                      <li
                        key={sIdx}
                        className="text-sm text-[#1A1D20]/85 flex items-start gap-2"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E5631] shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================ */}
      {/* DARK CHARCOAL FOOTER WITH TIBEB TOP BORDER                       */}
      {/* ================================================================ */}
      <footer id="contact" className="bg-[#1A1D20] text-[#F9F7F2] mt-8">
        <TibebBorder height={6} />
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#F9F7F2]/10">
            <div className="space-y-3 max-w-lg">
              <div className="flex items-center gap-2">
                <span className="inline-block w-5 h-[2px] bg-[#D99B26]" />
                <span className="text-xs font-semibold tracking-wide text-[#D99B26]">
                  ያግኙኝ / Contact
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#F9F7F2]">
                Let’s turn data into decisions.
              </h2>
              <p className="text-sm sm:text-base text-[#F9F7F2]/70 leading-relaxed">
                Seeking a remote Data Analyst internship. Feel free to reach out
                for opportunities, collaborations, or project feedback.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#B83A2D] hover:bg-[#992E23] text-[#F9F7F2] text-sm font-semibold transition"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-[#D99B26]" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Email
                  </>
                )}
              </button>
              <a
                href={`mailto:${data.profile.email}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#D99B26]/50 hover:bg-[#D99B26]/10 text-[#D99B26] text-sm font-semibold transition"
              >
                <Mail className="w-4 h-4" />
                {data.profile.email}
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F9F7F2]/60">
            <p>
              © {new Date().getFullYear()} {data.profile.name} · Built in Addis
              Ababa, Ethiopia.
            </p>
            <div className="flex items-center gap-6">
              <a
                href={data.profile.linkedinUrl || '#linkedin'}
                className="hover:text-[#D99B26] transition"
              >
                LinkedIn
              </a>
              <a
                href={data.profile.githubUrl || '#github'}
                className="hover:text-[#D99B26] transition"
              >
                GitHub
              </a>
              <a
                href={`tel:${data.profile.phone.replace(/\s+/g, '')}`}
                className="hover:text-[#D99B26] transition"
              >
                {data.profile.phone}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
        editMode={editMode}
        onOpenImageEditor={(target) => setImageTarget(target)}
      />

      {/* Image Replacement Modal */}
      <ImageReplaceModal
        target={imageTarget}
        onClose={() => setImageTarget(null)}
        onSave={handleSaveImage}
      />
    </div>
  );
}
