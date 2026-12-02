import React from 'react'

function Footer() {
    return (
    <footer className='footer'>
        <div className='footer-container container'>
            <div className="footer-social">
            <a
                href="https://www.linkedin.com/in/mahlet-tesfaye-a4a826288"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
                aria-label="LinkedIn"
            >
            <i className="fa-brands fa-linkedin"></i>
            </a>

            <a
            href="https://github.com/Mahletesfaye"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
                aria-label="GitHub"
            >
                <i className="fa-brands fa-github"></i>
            </a>

            <a
            href="https://www.instagram.com/mahllet_t"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
                aria-label="Instagram"
            >
                <i className="fa-brands fa-instagram"></i>
            </a>
            </div>
            <p className="footer-copyright"> &copy 2024 <span>Mahlet</span>. All rights reserved.
            </p>
            <p className="footer-copyright">Developed by <span>Mahlet Tesfaye</span> </p>
        </div>
    </footer>
    )
}

export default Footer