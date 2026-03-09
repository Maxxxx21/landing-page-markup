import { logo, arrowDown, uk} from '../../assets/index';
import "./NavBar.css"

function NavBar() { 
    
    return (
        <div>

            <header className="header">

                <nav className='nav-bar'>

                    <div className='logo-container'>
                        <img src={logo} alt='DOMINATOR PLAY' className='logo-img'/>
                    </div>

                    <div className="nav-right-side">
                        <ul className='nav-links'>

                            <li><a href='#' className=' nav-link-games'>Games</a></li>
                            <li><a href='#' className='nav-link-about-us'>About Us</a></li>
                            <li className='news'>
                                <a href='#' className='nav-link-news'>News</a>
                                <img src={arrowDown} alt=''/>

                            </li>

                        </ul>

                        <div className='nav-actions'>

                            <div className='choose-lang'>
                                <img src={uk} alt='EN'/>
                                <img src={arrowDown} alt=''/>
                            </div>

                        <button className='btn-client-area'>Client Area</button>

                        </div>

                    </div>
                </nav>

            </header>

        </div>
    )
};

export default NavBar; // не запускается из за css