import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from '@/pages/Home'

// Future pages — uncomment as you build them:
// import { Sobre }       from '@/pages/Sobre'
// import { Tratamento }  from '@/pages/Tratamento'
// import { Blog }        from '@/pages/Blog'
// import { BlogPost }    from '@/pages/BlogPost'
// import { Admin }       from '@/pages/Admin'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                   element={<Home />} />
        {/* <Route path="/sobre"              element={<Sobre />} /> */}
        {/* <Route path="/tratamentos/:slug"  element={<Tratamento />} /> */}
        {/* <Route path="/blog"               element={<Blog />} /> */}
        {/* <Route path="/blog/:slug"         element={<BlogPost />} /> */}
        {/* <Route path="/admin"              element={<Admin />} /> */}
      </Routes>
    </BrowserRouter>
  )
}
