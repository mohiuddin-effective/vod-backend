<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mohiuddin | Biology Educator, EdTech Founder &amp; Full-Stack Developer</title>
  
  <!-- Tailwind CSS via CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  
  <!-- Configure Tailwind Dark Mode & Typography -->
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
          },
          colors: {
            brand: {
              50: '#ecfdf5',
              100: '#d1fae5',
              200: '#a7f3d0',
              500: '#10b981',
              600: '#059669',
              700: '#047857',
              900: '#064e3b',
            }
          }
        }
      }
    };
  </script>

  <!-- Google Fonts: Inter -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

  <!-- Initialize Theme Immediately to Prevent Flash of Unstyled Content -->
  <script>
    if (
      localStorage.getItem('theme') === 'dark' ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
    ) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  </script>
</head>
<body class="bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 font-sans antialiased selection:bg-emerald-500 selection:text-white transition-colors duration-300">

  <!-- ===================================================================== -->
  <!-- STICKY NAVIGATION BAR                                                 -->
  <!-- ===================================================================== -->
  <header class="sticky top-0 z-50 w-full backdrop-blur-md bg-white/85 dark:bg-slate-950/85 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        
        <!-- Brand / Logo -->
        <a href="#home" class="flex items-center gap-2.5 group focus:outline-none">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
            M
          </div>
          <div class="flex flex-col">
            <span class="font-bold text-slate-900 dark:text-white tracking-tight leading-none">Mohiuddin</span>
            <span class="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 tracking-wide">Bio &amp; EdTech</span>
          </div>
        </a>

        <!-- Desktop Navigation Links -->
        <nav class="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a href="#about" class="text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 transition-colors">About &amp; Education</a>
          <a href="#projects" class="text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 transition-colors">Featured Projects</a>
          <a href="#skills" class="text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 transition-colors">Skills &amp; Stack</a>
          <a href="#contact" class="text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 transition-colors">Contact</a>
        </nav>

        <!-- Right Controls: Theme Toggle & Mobile Menu Button -->
        <div class="flex items-center gap-3">
          <!-- Dark / Light Mode Toggle -->
          <button
            id="theme-toggle"
            type="button"
            aria-label="Toggle Dark Mode"
            class="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <!-- Sun Icon (shown in dark mode) -->
            <svg id="theme-toggle-light-icon" class="hidden w-5 h-5 text-amber-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <!-- Moon Icon (shown in light mode) -->
            <svg id="theme-toggle-dark-icon" class="hidden w-5 h-5 text-slate-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>

          <!-- Hire / Contact CTA on Desktop -->
          <a href="#contact" class="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-sm transition-all">
            Let's Connect
          </a>

          <!-- Mobile Hamburger Menu Button -->
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Open Navigation Menu"
            class="md:hidden p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Dropdown Navigation -->
    <div id="mobile-menu" class="hidden md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 pt-3 pb-5 space-y-2">
      <a href="#about" class="mobile-nav-link block px-3 py-2.5 rounded-xl text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-800/80">About &amp; Education</a>
      <a href="#projects" class="mobile-nav-link block px-3 py-2.5 rounded-xl text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-800/80">Featured Projects</a>
      <a href="#skills" class="mobile-nav-link block px-3 py-2.5 rounded-xl text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-800/80">Skills &amp; Stack</a>
      <a href="#contact" class="mobile-nav-link block px-3 py-2.5 rounded-xl text-base font-medium text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-slate-800/80">Contact Me</a>
    </div>
  </header>

  <main>
    <!-- ===================================================================== -->
    <!-- HERO SECTION                                                          -->
    <!-- ===================================================================== -->
    <section id="home" class="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32">
      <!-- Subtle Decorative Background Grid / Glow -->
      <div aria-hidden="true" class="absolute inset-0 -z-10 overflow-hidden">
        <div class="absolute -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full bg-emerald-500/10 dark:bg-emerald-500/10 blur-3xl"></div>
        <div class="absolute top-40 right-10 w-72 h-72 rounded-full bg-sky-500/10 dark:bg-sky-500/10 blur-3xl"></div>
      </div>

      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Left Hero Copy -->
          <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <!-- Status Badge -->
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/80 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-medium">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Bridging Biological Sciences, Pedagogy &amp; Software Engineering
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              Hi, I'm <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300">Mohiuddin</span>
            </h1>

            <p class="text-lg sm:text-xl font-semibold text-slate-700 dark:text-slate-200">
              Assistant Teacher in Biology &bull; EdTech Founder &amp; Developer &bull; Curriculum Designer
            </p>

            <p class="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              I combine evidence-based 5E instructional design with full-stack web engineering to build scalable learning platforms, high-stakes exam engines, and structured academic roadmaps for secondary and admission-level students.
            </p>

            <!-- Call to Action Buttons -->
            <div class="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-lg shadow-emerald-600/20 transition-all hover:-translate-y-0.5"
              >
                <span>Explore My Projects</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              <a
                href="#contact"
                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold border border-slate-300 dark:border-slate-700 transition-all"
              >
                <span>Get in Touch</span>
              </a>
            </div>

            <!-- Quick Domain / Credential Strip -->
            <div class="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
                B.Ed. Honours in Biological Sciences
              </span>
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
                </svg>
                Founder, Effective Education Hub
              </span>
            </div>
          </div>

          <!-- Right Visual Card: Educator + Developer Identity Showcase -->
          <div class="lg:col-span-5">
            <div class="relative mx-auto max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xl shadow-slate-200/50 dark:shadow-none">
              <!-- Top Card Header -->
              <div class="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800">
                <div class="flex items-center gap-3.5">
                  <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md">
                    <!-- DNA / Science + Code Icon -->
                    <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                    </svg>
                  </div>
                  <div>
                    <h2 class="text-lg font-bold text-slate-900 dark:text-white">Dual-Domain Specialist</h2>
                    <p class="text-xs text-slate-500 dark:text-slate-400">Pedagogy &times; Full-Stack Engineering</p>
                  </div>
                </div>
                <span class="px-2.5 py-1 text-xs font-semibold rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
                  Active
                </span>
              </div>

              <!-- Key Pillars Inside Card -->
              <div class="py-6 space-y-4">
                <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex items-start gap-3">
                  <div class="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 mt-0.5">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-sm font-semibold text-slate-900 dark:text-white">Assistant Teacher in Biology</h3>
                    <p class="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Inquiry-driven science instruction, lab modeling, and conceptual clarity.</p>
                  </div>
                </div>

                <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex items-start gap-3">
                  <div class="p-2 rounded-xl bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300 mt-0.5">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-sm font-semibold text-slate-900 dark:text-white">EdTech Founder &amp; Developer</h3>
                    <p class="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Architecting <span class="font-medium text-slate-800 dark:text-slate-200">effectiveeducationhub.com</span> with Node.js &amp; PostgreSQL.</p>
                  </div>
                </div>

                <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex items-start gap-3">
                  <div class="p-2 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 mt-0.5">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-sm font-semibold text-slate-900 dark:text-white">Curriculum Designer</h3>
                    <p class="text-xs text-slate-600 dark:text-slate-400 mt-0.5">5E Instructional Design &amp; structured admission assessment frameworks.</p>
                  </div>
                </div>
              </div>

              <!-- Card Footer Metrics -->
              <div class="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-2 text-center">
                <div>
                  <div class="text-lg font-extrabold text-slate-900 dark:text-white">5E</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">Lesson Model</div>
                </div>
                <div class="border-x border-slate-100 dark:border-slate-800">
                  <div class="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">Full-Stack</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">LMS &amp; Exams</div>
                </div>
                <div>
                  <div class="text-lg font-extrabold text-slate-900 dark:text-white">B.Ed.</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">Honours</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- ABOUT ME & EDUCATION SECTION                                          -->
    <!-- ===================================================================== -->
    <section id="about" class="py-20 bg-white dark:bg-slate-900/50 border-y border-slate-200/70 dark:border-slate-800/70">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mb-14">
          <span class="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">About Me &amp; Education</span>
          <h2 class="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Where Classroom Pedagogy Meets Modern Software Architecture
          </h2>
          <p class="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            As an educator and technologist, I believe educational software works best when engineered by people who understand how students actually learn, struggle, and master complex concepts.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          <!-- Narrative Bio (7 cols) -->
          <div class="lg:col-span-7 space-y-5 text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              In my role as an <strong class="font-semibold text-slate-900 dark:text-white">Assistant Teacher in Biology</strong>, I focus on transforming abstract biological systems—from cellular respiration to human physiology—into tangible, inquiry-based learning experiences. Rather than relying on rote memorization, I design lessons around active questioning, visual modeling, and diagnostic feedback.
            </p>
            <p>
              Recognizing that learners outside the classroom needed structured, interactive practice and real-time assessment analytics, I founded <strong class="font-semibold text-emerald-600 dark:text-emerald-400">Effective Education Hub</strong>. I personally designed the curriculum architecture and built the underlying full-stack web application—combining clean frontend interfaces with a resilient relational database to track student mastery over time.
            </p>

            <!-- Core Pedagogical Pillars -->
            <div class="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                <h3 class="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                  5E Instructional Model
                </h3>
                <p class="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Structuring every module through <em>Engage, Explore, Explain, Elaborate,</em> and <em>Evaluate</em> phases for deep retention.
                </p>
              </div>
              <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                <h3 class="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-sky-500"></span>
                  Formative Assessment Analytics
                </h3>
                <p class="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Using granular exam telemetry to identify conceptual misconceptions early and personalize remediation.
                </p>
              </div>
            </div>
          </div>

          <!-- Academic Credentials & Timeline Card (5 cols) -->
          <div class="lg:col-span-5">
            <div class="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
              <h3 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2.5 mb-6">
                <svg class="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
                </svg>
                Academic &amp; Pedagogical Foundation
              </h3>

              <div class="relative border-l-2 border-emerald-500/40 dark:border-emerald-500/30 pl-6 space-y-7">
                <!-- Item 1 -->
                <div class="relative">
                  <span class="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-emerald-600 ring-4 ring-white dark:ring-slate-900"></span>
                  <span class="inline-block text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Academic Degree</span>
                  <h4 class="text-base font-bold text-slate-900 dark:text-white mt-0.5">Bachelor of Education (B.Ed. Honours)</h4>
                  <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Specialized in Biological Sciences, Educational Psychology, Classroom Assessment, and Curriculum Development.
                  </p>
                </div>

                <!-- Item 2 -->
                <div class="relative">
                  <span class="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-teal-500 ring-4 ring-white dark:ring-slate-900"></span>
                  <span class="inline-block text-xs font-semibold text-teal-600 dark:text-teal-400 uppercase tracking-wider">Teaching Practice</span>
                  <h4 class="text-base font-bold text-slate-900 dark:text-white mt-0.5">Assistant Teacher in Biology</h4>
                  <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Delivering secondary science instruction, designing practical lab worksheets, and mentoring students for competitive exams.
                  </p>
                </div>

                <!-- Item 3 -->
                <div class="relative">
                  <span class="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-sky-500 ring-4 ring-white dark:ring-slate-900"></span>
                  <span class="inline-block text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">EdTech Innovation</span>
                  <h4 class="text-base font-bold text-slate-900 dark:text-white mt-0.5">Founder &amp; Lead Developer, Effective Education Hub</h4>
                  <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Building digital learning infrastructure and standardized test prep ecosystems tailored for Bangladeshi learners.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- FEATURED PROJECTS SECTION                                             -->
    <!-- ===================================================================== -->
    <section id="projects" class="py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div class="max-w-2xl">
            <span class="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Featured Projects</span>
            <h2 class="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              EdTech Systems &amp; Curriculum Frameworks
            </h2>
            <p class="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400">
              Flagship software platforms and structured pedagogical systems engineered to elevate student outcomes.
            </p>
          </div>
          <a href="https://effectiveeducationhub.com" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
            <span>Visit effectiveeducationhub.com</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <!-- PROJECT 1: Effective Education Hub -->
          <article class="group flex flex-col justify-between rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all duration-300">
            <div>
              <!-- Top Visual Banner -->
              <div class="relative h-52 bg-gradient-to-br from-emerald-700 via-teal-800 to-slate-900 p-6 flex flex-col justify-between overflow-hidden">
                <div class="flex items-center justify-between z-10">
                  <span class="px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-white backdrop-blur-sm border border-white/20">
                    Flagship Full-Stack Platform
                  </span>
                  <span class="text-xs font-mono text-emerald-200">effectiveeducationhub.com</span>
                </div>

                <!-- Decorative UI Mockup Wireframe -->
                <div class="z-10 mt-4 rounded-xl bg-slate-950/60 backdrop-blur-md border border-white/15 p-3.5 text-white">
                  <div class="flex items-center justify-between text-xs text-emerald-300 font-mono mb-2">
                    <span>&bull; LIVE EXAM ENGINE &amp; LMS</span>
                    <span>PostgreSQL + Express API</span>
                  </div>
                  <div class="grid grid-cols-3 gap-2">
                    <div class="h-2 rounded bg-emerald-400/70"></div>
                    <div class="h-2 rounded bg-teal-400/50"></div>
                    <div class="h-2 rounded bg-white/30"></div>
                  </div>
                </div>
              </div>

              <!-- Card Content -->
              <div class="p-6 sm:p-8">
                <h3 class="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  Effective Education Hub
                </h3>
                <p class="text-sm font-medium text-emerald-600 dark:text-emerald-400 mt-1">
                  Full-Stack Learning Management System (LMS) &amp; Timed Exam Engine
                </p>
                <p class="mt-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  An end-to-end educational web platform designed to streamline digital coursework, chapter-wise assessments, and automated performance analytics. Engineered with a normalized PostgreSQL schema for question banks, timed exam sessions, instant merit leaderboards, and student progress tracking.
                </p>

                <!-- Key Highlights -->
                <ul class="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Automated MCQ &amp; timed mock test engine with instant score breakdown</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Role-based dashboards for instructors, content creators, and students</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Mobile-first responsive interface optimized for low-bandwidth devices</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Tech Stack Badges & Action -->
            <div class="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
              <div class="flex flex-wrap gap-2 mb-6">
                <span class="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Node.js</span>
                <span class="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Express.js</span>
                <span class="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">PostgreSQL</span>
                <span class="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Tailwind CSS</span>
                <span class="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">REST API</span>
              </div>

              <a
                href="https://effectiveeducationhub.com"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-emerald-600 dark:bg-slate-800 dark:hover:bg-emerald-600 text-white text-sm font-semibold transition-colors"
              >
                <span>Launch Platform</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </article>

          <!-- PROJECT 2: Secondary School Admission Test Prep Framework -->
          <article class="group flex flex-col justify-between rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:border-sky-500/50 dark:hover:border-sky-500/50 transition-all duration-300">
            <div>
              <!-- Top Visual Banner -->
              <div class="relative h-52 bg-gradient-to-br from-sky-700 via-indigo-800 to-slate-900 p-6 flex flex-col justify-between overflow-hidden">
                <div class="flex items-center justify-between z-10">
                  <span class="px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-white backdrop-blur-sm border border-white/20">
                    Curriculum &amp; Assessment Architecture
                  </span>
                  <span class="text-xs font-mono text-sky-200">5E Pedagogy</span>
                </div>

                <!-- Decorative Curriculum Matrix Mockup -->
                <div class="z-10 mt-4 rounded-xl bg-slate-950/60 backdrop-blur-md border border-white/15 p-3.5 text-white">
                  <div class="flex items-center justify-between text-xs text-sky-300 font-mono mb-2">
                    <span>&bull; COMPETENCY-BASED BLUEPRINT</span>
                    <span>Bloom's + 5E</span>
                  </div>
                  <div class="grid grid-cols-5 gap-1.5 text-[10px] text-center font-semibold">
                    <span class="py-1 rounded bg-sky-500/40">Engage</span>
                    <span class="py-1 rounded bg-sky-500/40">Explore</span>
                    <span class="py-1 rounded bg-sky-500/40">Explain</span>
                    <span class="py-1 rounded bg-sky-500/40">Elaborate</span>
                    <span class="py-1 rounded bg-emerald-500/50">Evaluate</span>
                  </div>
                </div>
              </div>

              <!-- Card Content -->
              <div class="p-6 sm:p-8">
                <h3 class="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  Secondary School Admission Test Prep Framework
                </h3>
                <p class="text-sm font-medium text-sky-600 dark:text-sky-400 mt-1">
                  Structured Syllabus Blueprint, Diagnostic Rubrics &amp; Model Test System
                </p>
                <p class="mt-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  A comprehensive instructional and assessment framework built to prepare aspiring students for competitive secondary school admission examinations. Aligns core subject competencies with progressive difficulty tiers, diagnostic pre-tests, and targeted revision cycles.
                </p>

                <!-- Key Highlights -->
                <ul class="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-sky-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Topic-weighted syllabus pacing guides across Science, Math &amp; Language</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-sky-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Bloom's Taxonomy-mapped item banks distinguishing recall vs. application</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-sky-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Seamlessly integrated into Effective Education Hub for digital mock testing</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Tags & Action -->
            <div class="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
              <div class="flex flex-wrap gap-2 mb-6">
                <span class="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">5E Instructional Design</span>
                <span class="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Bloom's Taxonomy</span>
                <span class="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Psychometric Rubrics</span>
                <span class="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Curriculum Mapping</span>
              </div>

              <a
                href="#contact"
                class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-sky-600 dark:bg-slate-800 dark:hover:bg-sky-600 text-slate-900 hover:text-white dark:text-white text-sm font-semibold transition-colors"
              >
                <span>Request Curriculum Overview</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </a>
            </div>
          </article>

        </div>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- SKILLS & TECH STACK SECTION                                           -->
    <!-- ===================================================================== -->
    <section id="skills" class="py-20 bg-white dark:bg-slate-900/50 border-y border-slate-200/70 dark:border-slate-800/70">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14">
          <span class="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Skills &amp; Tech Stack</span>
          <h2 class="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Technical Engineering &amp; Instructional Toolkit
          </h2>
          <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
            A balanced stack spanning modern frontend interfaces, relational backend architecture, and research-backed curriculum design.
          </p>
        </div>

        <!-- 3 Skill Domain Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          
          <!-- Frontend Card -->
          <div class="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div class="w-11 h-11 rounded-2xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 dark:text-white">Frontend Development</h3>
            <p class="text-sm text-slate-600 dark:text-slate-400 mt-1 mb-5">
              Accessible, semantic, and responsive interfaces built for distraction-free student learning.
            </p>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-xs">HTML5</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-xs">CSS3</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-xs">Tailwind CSS</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-xs">JavaScript (ES6+)</span>
            </div>
          </div>

          <!-- Backend & Database Card -->
          <div class="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div class="w-11 h-11 rounded-2xl bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-4">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 dark:text-white">Backend &amp; Database</h3>
            <p class="text-sm text-slate-600 dark:text-slate-400 mt-1 mb-5">
              Reliable server-side APIs, authentication, and relational data modeling for high-integrity exam engines.
            </p>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-xs">Node.js</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-xs">Express</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-xs">PostgreSQL</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-xs">SQL Schema Design</span>
            </div>
          </div>

          <!-- Pedagogy & Biology Card -->
          <div class="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div class="w-11 h-11 rounded-2xl bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 dark:text-white">Pedagogy &amp; Curriculum</h3>
            <p class="text-sm text-slate-600 dark:text-slate-400 mt-1 mb-5">
              Science communication, structured instructional sequences, and competency-based evaluation.
            </p>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-xs">5E Instructional Design</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-xs">Biology Instruction</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-xs">Assessment Design</span>
            </div>
          </div>

        </div>

        <!-- Complete Core Stack Pill Bar -->
        <div class="rounded-2xl bg-slate-100/80 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 flex flex-wrap items-center justify-center gap-3">
          <span class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-2">Core Stack:</span>
          <span class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-700 dark:text-orange-300 border border-orange-500/20">HTML5</span>
          <span class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20">CSS3</span>
          <span class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20">Tailwind CSS</span>
          <span class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-yellow-500/10 text-yellow-700 dark:text-yellow-300 border border-yellow-500/20">JavaScript</span>
          <span class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-green-500/10 text-green-700 dark:text-green-300 border border-green-500/20">Node.js</span>
          <span class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20">Express</span>
          <span class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">PostgreSQL</span>
          <span class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">5E Instructional Design</span>
        </div>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- CONTACT SECTION                                                       -->
    <!-- ===================================================================== -->
    <section id="contact" class="py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <!-- Left Contact Details (5 cols) -->
          <div class="lg:col-span-5 space-y-6">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Contact &amp; Collaboration</span>
              <h2 class="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Let's Build Better Learning Experiences
              </h2>
              <p class="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Whether you are looking to collaborate on an EdTech platform, consult on secondary science curriculum design, or discuss academic mentorship, feel free to reach out directly.
              </p>
            </div>

            <!-- Direct Contact Cards -->
            <div class="space-y-4 pt-2">
              <!-- Phone Card -->
              <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <div class="flex items-center gap-3.5">
                  <div class="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div class="text-xs font-medium text-slate-500 dark:text-slate-400">Direct Phone / WhatsApp</div>
                    <a href="tel:+8801337008899" class="text-base font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      +880 1337-008899
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onclick="copyText('+880 1337-008899', this)"
                  class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                >
                  Copy
                </button>
              </div>

              <!-- Website / Platform Card -->
              <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <div class="flex items-center gap-3.5">
                  <div class="w-11 h-11 rounded-xl bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
                    </svg>
                  </div>
                  <div>
                    <div class="text-xs font-medium text-slate-500 dark:text-slate-400">EdTech Platform &amp; Domain</div>
                    <a href="https://effectiveeducationhub.com" target="_blank" rel="noopener noreferrer" class="text-base font-bold text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                      effectiveeducationhub.com
                    </a>
                  </div>
                </div>
                <a
                  href="https://effectiveeducationhub.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                >
                  Visit
                </a>
              </div>
            </div>
          </div>

          <!-- Right Interactive Contact Form (7 cols) -->
          <div class="lg:col-span-7">
            <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
              <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-1">Send a Direct Message</h3>
              <p class="text-sm text-slate-500 dark:text-slate-400 mb-6">Fill out the form below and I will respond promptly.</p>

              <!-- Interactive Status Banner (Hidden by default) -->
              <div id="form-feedback" class="hidden mb-6 p-4 rounded-2xl border text-sm font-medium transition-all" role="alert"></div>

              <form id="contact-form" class="space-y-5" novalidate>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label for="sender-name" class="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      id="sender-name"
                      name="name"
                      required
                      placeholder="e.g., Tanvir Ahmed"
                      class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label for="sender-email" class="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email or Phone *</label>
                    <input
                      type="text"
                      id="sender-email"
                      name="contact"
                      required
                      placeholder="you@example.com or +880..."
                      class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label for="inquiry-topic" class="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Topic of Inquiry</label>
                  <select
                    id="inquiry-topic"
                    name="topic"
                    class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  >
                    <option value="Effective Education Hub / LMS Inquiry">Effective Education Hub / LMS Inquiry</option>
                    <option value="EdTech Full-Stack Web Development">EdTech Full-Stack Web Development</option>
                    <option value="Biology Teaching & Academic Mentorship">Biology Teaching &amp; Academic Mentorship</option>
                    <option value="Curriculum & 5E Lesson Design">Curriculum &amp; 5E Lesson Design</option>
                  </select>
                </div>

                <div>
                  <label for="sender-message" class="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Message *</label>
                  <textarea
                    id="sender-message"
                    name="message"
                    rows="4"
                    required
                    placeholder="Share details about your project, school program, or question..."
                    class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-y"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  id="submit-btn"
                  class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-lg shadow-emerald-600/20 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                >
                  <span>Send Message</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  </main>

  <!-- ===================================================================== -->
  <!-- FOOTER                                                                -->
  <!-- ===================================================================== -->
  <footer class="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-10">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
      <div class="flex items-center gap-2">
        <span class="font-bold text-slate-900 dark:text-white">Mohiuddin</span>
        <span>&bull;</span>
        <span>Biology Educator &amp; EdTech Developer</span>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-6">
        <a href="https://effectiveeducationhub.com" target="_blank" rel="noopener noreferrer" class="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
          effectiveeducationhub.com
        </a>
        <a href="tel:+8801337008899" class="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
          +880 1337-008899
        </a>
      </div>

      <div>
        &copy; <span id="current-year"></span> Mohiuddin. All rights reserved.
      </div>
    </div>
  </footer>

  <!-- ===================================================================== -->
  <!-- INTERACTIVE JAVASCRIPT (Theme Toggle, Mobile Nav, Copy, Form)         -->
  <!-- ===================================================================== -->
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      // 1. Set Dynamic Copyright Year
      const yearEl = document.getElementById('current-year');
      if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
      }

      // 2. Dark / Light Mode Toggle Logic
      const themeToggleBtn = document.getElementById('theme-toggle');
      const darkIcon = document.getElementById('theme-toggle-dark-icon');
      const lightIcon = document.getElementById('theme-toggle-light-icon');

      function updateThemeIcons() {
        const isDark = document.documentElement.classList.contains('dark');
        if (isDark) {
          lightIcon.classList.remove('hidden');
          darkIcon.classList.add('hidden');
        } else {
          darkIcon.classList.remove('hidden');
          lightIcon.classList.add('hidden');
        }
      }

      updateThemeIcons();

      themeToggleBtn.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        const isDark = document.documentElement.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateThemeIcons();
      });

      // 3. Mobile Navigation Toggle
      const mobileMenuBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      const mobileLinks = document.querySelectorAll('.mobile-nav-link');

      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });

      mobileLinks.forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
        });
      });

      // 4. Interactive Contact Form Feedback
      const contactForm = document.getElementById('contact-form');
      const formFeedback = document.getElementById('form-feedback');

      function showFormMessage(message, type) {
        formFeedback.textContent = message;
        formFeedback.classList.remove(
          'hidden',
          'bg-emerald-50',
          'text-emerald-800',
          'border-emerald-200',
          'dark:bg-emerald-950/70',
          'dark:text-emerald-300',
          'dark:border-emerald-800',
          'bg-rose-50',
          'text-rose-800',
          'border-rose-200',
          'dark:bg-rose-950/70',
          'dark:text-rose-300',
          'dark:border-rose-800'
        );

        if (type === 'success') {
          formFeedback.classList.add(
            'bg-emerald-50',
            'text-emerald-800',
            'border-emerald-200',
            'dark:bg-emerald-950/70',
            'dark:text-emerald-300',
            'dark:border-emerald-800'
          );
        } else {
          formFeedback.classList.add(
            'bg-rose-50',
            'text-rose-800',
            'border-rose-200',
            'dark:bg-rose-950/70',
            'dark:text-rose-300',
            'dark:border-rose-800'
          );
        }
      }

      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('sender-name').value.trim();
        const contact = document.getElementById('sender-email').value.trim();
        const topic = document.getElementById('inquiry-topic').value;
        const message = document.getElementById('sender-message').value.trim();

        if (!name || !contact || !message) {
          showFormMessage('Please fill in your name, contact detail, and message before sending.', 'error');
          return;
        }

        showFormMessage(
          `Thank you, ${name}! Your message regarding "${topic}" has been received. Mohiuddin will get back to you at ${contact} shortly.`,
          'success'
        );
        contactForm.reset();
      });
    });

    // 5. Clipboard Helper (using document.execCommand for iframe compatibility)
    function copyText(text, btnElement) {
      const tempInput = document.createElement('input');
      tempInput.value = text;
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand('copy');
        const originalText = btnElement.textContent;
        btnElement.textContent = 'Copied!';
        setTimeout(() => {
          btnElement.textContent = originalText;
        }, 2000);
      } catch (err) {
        console.error('Copy failed', err);
      }
      document.body.removeChild(tempInput);
    }
  </script>
</body>
</html>