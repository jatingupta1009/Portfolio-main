export const myProjects = [
  {
  id: 0,
  title: "MERN Blog Platform",
  description:
    "A full-stack blogging application built with the MERN stack, enabling users to create, read, update, and delete posts with a modern, responsive interface.",
  subDescription: [
    "Developed frontend using React for dynamic and interactive user experience.",
    "Implemented RESTful APIs with Express and Node.js for seamless communication between frontend and backend.",
    "Structured data storage in MongoDB using Mongoose schemas for scalable persistence.",
    "Integrated CRUD operations for blog posts including rich-text editing and post management.",
    "Ensured responsive styling with Tailwind CSS and intuitive UI layouts.",
  ],
  href: "https://github.com/jatingupta1009/mern-blog",
  logo: "",
  tags: [
    {
      id: 1,
      name: "MongoDB",
      path: "/assets/logos/mongodb.svg",
    },
    {
      id: 2,
      name: "Express",
      path: "/assets/logos/express.svg",
    },
    {
      id: 3,
      name: "React",
      path: "/assets/logos/react.svg",
    },
    {
      id: 4,
      name: "Node.js",
      path: "/assets/logos/nodejs.svg",
    },
  ],
},

  {
    id: 1,
    title: "Chatty- Realtime Chat Application",
    description:
      "A real-time chat platform that enables seamless communication between users with features like instant messaging, group chats, and online presence indicators.",
    subDescription: [
      "Developed using Node.js, Express, and Socket.IO for low-latency, real-time communication.",
      "Implemented secure authentication and user management with JWT and bcrypt.",
      "Designed a responsive and modern UI using React and Tailwind CSS.",
      "Added features like typing indicators, read receipts, and group chat support.",
      "Integrated MongoDB for scalable chat history storage and quick retrieval.",
    ],
    href: "https://github.com/jatingupta1009/Chat-Application",
    logo: "",
    tags: [
      {
        id: 1,
        name: "React",
        path: "/assets/logos/react.svg",
      },
      {
        id: 2,
        name: "Node",
        path: "/assets/logos/dotnet.svg",
      },
      {
        id: 3,
        name: "Express",
        path: "/assets/logos/efcore.png",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
  {
  id: 2,
  title: "Spam-Ham Detector",
  description:
    "A machine learning model that classifies text messages as either Spam or Ham (legitimate) using Natural Language Processing techniques.",
  subDescription: [
    "Built and trained a Naive Bayes classifier on a labeled SMS dataset for spam detection.",
    "Preprocessed data with tokenization, stop-word removal, and feature extraction (Bag of Words / TF-IDF).",
    "Achieved high accuracy in classifying messages with scikit-learn pipelines.",
    "Implemented a simple Flask API for real-time message classification.",
    "Created a user-friendly interface to test messages instantly.",
  ],
  href: "https://github.com/jatingupta1009/Spam-Ham-Detector",
  logo: "",
  tags: [
    {
      id: 1,
      name: "Python",
      path: "/assets/logos/python.svg",
    },
    {
      id: 2,
      name: "Scikit-learn",
      path: "/assets/logos/sklearn.svg",
    },
    {
      id: 3,
      name: "Flask",
      path: "/assets/logos/flask.svg",
    },
    {
      id: 4,
      name: "NLP",
      path: "/assets/logos/nlp.svg",
    },
  ],
},

{
  id: 3,
  title: "Plagiarism Detector",
  description:
    "A plagiarism detection system that compares documents using advanced string matching algorithms and machine learning techniques to calculate similarity scores.",
  subDescription: [
    "Implemented Rabin-Karp, KMP, and k-Shingling algorithms for text similarity detection.",
    "Integrated Levenshtein Distance for fine-grained comparison of documents.",
    "Added semantic similarity checks using NLP techniques for improved accuracy.",
    "Built a web-based interface to upload documents and display plagiarism percentage.",
    "Highlighted matched text segments and reported source documents for better insights.",
  ],
  href: "https://github.com/jatingupta1009/Plagiarism-Detector",
  logo: "",
  tags: [
    {
      id: 1,
      name: "Python",
      path: "/assets/logos/python.svg",
    },
    {
      id: 2,
      name: "Flask",
      path: "/assets/logos/flask.svg",
    },
    {
      id: 3,
      name: "NLP",
      path: "/assets/logos/nlp.svg",
    },
    {
      id: 4,
      name: "Algorithms",
      path: "/assets/logos/algorithms.svg",
    },
  ],
},
{
  id: 4,
  title: "Deepfake Detection System",
  description:
    "A deep learning–powered portal capable of detecting deepfakes in audio, video, and image media using cutting-edge neural network models.",
  subDescription: [
    "Developed a unified detection framework leveraging CNNs for image, RNNs/CNNs for audio, and 3D CNNs for video deepfake identification.",
    "Processed multiple modalities (audio, video, image) in a single Flask-based web interface for seamless detection workflows.",
    "Visualized detection results with confidence scores and highlighted manipulated regions for easy understanding.",
    "Managed datasets using metadata tracking and ensured reproducibility with structured data sources.",
    "Deployed a responsive UI using HTML, CSS, and JavaScript for an interactive and user-friendly experience.",
  ],
  href: "https://github.com/jatingupta1009/Deepfake-Detection-System",
  logo: "",
  tags: [
    {
      id: 1,
      name: "Python",
      path: "/assets/logos/python.svg",
    },
    {
      id: 2,
      name: "Deep Learning",
      path: "/assets/logos/deeplearning.svg",
    },
    {
      id: 3,
      name: "Flask",
      path: "/assets/logos/flask.svg",
    },
    {
      id: 4,
      name: "Multimodal",
      path: "/assets/logos/multimodal.svg",
    },
  ],
},
]