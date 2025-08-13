export interface Project {
  id: number;
  name: string;
  title: string;
  description: string;
}

export const projects: Project[] = [
  {
    id: 1,
    name: "Project Alpha",
    title: "AI-Powered Task Management Tool",
    description: "Project Alpha is an intelligent task management application that uses natural language processing to help users organize their to-do lists. It features smart categorization, priority suggestions, and integration with popular calendar apps.\n\nBuilt with React, TypeScript, and a Python backend using FastAPI.",
  },
  {
    id: 2,
    name: "E-commerce Platform",
    title: "Modern Online Storefront",
    description: "A full-featured e-commerce platform with a custom CMS for managing products, orders, and customers. It includes a secure payment gateway integration with Stripe and a responsive design for a seamless experience on all devices.\n\nTech stack: Next.js, GraphQL, PostgreSQL, and Tailwind CSS.",
  },
  {
    id: 3,
    name: "Data Visualization Dashboard",
    title: "Interactive Financial Data Dashboard",
    description: "This project is a web-based dashboard for visualizing complex financial data sets. It features interactive charts, real-time data updates via WebSockets, and customizable reporting tools.\n\nDeveloped using D3.js, React, and Node.js.",
  },
];