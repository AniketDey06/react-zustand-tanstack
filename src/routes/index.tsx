import { createFileRoute } from '@tanstack/react-router'
import App from '../App'
import '../App.css'

export const Route = createFileRoute('/')({
  component: App,
})

