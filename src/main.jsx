import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ComponenteUno from './components/ComponenteUno'
import ComponenteDos from './components/ComponenteDos'
import ComponenteTres from './components/ComponenteTres'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='container'>
      <aside className='aside'>
        <ComponenteUno />
      </aside>

      <main className='main'>
        <section className='section-uno'>
          <ComponenteDos />
        </section>

        <section className='section-dos'>
          <ComponenteTres titulo="Titulo 1"/>
          <ComponenteTres titulo="Titulo 2"/>
          <ComponenteTres titulo="Titulo 3"/>
        </section>
        
      </main>
    </div>
  </StrictMode>,
)
