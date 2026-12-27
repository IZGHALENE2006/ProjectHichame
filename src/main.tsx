import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { prepareInitialPage } from './routes/deferredPages'

function mount() {
  createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  )
}

const initialPage = prepareInitialPage(window.location.pathname)
if (initialPage) void initialPage.then(mount, mount)
else mount()
