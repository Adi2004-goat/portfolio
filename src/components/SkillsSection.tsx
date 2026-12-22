import { motion } from "framer-motion";

interface SkillCategory {
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  { title: "Programming", skills: ["Python (5 yrs)", "SQL (4 yrs)", "R", "Java", "C", "C++", "MATLAB", "TypeScript", "Git"] },
  { title: "Data Engineering & Cloud", skills: ["ETL Pipelines", "Amazon Redshift", "AWS S3", "AWS Glue", "AWS Athena", "Snowflake", "Azure SQL", "T-SQL", "Hadoop", "Hive", "Spark", "PySpark", "Alteryx", "REST APIs", "Data Warehousing", "Data Validation"] },
  { title: "Machine Learning & AI", skills: ["Scikit-learn", "XGBoost", "LightGBM", "TensorFlow", "PyTorch", "Transformers (Hugging Face)", "LSTM", "NLP", "Deep Learning", "LLM Evaluation", "Feature Engineering", "Model Evaluation"] },
  { title: "Statistics & Forecasting", skills: ["Regression", "Classification", "Time-Series Forecasting", "ARMA", "Econometrics", "Probability Modeling", "Monte Carlo Simulation", "A/B Testing", "Hypothesis Testing", "statsmodels"] },
  { title: "Analytics & BI", skills: ["Tableau (3 yrs)", "Power BI (3 yrs)", "Excel (Advanced)", "Power Query", "PivotTables", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Streamlit", "Google Analytics", "Adobe Analytics", "Domo"] },
  { title: "Developer & Product Tools", skills: ["FastAPI", "LangChain", "Next.js", "React", "MediaPipe", "Jupyter", "VS Code", "Firebase", "Salesforce", "Google Workspace", "Microsoft 365"] },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-container section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Skills & Expertise
        </h2>
        <p className="text-muted-foreground max-w-2xl">
          Data engineering, analytics, machine learning, forecasting, BI and AI product development.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-card rounded-xl p-6 border border-border hover:border-accent/30 transition-all duration-300"
          >
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm bg-secondary text-muted-foreground rounded-md hover:bg-accent/10 hover:text-accent transition-all duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
