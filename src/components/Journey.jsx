import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const MILESTONES = [
  {
    year: "2023",
    type: "EDUCATION",
    title: "B.Tech CSE Journey Begins",
    subtitle:
      "Started my B.Tech in Computer Science & Engineering and built a strong foundation in programming and computer science.",
    color: "#00d4ff",
  },

  {
    year: "2023",
    type: "PROGRAMMING",
    title: "Started Programming with Java",
    subtitle:
      "Learned Java fundamentals, OOP concepts, problem solving, data structures and object-oriented programming.",
    color: "#f89820",
  },

  {
    year: "2024",
    type: "WEB DEVELOPMENT",
    title: "Entered the JavaScript World",
    subtitle:
      "Started learning JavaScript and explored modern web development, DOM, ES6+, asynchronous programming and APIs.",
    color: "#f7df1e",
  },

  {
    year: "2024",
    type: "FRONTEND",
    title: "React.js Development",
    subtitle:
      "Started building interactive user interfaces with React.js, React Router, Redux Toolkit and Tailwind CSS.",
    color: "#61dafb",
  },

  {
    year: "2025",
    type: "EXPERIENCE",
    title: "React.js Development Internship",
    subtitle:
      "Joined Tecspeak IT Solutions as a React.js Developer Intern and gained hands-on experience working with real-world frontend development.",
    color: "#00ff88",
  },

  {
    year: "2025",
    type: "FULL-STACK",
    title: "MERN Stack Development",
    subtitle:
      "Expanded from frontend development to full-stack engineering with Node.js, Express.js, MongoDB, Mongoose and RESTful APIs.",
    color: "#00d4ff",
  },

  {
    year: "2025",
    type: "COMPUTER SCIENCE",
    title: "Strengthened CS Fundamentals",
    subtitle:
      "Focused on Data Structures, Algorithms, OOP, DBMS, SQL, REST APIs, authentication and software development fundamentals.",
    color: "#7b61ff",
  },

  {
    year: "2025–2026",
    type: "BUILDING",
    title: "Started Building Real Projects",
    subtitle:
      "Applied my skills by developing full-stack applications and solving practical problems using modern web technologies.",
    color: "#00ff88",
  },

  {
    year: "2026",
    type: "PROBLEM SOLVING",
    title: "500+ DSA Problems Solved",
    subtitle:
      "Consistently practiced Data Structures and Algorithms on LeetCode to improve problem-solving and coding skills.",
    color: "#7b61ff",
  },

  {
    year: "2026",
    type: "AI + FULL STACK",
    title: "Building DentAI",
    subtitle:
      "Developing an AI-powered tele-dentistry platform combining React Native, Node.js, MongoDB, FastAPI and YOLOv8.",
    color: "#00d4ff",
  },

  {
    year: "2026",
    type: "FULL-STACK DEVELOPER",
    title: "From Learning to Building",
    subtitle:
      "Combining frontend, backend, databases, APIs, AI integration and problem-solving to build complete software applications.",
    color: "#00ff88",
  },

  
];

export default function Journey() {
  const sectionRef = useRef(null);

  const inView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
  });

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="journey-section"
    >
      <div className="container">

        {/* HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            ease: [0.23, 1, 0.32, 1],
          }}
        >
          <div className="section-eyebrow">
            // the journey
          </div>

          <h2 className="section-title">
            MY DIGITAL ROAD
          </h2>

          <p className="section-description">
            From learning the fundamentals to building full-stack
            and AI-powered applications.
          </p>

          <div className="section-divider" />
        </motion.div>


        {/* TIMELINE */}

        <div className="journey-path">

          {/* Background Line */}

          <div
            className="journey-line"
            aria-hidden="true"
          />

          {/* Animated Progress Line */}

          <motion.div
            className="journey-line-progress"
            initial={{
              height: 0,
            }}
            animate={
              inView
                ? {
                    height: "100%",
                  }
                : {
                    height: 0,
                  }
            }
            transition={{
              duration: 2.5,
              ease: "easeInOut",
            }}
            aria-hidden="true"
          />

          {/* ITEMS */}

          <div className="journey-items">

            {MILESTONES.map((milestone, index) => (
              <JourneyItem
                key={`${milestone.year}-${milestone.title}`}
                milestone={milestone}
                index={index}
              />
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}


function JourneyItem({
  milestone,
  index,
}) {
  const isLeft = index % 2 === 0;

  return (
    <div className="journey-item">

      {/* LEFT CONTENT */}

      {isLeft && (
        <JourneyCard
          milestone={milestone}
          index={index}
          direction="left"
        />
      )}

      {/* CENTER NODE */}

      <div className="journey-node">
        <motion.div
          className="journey-dot"
          style={{
            "--journey-color": milestone.color,
          }}
          initial={{
            scale: 0,
            opacity: 0,
          }}
          whileInView={{
            scale: 1,
            opacity: 1,
          }}
          viewport={{
            once: true,
            amount: 0.7,
          }}
          transition={{
            duration: 0.4,
            delay: 0.1,
          }}
        />

        <div
          className="journey-node-glow"
          style={{
            background: milestone.color,
          }}
        />
      </div>

      {/* RIGHT CONTENT */}

      {!isLeft && (
        <JourneyCard
          milestone={milestone}
          index={index}
          direction="right"
        />
      )}

    </div>
  );
}


function JourneyCard({
  milestone,
  index,
  direction,
}) {
  return (
    <motion.div
      className={`journey-content journey-content-${direction}`}
      initial={{
        opacity: 0,
        x: direction === "left" ? -50 : 50,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
        amount: 0.4,
      }}
      transition={{
        duration: 0.65,
        delay: index * 0.05,
        ease: [0.23, 1, 0.32, 1],
      }}
      style={{
        "--journey-color": milestone.color,
      }}
    >

      {/* YEAR */}

      <div className="journey-year">
        {milestone.year}
      </div>

      {/* TYPE */}

      <div className="journey-type">
        {milestone.type}
      </div>

      {/* TITLE */}

      <h3 className="journey-title">
        {milestone.title}
      </h3>

      {/* DESCRIPTION */}

      <p className="journey-subtitle">
        {milestone.subtitle}
      </p>

      {/* Decorative line */}

      <div className="journey-card-line" />

    </motion.div>
  );
}