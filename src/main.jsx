import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserCard from './Components/UserCard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserCard name="Artpej" role="Cygan" avatarUrl="/path/to/avatar.jpg" isOnline={true} />
    <UserCard name="Doumbia" role="Goat" avatarUrl="/path/to/avatar.jpg" isOnline={true} />
    <UserCard name="Gervinho" role="Inwalida" avatarUrl="/path/to/avatar.jpg" isOnline={false} />
  </StrictMode>,
)
