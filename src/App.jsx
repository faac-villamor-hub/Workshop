function App() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6 md:py-20">

        {/* Profile Section */}
        <section className="mb-12 flex flex-col items-center gap-6 sm:mb-14 sm:gap-8 md:flex-row md:items-start">
          <img
            src="https://placehold.co/180x180/e2e8f0/334155?text=FV"
            alt="FAITH A. VILLAMOR"
            className="h-[140px] w-[140px] rounded-2xl border-4 border-white object-cover shadow-md dark:border-slate-800 sm:h-[180px] sm:w-[180px]"
          />
          <div className="text-center md:text-left">
            <h1 className="mb-1 text-2xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-[2.5rem]">
              FAITH A. VILLAMOR
            </h1>
            <p className="mb-1 text-base text-slate-500 dark:text-slate-400">Student at SWU</p>
            <p className="mb-5 text-sm font-medium text-emerald-600 dark:text-emerald-400 sm:mb-6">Student</p>
            <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 md:justify-start">
              <a
                href="mailto:faac.villamor.swu@phinmaed.com"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-600 hover:shadow-md sm:px-5 sm:py-2.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-600 hover:shadow-md sm:px-5 sm:py-2.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
              <a
                href="#"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-600 hover:shadow-md sm:px-5 sm:py-2.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <hr className="mb-12 border-slate-200/60 dark:border-slate-800 sm:mb-14" />

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-5">

          {/* Left Column */}
          <div className="space-y-6 sm:space-y-8 md:col-span-3">

            {/* About */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              <SectionTitle title="About" />
              <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                [ADD ABOUT YOURSELF HERE]
              </p>
            </div>

            {/* Experience */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              <SectionTitle title="Experience" />
              <div className="relative border-l-2 border-emerald-200 pl-5 sm:pl-6 dark:border-emerald-800">
                <div className="relative mb-6 last:mb-0">
                  <span className="absolute -left-[29px] top-1 h-2.5 w-2.5 rounded-full border-2 border-emerald-400 bg-white sm:-left-[31px] dark:border-emerald-500 dark:bg-slate-900" />
                  <p className="text-sm text-slate-500 dark:text-slate-400">[ADD YOUR EXPERIENCE HERE]</p>
                </div>
              </div>
            </div>

            {/* Projects */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              <SectionTitle title="Projects" />
              <div className="space-y-6">
                <div>
                  <h3 className="mb-1 text-base font-semibold text-slate-800 dark:text-slate-100">Wildfolks Studio</h3>
                  <p className="mb-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    [ADD DESCRIPTION HERE]
                  </p>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {["HTML", "CSS", "JavaScript"].map((t) => (
                      <span key={t} className="rounded-full bg-emerald-50 px-3 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 text-sm font-medium">
                    <a
                      href="https://github.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-600 transition-colors duration-200 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      GitHub &rarr;
                    </a>
                    <a
                      href="#"
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-600 transition-colors duration-200 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      Live &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6 sm:space-y-8 md:col-span-2">

            {/* Tech Stack */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              <SectionTitle title="Tech Stack" />
              <div className="flex flex-wrap gap-2">
                {["Python", "Java", "Responsive Web Design"].map((tech) => (
                  <span key={tech} className="rounded-full bg-emerald-50 px-3.5 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              <SectionTitle title="Education" />
              <div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-100">BS Information Technology</h3>
                <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">SWU</p>
              </div>
            </div>

            {/* Contact */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              <SectionTitle title="Contact" />
              <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                <li className="flex items-start gap-2.5">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="break-all">faac.villamor.swu@phinmaed.com</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Cebu, Philippines
                </li>
                <li className="flex items-start gap-2.5">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  <span className="break-all">github.com/</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span className="break-all">[ADD YOUR LINKEDIN LINK HERE]</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-xs tracking-wide text-slate-400 dark:text-slate-600 sm:mt-16">
          &copy; {new Date().getFullYear()} FAITH A. VILLAMOR. All rights reserved.
        </footer>
      </div>
    </div>
  )
}

function SectionTitle({ title }) {
  return (
    <div className="mb-5 flex items-center gap-2">
      <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
        {title}
      </h2>
    </div>
  )
}

export default App
