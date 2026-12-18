import AnimatedSection from "../../AnimatedSection";

const projects = [
  {
    id: "adhd-classification",
    badge: "Major Project",
    title: "Multiclass ADHD Classification",
    subtitle:
      "A machine learning project classifying ADHD subtypes using non-questionnaire behavioral features to prevent target leakage, paired with an interactive R Shiny dashboard.",
    description:
      "Trained four-class XGBoost and multinomial logistic regression models with five-fold cross-validation on a stratified 80:20 split of 6,500 records and 13 behavioral predictors. Prioritized macro-F1 scores and confusion matrices for imbalanced multiclass evaluation rather than relying solely on accuracy.",
    technologies: [
      "R",
      "R Shiny",
      "XGBoost",
      "Logistic Regression",
      "Cross-Validation",
      "Machine Learning",
      "Data Visualization",
    ],
    features: [
      "Non-Questionnaire Feature Engineering",
      "Target Leakage Prevention",
      "5-Fold Stratified Cross-Validation",
      "XGBoost & Logistic Regression",
      "Macro-F1 & Confusion Matrix Evaluation",
      "Interactive R Shiny Dashboard",
    ],
    previewTitle: "ADHD Analysis Dashboard",
    previewItems: [
      "📊 Dataset & 13 Predictors",
      "🧠 XGBoost vs Logistic Regression",
      "📈 Macro-F1 & Confusion Matrix",
      "🖥️ Interactive R Shiny View",
    ],
    previewNote: "Project preview (replace with an actual screenshot later)",
    githubUrl: "https://github.com/Sreenidhis03", // Replace with your repo URL
  },
  {
    id: "qpcreator",
    badge: "Minor Project",
    title: "QPcreator",
    subtitle:
      "A web-based MERN Stack application that automates question paper generation using a structured question bank and Bloom's Taxonomy.",
    description:
      "Developed a web-based Automatic Question Paper Generator using the MERN Stack. The system enables teachers to maintain question banks, classify questions using Bloom's Taxonomy, generate balanced question papers automatically, and export them as PDFs. Secure authentication and role-based access help streamline the internal examination process.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MongoDB Atlas",
      "MERN",
      "JWT",
      "Bloom's Taxonomy",
    ],
    features: [
      "Teacher Authentication",
      "Role-Based Access",
      "Question Bank Management",
      "Bloom's Taxonomy Classification",
      "Automatic Question Paper Generation",
      "PDF Export",
    ],
    previewTitle: "QPcreator Dashboard",
    previewItems: [
      "📚 Question Bank",
      "📝 Generate Question Paper",
      "👨‍🏫 Manage Teachers",
      "📄 Export PDF",
    ],
    previewNote: "Project preview (replace with an actual screenshot later)",
    githubUrl: "https://github.com/Sreenidhis03/qpcreator",
  },
];

const Projects = () => {
  return (
    <AnimatedSection>
      <section id="projects" className="py-24 bg-white">
        <div className="container">
          {/* Heading */}
          <div className="text-center mb-20">
            <p className="uppercase tracking-[0.3em] text-orange-500 font-semibold">
              Featured Projects
            </p>

            <h2 className="text-5xl font-bold text-gray-900 mt-4">
              Selected Work
            </h2>

            <p className="max-w-3xl mx-auto mt-6 text-lg text-gray-600 leading-8">
              A collection of projects spanning machine learning, statistical
              modeling, and full-stack web development.
            </p>
          </div>

          {/* Projects List */}
          <div className="space-y-28">
            {projects.map((project, index) => {
              const isReversed = index % 2 !== 0;

              return (
                <div
                  key={project.id}
                  className="grid lg:grid-cols-2 gap-16 items-center"
                >
                  {/* Preview Card */}
                  <div
                    className={`bg-orange-50 border border-orange-200 rounded-3xl p-8 shadow-sm ${
                      isReversed ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
                      <div className="bg-orange-500 px-5 py-3 flex items-center justify-between">
                        <h3 className="text-white font-semibold">
                          {project.previewTitle}
                        </h3>

                        <div className="flex gap-2">
                          <div className="w-3 h-3 rounded-full bg-white"></div>
                          <div className="w-3 h-3 rounded-full bg-white"></div>
                          <div className="w-3 h-3 rounded-full bg-white"></div>
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="space-y-4">
                          {project.previewItems.map((item) => (
                            <div
                              key={item}
                              className="bg-gray-100 rounded-xl px-4 py-3"
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <p className="text-center text-sm text-gray-500 mt-5">
                      {project.previewNote}
                    </p>
                  </div>

                  {/* Details */}
                  <div className={isReversed ? "lg:order-1" : ""}>
                    <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold mb-5">
                      {project.badge}
                    </span>

                    <h3 className="text-4xl font-bold text-gray-900 mb-6">
                      {project.title}
                    </h3>

                    <p className="text-lg text-gray-600 leading-8 mb-8">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-3 mb-10">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-4 py-2 rounded-full bg-gray-100 border border-gray-200 text-gray-700 hover:bg-orange-500 hover:text-white transition"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Features */}
                    <div className="grid sm:grid-cols-2 gap-4 mb-10">
                      {project.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                          <span className="text-orange-500 font-bold">✓</span>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Button */}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition"
                    >
                      View GitHub Repository →
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
};

export default Projects;