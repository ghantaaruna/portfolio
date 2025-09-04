export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Navbar */}
      <header className="flex justify-between items-center p-6 shadow-md bg-white sticky top-0 z-50">
        <h1 className="text-2xl font-bold tracking-wide">Aruna Ganta</h1>
        <nav className="space-x-6 font-medium">
          <a href="#projects" className="hover:text-blue-600 transition">Projects</a><br></br>
          <a href="#skills" className="hover:text-blue-600 transition">Skills</a><br></br>
          <a href="#experience" className="hover:text-blue-600 transition">Experience</a><br></br>
          <a href="#contact" className="hover:text-blue-600 transition">Contact</a><br></br>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">Hi, I'm Aruna </h2>
        <p className="text-lg md:text-2xl max-w-3xl leading-relaxed">
          Experienced <span className="font-semibold">Python Developer</span> and <span className="font-semibold">Full Stack Enthusiast</span> with 14+ years in technology and financial services. Skilled in Django, REST APIs, and modern web design — passionate about building secure, scalable, and user-focused applications.
        </p>
        
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            <div className="p-6">
              <h4 className="font-bold text-xl mb-2"> Web Application</h4>
              <p className="text-gray-600 mb-4">Developed using Python, Django, REST API, and React. Built backend logic, performed functional testing, and managed client requirements.</p>
              
            
          </div>

          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
            
            <div className="p-6">
              <h4 className="font-bold text-xl mb-2">Data Analysis Dashboard</h4>
              <p className="text-gray-600 mb-4">Performed EDA, data cleaning, and visualization using Pandas and NumPy. Backend designed with Django and REST APIs for seamless data exploration.</p>
              
            </div>
          </div>
        </div>
      </section>

      

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 max-w-5xl mx-auto text-center">
        <h3 className="text-4xl font-bold mb-10">🛠️ Technical Skills</h3>
        <div className="flex flex-wrap justify-center gap-4 text-lg">
          <ol>"Python", "Django", "FastAPI", "REST API", "React", "Node.js", "Tailwind CSS", "MySQL", "Pandas", "NumPy", "GitHub", "Figma", "Adobe XD"</ol>

        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 max-w-6xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-14">💼 Professional Experience</h3>
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="font-bold text-xl mb-2">Developer — Creeno Solutions Pvt Ltd</h4>
            <p className="text-gray-600 mb-2">Sep 2024 – Present | Hyderabad</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Designed and developed applications with Django, REST API, React.</li>
              <li>Involved in requirement gathering, client communication, and testing.</li>
              <li>Implemented MVC architecture and optimized data workflows.</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="font-bold text-xl mb-2">Associate Quality Control Specialist — Factset Systems India</h4>
            <p className="text-gray-600 mb-2">May 2011 – Sep 2024 | Hyderabad</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Audited loan data and prepared accuracy reports (weekly, monthly, quarterly).</li>
              <li>Conducted root cause analysis and provided process improvement feedback.</li>
              <li>Led QC RA sessions to improve accuracy and efficiency.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gradient-to-r from-purple-700 to-blue-600 text-white text-center">
        <h3 className="text-4xl font-bold mb-8">📩 Get in Touch</h3>
        <p className="mb-6 text-lg">Interested in working together? Let’s connect!</p>
        <a
          href="mailto:aruna.ganta0@gmail.com"
          className="px-8 py-4 bg-white text-blue-700 font-semibold rounded-xl shadow hover:bg-gray-100 transition"
        >
          aruna.ganta0@gmail.com
        </a>
        <p className="mt-4 text-lg">📱 7032233349</p>
        <div className="mt-6 space-x-6">
          <a href="https://github.com/arunaganta" target="https://github.com/ghantaaruna" rel="noopener noreferrer" className="hover:underline">GitHub</a><br></br>
          <a href="https://www.linkedin.com/in/arunaganta" target="www.linkedin.com/in/ganta-aruna-8870b447" rel="noopener noreferrer" className="hover:underline"> Linkedin </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 bg-white border-t">
        © {new Date().getFullYear()} Aruna Ganta — Built with React & Tailwind CSS.
      </footer>
    </div>
  );
}
