import './Footer.css';
import { logoFooter, insta, linkedIn, logo18 } from '../../assets';

function Footer () { 
    return (
        <footer className="footer-section">

            <div className='container-full'>

                <ul className='column-1'>

                    <li className='logo-column-1'>
                        <img src={logoFooter} alt=""/>
                    </li>

                    <li className='logo-18'>
                        <img src={logo18} alt="18+" className='logo-18' />
                    </li>

                    <li className='p-column-1-warning'>
                        <p className='p-column-1-warning-text'> 
                            Our website is intended for users aged 18 and over.
                        </p>
                    </li>

                    <li className='mail'>
                        <p className='p-text-mail'>
                            partners@dominatorplay.com
                        </p>
                    </li>

                    <li className='logo-soc-medias'>
                        <img src={linkedIn} alt="LinkedIn" className='linkedIn'/>
                        <img src={insta} alt="Instagram" className='instagram'/>
                    </li>

                </ul>

                <ul className='column-2'>

                    <li className="heading-column-2">
                        <h1 className='h1-column-2'>
                            EXPLORE
                        </h1>
                    </li>
                    

                    <li className="home-li">
                        <a href="/" className='home-a'>Home</a>
                    </li>

                    <li className='games-li'>
                        <a href="/games-a">Our Games</a>
                    </li>

                    <li className='about-us-li'>
                        <a href="/about-us-a">About Us</a>
                    </li>

                    <li className='events-li'>
                        <a href="/events-a">Events</a>
                    </li>

                    <li className='blog-li'>
                        <a href="/games-a">Blog</a>
                    </li>

                    <li className='career-li'>
                        <a href="/careers-a">Blog</a>
                    </li>

                    <li className='contact-us-li'>
                        <a href="/contact-us-a">Blog</a>
                    </li>
                    
                </ul>

                <ul className='column-3'>
                    
                    <li className="heading-column-2">
                        <h1 className='h1-column-2'>
                            LEGAL
                        </h1>
                    </li>

                    <li className="privacy-li">
                        <a href="/" className='privacy-a'>Privacy-police</a>
                    </li>

                    <li className='terms-li'>
                        <a href="/terms-a">Terms of service</a>
                    </li>

                    <li className='compliance-li'>
                        <a href="/compliance-a">Compliance</a>
                    </li>

                    <li className='cookie-li'>
                        <a href="/cookie-a">Cookie Policy</a>
                    </li>

                </ul>
            </div>

            <div className='last'>
                <p className='p-text-last'>
                    2026 © Brand All Rights Reserved
                </p>
            </div>
        </footer>
    );
};

export default Footer;