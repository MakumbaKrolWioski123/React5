import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserCard from './Components/UserCard.jsx'
import Button from './Components/Button.jsx'
import reactLogo from './assets/react.svg'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserCard name="Artpej" role="Cygan" avatarUrl={reactLogo} isOnline={true} />
    <UserCard name="Doumbia" role="Goat" avatarUrl={reactLogo} isOnline={true} />
    <UserCard name="Gervinho" role="Inwalida" avatarUrl={reactLogo} isOnline={false} />
    <Button label="Primary Button" variant="primary" size='lg' disabled={false} />
    <Button label="Secondary Button" variant="secondary" size="md" disabled={false} />
    <Button label="Danger Button" variant="danger" size="sm" disabled={true} />
  </StrictMode>,
)
