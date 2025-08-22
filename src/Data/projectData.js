import pr_1_img from "../../public/artiumHive.png";
import pr_2_img from "../../public/fitbro.png";
import pr_4_img from "../../public/pomodoro.png";
import pr_5_img from "../../public/portfolio.png";

const projects = [
  {
    id: 1,
    img: pr_1_img,
    name: "Artium Hive",
    desc: `At ArtiumHive, we believe that art is a universal language that transcends boundaries and connects souls. Our mission is to create a vibrant platform where passion meets pixels, and creativity finds its true direction. We are dedicated to supporting local artists from around the world, providing them with a space to showcase their talents and share their unique stories. By bringing together creators and appreciators in one inclusive community, we aim to make art accessible to all and inspire connections that celebrate the beauty of human expression. Join us in this journey to discover, create, and inspire. Together, let&apos;s build a hive of dreams and a shared collection that resonates with art lovers everywhere.`,
    git_link: "https://github.com/Amanrk7/Artium-Hive-Art",
    live_link: "https://artiumhive.art/",
    year: 2025,
    slug: "project-artium-hive",
    bG: "#BBACAF",
  },
  {
    id: 2,
    img: pr_2_img,
    name: "FitBro",
    desc: `Learned the concepts of props. Better ways to efficiently transfer prop between components. Learned about spread operators, using objets. Learned about modal overlays. Implemented local storage to save users data. Integeated react hooks for efficient state management and side effects.`,
    git_link: "https://github.com/Amanrk7/FitBro",
    live_link: "/",
    year: 2025,
    slug: "project-fitbro",
    bG: "#977F6D",
  },
  {
    id: 3,
    img: "/",
    name: "Credit Card Fraud Detection",
    desc: `A Credit Card Faud detection application powered by deep learning algorithms that are Convolutional Neural Network(1D-CNN) & Long Short-Term Memory (LSTM). Conceptualized, designed & trained deep learning model within a past 12 months in an agile team of 2. Displayed performances of CNN & LSTM on 10 prepared datasets. Performance metrics used: accuracy, precision, recall, f1-score & confusion matrix.`,
    git_link: "https://github.com/Amanrk7/Credit-Card-Fraud-Detection",
    live_link: "/",
    year: 2024,
    slug: "project-credit-card-fraud-detection",
    bG: "#C2491D",
  },
  {
    id: 4,
    img: pr_4_img,
    name: "P-Timer App",
    desc: `Simple pomodoro timer to keep track of time. Learned about the concepts such as state management in react i.e using usestate hook. Implemented side effects using useEffect hook. Complete this Pomodoro program if you want to: Boost your productivity and focus, Follow a simple system with guaranteed results, Accomplish more in less time while avoiding burnout, Learn effective time management and workflow techniques, & Become a lifelong master of productivity.`,
    git_link: "https://github.com/Amanrk7/Pomodoro-Timer/tree/main/PTimer",
    live_link: "/",
    year: 2023,
    slug: "project-credit-card-fraud-detection",
    bG: "#B62429",
  },
  {
    id: 5,
    img: pr_5_img,
    name: "Portfolio",
    desc: "This is my portfolio website where I showcase my projects, skills, and experiences. It is built using React and Tailwind CSS, providing a responsive and modern design. The website includes sections for my work, about me, and contact information. It serves as a platform to demonstrate my abilities and connect with potential clients or employers.",
    git_link: "https://github.com/Amanrk7/Aman-RK",
    live_link: "https://amanszinweb.netlify.app/",
    year: 2023,
    slug: "project-portfolio",
    bG: "#88A28D",
  },
  //  {
  //   id: 6,
  //   img: pr_5_img,
  //   name: "Portfolio",
  //   desc: "This is my portfolio website where I showcase my projects, skills, and experiences. It is built using React and Tailwind CSS, providing a responsive and modern design. The website includes sections for my work, about me, and contact information. It serves as a platform to demonstrate my abilities and connect with potential clients or employers.",
  //   git_link: "https://github.com/Amanrk7/Aman-RK",
  //   live_link: "https://amanszinweb.netlify.app/",
  //   year: 2023,
  //   slug: "project-portfolio",
  //   bG: "#2b76ccff",
  // },
];

export { projects };
