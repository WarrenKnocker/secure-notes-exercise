import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { SecureNotesList } from './frontend/Components/SecureNotesList'


const queryClient = new QueryClient()

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SecureNotesList />
    </QueryClientProvider>
  )
}

export default App

