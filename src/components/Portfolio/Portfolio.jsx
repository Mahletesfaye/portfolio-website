
import React from 'react';

function Portfolio() {
    const projects = [
        {
            category: "Web Development",
            title: "Mealio Food Delivery",
            description:
                "A modern food delivery platform featuring restaurant browsing, food categories, shopping cart functionality, and a seamless ordering experience.",
            image: "/src/assets/mealio-Delivery.png",
            github: "https://github.com/Mahletesfaye/Food-Delivery.git",
            demo: "https://mealiofooddelivery.netlify.app/",
            technologies: ["HTML", "CSS", "JavaScript"]
        },
        {
            category: "API Integration",
            title: "Netflix Clone",
            description:
                "A movie streaming interface built with React, featuring dynamic movie and TV show browsing, API integration, and interactive movie previews.",
            image: "/src/assets/Netflix-clone.png",
            github: "https://github.com/Mahletesfaye/Netflix-clone.git",
            demo: "#",
            technologies: ["React", "TMDB API", "CSS"]
        },
        {
            category: "Web Development",
            title: "Amazon Clone",
            description:
                "An e-commerce frontend inspired by Amazon, featuring product categories, navigation, shopping cart interface, and product browsing.",
            image: "/src/assets/amazon-clone.png",
            github: "https://github.com/Mahletesfaye/Amazon-Clone.git",
            demo: "#",
            technologies: ["React", "CSS", "API Integration"]
        },
        {
            category: "Web Development",
            title: "E-commerce Website",
            description:
                "A modern e-commerce platform with product listings, shopping cart functionality, and a streamlined checkout process.",
            image: "/src/assets/e-commerce.png",
            github: "https://github.com/Mahletesfaye/project-mini--e--commerce-website.git",
            demo: "https://mini-e-commerce-website-rho.vercel.app/",
            technologies: ["React", "CSS", "JavaScript"]
        },
        {
            category: "Web Development",
            title: "SHEba Leathers",
            description:"Sheba Leathers is a leather goods brand dedicated to crafting stylish, durable, and high-quality leather products that combine timeless elegance with exceptional craftsmanship.",
            image: "/src/assets/SHEba Leathers.png",
            github: "https://github.com/Mahletesfaye/SHEba_Leathers.git,
            demo: "https://sh-eba-leathers.vercel.app/",
            technologies: ["React", "CSS", "JavaScript"]
        }
    ];

    return (
        <section className="work section" id="portfolio">

            <div className="container">

                <div className="work-heading">
                    <span className="work-subtitle">MY PORTFOLIO</span>
                    <h2 className="section-title">
                        Featured <span>Projects</span>
                    </h2>
                    <p className="work-intro">
                        Explore some of my recent projects, where I
                        turn ideas into functional and creative
                        digital experiences.
                    </p>
                </div>

                <div className="work-filters">
                    <button className="work-filter active-filter">
                        All Projects
                    </button>
                    <button className="work-filter active-filter">
                        upcoming Projects
                    </button>
                </div>

                <div className="work-container">

                    {projects.map((project, index) => (
                        <article className="work-card" key={index}>

                            <div className="work-image-wrapper">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="work-img"
                                />

                                <div className="work-overlay">

    {/* GitHub Source Code */}
    <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="work-preview-link"
    >
        <i className="fa-brands fa-github"></i>
        View Code
    </a>

</div>
                            </div>

                            <div className="work-content">

                                <span className="work-category">
                                    {project.category}
                                </span>

                                <h3 className="work-title">
                                    {project.title}
                                </h3>

                                <p className="work-description">
                                    {project.description}
                                </p>

                                <div className="work-tech">
                                    {project.technologies.map((tech) => (
                                        <span key={tech}>{tech}</span>
                                    ))}
                                </div>

                                {project.demo && (
    <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        className="work-link"
    >
        View Project
        <i className="fa-solid fa-arrow-right"></i>
    </a>
)}

                            </div>
                        </article>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Portfolio;
