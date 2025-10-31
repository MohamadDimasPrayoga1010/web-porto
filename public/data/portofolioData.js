import Profile from "../../public/profile.jpeg"
import Coffe from "../../public/coffeshop.png"
import Todo from "../../public/todo.png"

export const portfolioData = {
  profile: {
    name: "Mohamad Dimas Prayoga",
    title: "Full Stack Developer",
    description: "I am a software developer with hands-on experience in building interactive and responsive web applications using React.js, Tailwind CSS, and Redux for efficient state management. I specialize in creating reusable components, implementing routing, and optimizing application performance. With a strong understanding of UI/UX best practices, I ensure seamless user experiences across devices. On the backend, I have experience with Golang, PostgreSQL, and containerization using Docker. I am also skilled in server management and deployment on Linux environments via SSH, ensuring stability and security. One of my key projects, the Coffeeshop Web App, showcases my ability to deliver a complete end-to-end solution integrating frontend, backend, and database systems.",
    image: Profile,
    email: "mohamaddimasprayoga89@gmail.com",
    github: "https://github.com/MohamadDimasPrayoga1010",
    linkedin: "https://www.linkedin.com/in/mohamaddimasprayoga/"
  },
  experiences: [
    {
      id: 1,
      position: "FullStack Web",
      company: "Koda",
      period: "Sep 2025 - Sekarang",
      description: [
        "Built interactive and responsive user interfaces using React.js, Tailwind CSS, and Redux for state management",
        "Developed scalable applications with reusable components, routing, and efficient state handling",
        "Applied UI/UX best practices to improve usability and user experience across devices",
        "Gained hands-on experience with Golang for backend development, PostgreSQL for database management, and containerization using Docker",
        "Managed servers and deployment using Linux and SSH, ensuring stable and secure environments",
        "Created a full project, Coffeeshop Web App, integrating frontend, backend, and database for a complete end-to-end solution"
      ],
      skills: ["React", "Tailwind CSS", "Javascript", "Node.js","Docker", "Linux", "Postgres"]
    },
    {
      id: 2,
      position: "Frontend Web Developer",
      company: "PT. Anugerah Cipta Selaras",
      period: "Oct 2023 - Dec 2023",
      description: [
        "Designing and implementing web-based interface components using HTML, CSS, and JavaScript to enhance user experience",
        "Using frameworks like React to create responsive and dynamic web applications",
        "Conducting interface testing to ensure optimal performance across various devices and browsers and fixing any bugs found",
        "Creating code documentation and implementation guides to facilitate future maintenance"
      ],
      skills: ["React.js", "Redux", "Tailwind CSS", "JavaScript (ES6+)", "UI/UX Design" ,"Responsive Web Design", "User Interface Design", "Interaction Design"]
    },
  ],
  projects: [
    {
      id: 1,
      title: "CoffeShop",
      description: "Developed a full-stack React web application for coffee shop ordering featuring a responsive UI with Tailwind CSS. Built an admin dashboard with Recharts analytics, menu management, and order tracking, integrated Redux Toolkit for efficient state management, and implemented secure authentication using bcryptjs. Added advanced filtering by dietary preferences, a meal scheduling system with nutritional information, and ensured robust data validation and optimal user experience using React Hook Form with Yup.",
      image: Coffe,
      link: "https://coffeeapps.vercel.app/",
      tags: ["React", "Node.js", "Redux", "Tailwind CSS", "Recharts", "Yup"]

    },
    {
      id: 2,
      title: "ToDoList",
      description: "ToDoList is an interactive task management app with drag & drop functionality, helping users organize and track their daily tasks efficiently using HTML, CSS, and JavaScript",
      image: Todo,
      link: "https://todolist-wazwez.vercel.app/",
      tags: ["HTML", "CSS", "Javascript"]
    },
  ]
};