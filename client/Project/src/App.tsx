// React import not required with the current JSX runtime
import { RouterProvider } from 'react-router-dom'
import { Router } from './routers/router'

function App() {
  return (
    <div>
      <RouterProvider router={Router} />
    </div>
  )
}

export default App
