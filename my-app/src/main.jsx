import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App.jsx'

import { RouterProvider } from 'react-router-dom'
import {appRouter} from "./routers/Routers"
const root = createRoot(document.getElementById('root'))
root.render(<>
  <RouterProvider router = {appRouter}/>
</>
)
