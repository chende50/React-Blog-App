import { useTheme } from '../Theme/ThemeContext';
import {Link} from 'react-router-dom';

function Header(){
    const {toggleTheme} = useTheme();
    return(
        <header className='bg-[#a94545]'>
            <div className='flex gap-8 justify-center items-center'>
                <img className='max-w-[10vh] h-auto block' src='/src/Image/CatLogo.png' alt='Logo'/>
                <h1 className='text-white text-2xl'>My Blog</h1>
            </div>
            <nav>
                <ul className='text-white flex flex-row justify-center items-center gap-24 list-none p-5'>
                    <Link to='/blogposts'>Blog Posts</Link>
                    <Link to='/contact'>Contact</Link>
                    <li onClick={toggleTheme}>Toggle Theme</li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;