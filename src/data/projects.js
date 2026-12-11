import { FaNetworkWired, FaRobot, FaShoppingBag, FaCogs, FaComments } from 'react-icons/fa';

export const projects = [
    {
        id: 1,
        title: "CV Search AI Chatbot (RAG)",
        description: "A Retrieval-Augmented Generation app that answers questions about a pool of CVs, like \"Who has Python experience?\". It retrieves the most relevant CV sections from a vector database and generates an answer with the OpenAI API, with an option to show the sources it used.",
        technologies: [
            "Python",
            "FastAPI",
            "LangChain",
            "OpenAI API",
            "Pinecone",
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
        description: "An ongoing daily challenge where I build a small Python automation each day, practicing the scripts, integrations and workflows that save time on repetitive tasks.",
        technologies: [
            "Python",
            "Automation",
            "Scripting"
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
