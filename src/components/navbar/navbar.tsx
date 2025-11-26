import { useLanguagePack } from '../../languages/languageLoader';
import { useLanguage } from '../../context/globalsContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
    const navigate = useNavigate();
    const lang = useLanguagePack();
    const { language,setLanguage } = useLanguage();
    const links = [
        {
            display: lang.navButtonHome || 'Wrong language file', path: '/' ,
            url: '/'
        },
        {
            display: lang.navButtonContact || 'Wrong language file', path: '/contact',
            url: '/contact'
        },
        {
            display: lang.navButtonFormalEducation || 'Wrong language file', path: '/formalEducation',
            url: '/formalEducation'
        },
        {
            display: lang.navButtonExperience || 'Wrong language file', path: '/experience',
            url: '/experience'
        },
        {
            display: lang.navButtonTools || 'Wrong language file', path: '/tools',
            url: '/tools'
        },
        {
            display: lang.navButtonProjects || 'Wrong language file', path: '/projects',
            url: '/projects'
        }
    ]

    return (
        <nav className="navbar navbar-expand-lg bg-light px-4">
            <div className="navbar-brand" role="button" onClick={() => navigate('/')}>
                {lang.navbarTitle || 'Wrong language file'}
            </div>

            <div className="d-flex align-items-center ms-auto gap-3">
                {links.map((link) => 
                    <div
                        className="nav-link"
                        role="button"
                        onClick={() => navigate(link.url)}
                    >
                        {link.display}
                    </div>
                )}
                <div className="dropdown">
                    <button
                        className="btn btn-outline-dark dropdown-toggle"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        {language.toUpperCase()}
                    </button>
                    <ul className="dropdown-menu">
                        <li>
                            <button className="dropdown-item" 
                                    onClick={() => setLanguage("en")}>
                                EN
                            </button>
                        </li>
                        <li>
                            <button className="dropdown-item"
                                    onClick={() => setLanguage("es")}>
                                ES
                            </button>
                        </li>
                    </ul>
                </div>

            </div>
        </nav>
    );
}