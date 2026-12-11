import { FaNetworkWired, FaRobot, FaShoppingBag, FaCogs, FaComments } from 'react-icons/fa';

export const projects = [
    {
        id: 1,
        title: "CV Search AI Chatbot (RAG)",
        description: "A Retrieval-Augmented Generation app that answers questions about a pool of CVs, like \"Who has Python experience?\". It searches a Pinecone vector database for the most relevant CV sections and has an LLM answer only from them, citing the source CV.",
        technologies: [
            "Python",
            "FastAPI",
            "LangChain",
            "Pinecone",
            "LLM (OpenRouter)",
            "Streamlit",
            "Docker"
        ],
        github: "https://github.com/AreenJawabreh/Oppotrain-RagSystem",
        live: "",
        icon: <FaRobot className="text-white text-2xl" />,
        color: "from-[#D9734E] to-[#F4C7A1]",
        category: "AI & Automation",
    },
    {
        id: 2,
        title: "30 Days of Automation",
        description: "A daily Python automation challenge. Highlights: a pharmacy weekly report that merges 3 messy sales files into a formatted Excel report with charts and low-stock alerts, a safe folder organizer, and a flashcards builder using 3 REST APIs.",
        technologies: [
            "Python",
            "pandas",
            "Excel Automation",
            "REST APIs"
        ],
        github: "https://github.com/AreenJawabreh/30-days-of-automation",
        live: "",
        icon: <FaCogs className="text-white text-2xl" />,
        color: "from-indigo-500 to-indigo-300",
        category: "AI & Automation",
        year: "In progress",
    },
    {
        id: 3,
        title: "Business Process Automation (Emakin)",
        description: "Built and automated business processes for Palestine Standards Institution (PSI) on the Emakin low-code platform while working as a Software Developer at Experts Turnkey Solutions.",
        technologies: [
            "Emakin",
            "Low-Code",
            "Workflow Automation",
            "Process Design"
        ],
        github: "",
        live: "",
        icon: <FaCogs className="text-white text-2xl" />,
        color: "from-[#E9A178] to-[#F6D5BD]",
        category: "AI & Automation",
        year: "2024 - 2025",
    },
    {
        id: 4,
        title: "Accessories Store App",
        description: "A web store for phone accessories built with Django, with a product catalog, product images and store pages.",
        technologies: [
            "Python",
            "Django",
            "HTML",
            "CSS"
        ],
        github: "https://github.com/AreenJawabreh/Accessories-App",
        live: "",
        icon: <FaShoppingBag className="text-white text-2xl" />,
        color: "from-[#C25E3B] to-[#EFB894]",
        category: "Web App",
    },
    {
        id: 5,
        title: "Python Chatbot",
        description: "A rule-based chatbot with a web interface built in Streamlit, working fully offline without any external API or LLM.",
        technologies: [
            "Python",
            "Streamlit"
        ],
        github: "https://github.com/AreenJawabreh/Chat_Bot",
        live: "",
        icon: <FaComments className="text-white text-2xl" />,
        color: "from-[#E2B04A] to-[#F5DFA0]",
        category: "AI & Automation",
    },
    {
        id: 6,
        title: "Coretech Telecom & ICT Website",
        description: "A corporate website for a telecommunications and ICT solutions provider specializing in telecom infrastructure, cybersecurity, and AI-driven software development.",
        technologies: [
            "React",
            "JavaScript",
            "Responsive Design",
            "UI/UX Design",
            "Content Architecture"
        ],
        github: "",
        live: "https://www.coretechpal.com",
        icon: <FaNetworkWired className="text-white text-2xl" />,
        color: "from-indigo-600 to-indigo-300",
        category: "Corporate Website",
        year: "2025",
    },
];
