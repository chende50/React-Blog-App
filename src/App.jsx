import logo from './logo.svg';
import './App.css';
import BlogPost from './Components/Blog/BlogPost';
import ContactPage from './Components/Contact/ContactPage';
import BlogPostsPage from './Components/Blog/BlogPostsPage';
import { Routes, Route } from 'react-router';
import { ThemeProvider } from './Components/Theme/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path='/' element={<BlogPostsPage/>} />
        <Route path='/contact' element={<ContactPage/>} />
        <Route path='/blogposts' element={<BlogPostsPage/>} />
        <Route path='/blogposts/:post_id' element={<BlogPost/>} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
