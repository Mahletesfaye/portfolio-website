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
                className="home-social-link"
                aria-label="LinkedIn"
            >
            <i className="fa-brands fa-linkedin"></i>
            </a>

            <a
            href="https://github.com/Mahletesfaye"
                target="_blank"
                rel="noreferrer"
                className="home-social-link"
                aria-label="GitHub"
            >
                <i className="fa-brands fa-github"></i>
            </a>

            <a
            href="https://www.instagram.com/mahllet_t"
                target="_blank"
                rel="noreferrer"
                className="home-social-link"
                aria-label="Instagram"
            >
                <i className="fa-brands fa-instagram"></i>
            </a>
            </div>
        </div>
    </footer>
  )
}

export default Footer