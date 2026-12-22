import { motion } from "framer-motion";
import { Github, ExternalLink, LineChart, Shield, Building, Bot, Activity, Trophy } from "lucide-react";

interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  icon: typeof LineChart;
}

const projects: Project[] = [
  { title: "Countersign — AI Vendor-Payment Fraud Prevention", description: "Built at Cal Hacks 13.0 with Aayush Swami, Rafid Tawsif and Tanzid Noor Azad. Countersign blocks invoice/business-email-compromise scams by holding payments to new bank accounts, verifying suppliers through a trusted phone number, and releasing funds only after checks pass. Across 200 scam attempts it sent $0 to scammers vs $471,512 for a regular AI agent, while normal invoices were paid automatically.", techStack: ["Claude", "Apify", "Cartesia", "Twilio", "Capital One Nessie", "AI Agents"], icon: Shield },
  { title: "Lottery Ticket Hypothesis — Neural Network Pruning", description: "Repeatedly pruned the 20% least-important connections of a handwritten-digit neural network, resetting survivors to their original initialization and retraining. Deleted 97.7% of the network while retaining 97.4% accuracy; at one point the trimmed model beat the full model, 98.3% vs 97.2%. Also ran random-start/random-connection controls and tested removing 90% of a pretrained ResNet-18.", techStack: ["Neural Networks", "Model Pruning", "ResNet-18", "Deep Learning", "Model Evaluation"], icon: Bot },
  { title: "U.S. Inflation Forecasting (1990–2025)", description: "Forecast 1- and 3-month-ahead U.S. inflation on 35 years of monthly data, backtested month-by-month over 26 years using only data available at the time, across 2008, COVID-19 and the 2021–23 surge. ARMA produced 16–32% smaller errors than a naive benchmark; Random Forest was no better than ARMA.", techStack: ["ARMA", "Time Series", "Random Forest", "Backtesting", "Econometrics"], icon: LineChart },
  { title: "FIFA World Cup 2026 Probability Forecasting Engine", description: "Engineered Elo, team-form, player-quality, attack, defense and match-context features and evaluated six ML models with time-based validation, selecting calibrated LightGBM at 65% accuracy and 0.78 log loss. Corrected neutral-site bias and ran 100,000 Monte Carlo simulations for advancement and title probabilities.", techStack: ["Python", "LightGBM", "Scikit-learn", "Monte Carlo Simulation"], icon: Trophy },
  { title: "KAIRO — Automated AI Red-Teaming", description: "Built an automated evaluation pipeline that generates adversarial prompts and runs tests in parallel against AI agents using OpenAI, Anthropic, Gemini and webhook integrations. Combined automated validators and LLM judges, then generated structured vulnerability reports with recommended fixes.", techStack: ["Python", "FastAPI", "LangChain", "OpenAI API", "Gemini", "LLM Evaluation"], githubUrl: "https://github.com/Adi2004-goat/Kairo", icon: Bot },
  { title: "ReForm — Real-Time AI Physiotherapy Assistant", description: "Built with Adwait More at Hacklytics 2026. A real-time AI physiotherapy assistant using MediaPipe pose detection to extract body landmarks and analyze exercise posture from live webcam input, with vector-based joint-angle computation, movement-state logic and interactive analytics dashboards.", techStack: ["Next.js", "React", "TypeScript", "MediaPipe", "Recharts", "Zustand"], githubUrl: "https://github.com/Adi2004-goat/Reform", icon: Activity },
  { title: "German Credit Risk Analysis", description: "Prepared 1,000 loan-applicant records in R/tidyverse, addressing 577 missing account-status values and cleaning categorical fields. Evaluated a credit-risk baseline on a 30% test set, uncovered a high-risk borrower detection gap from majority-class bias, and translated it into threshold-tuning and class-weighting recommendations.", techStack: ["R", "tidyverse", "ggplot2", "Credit Risk", "EDA"], icon: Shield },
  { title: "Bitcoin Crash-Risk Detection Using Market Sentiment", description: "Built a market-risk pipeline combining 2,497 daily Bitcoin observations (2019–2026) with the Crypto Fear & Greed Index, engineering lagged returns, rolling volatility, volume, moving-average, sentiment-momentum and market-regime features. Logistic Regression reached 0.663 ROC-AUC and 55% recall, detecting 6 of 11 test-period crashes over 5%.", techStack: ["Python", "Pandas", "Scikit-learn", "XGBoost", "REST APIs"], icon: LineChart },
  { title: "NIFTY 50 Stock Price Forecasting System", description: "Developed an LSTM time-series forecasting pipeline for five NIFTY 50 stocks using Yahoo Finance data and SMA-50, EMA-50, MACD and RSI features. Evaluated with MAPE/RMSE (1.23%–12.21% MAPE across five equities) and built a Streamlit dashboard comparing predicted and actual prices.", techStack: ["Python", "TensorFlow", "LSTM", "Pandas", "yfinance", "Streamlit"], githubUrl: "https://github.com/Adi2004-goat/Stock-Price-Predictor-", icon: LineChart },
  { title: "Savills — DataFest'25 Office Leasing Analysis", description: "Partnered with Savills to analyze U.S. tech leasing trends and identify emerging office markets. Processed data with KNN imputation, enriched it with U.S. Census and labor-market data, and built interactive Power BI dashboards on cost trends, market shifts and predictive insights.", techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Power BI"], icon: Building },
  { title: "Netflix Sales Data Analysis", description: "Class project analyzing Netflix sales data in R, using exploratory analysis and visualization to surface patterns in the data.", techStack: ["R", "EDA", "Data Visualization"], icon: Activity },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-container section-padding bg-secondary/30">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Projects
        </h2>
        <p className="text-muted-foreground max-w-2xl">
          AI safety, fraud prevention, forecasting, credit risk, sports analytics, computer vision and financial modelling — evaluated on whether the decision they drive is safe and useful.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group bg-card rounded-xl p-6 md:p-8 border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
              <project.icon className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {project.title}
            </h3>
            <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-medium bg-secondary text-muted-foreground rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  <Github size={16} />
                  <span>Source Code</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  <ExternalLink size={16} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
