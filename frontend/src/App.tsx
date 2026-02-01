import { AppLayout } from './components/layout/AppLayout';
import { InteractionForm } from './features/interaction/InteractionForm';
import { ChatInterface } from './features/chat/ChatInterface';

function App() {
  return (
    <AppLayout
      leftPanel={<InteractionForm />}
      rightPanel={<ChatInterface />}
    />
  );
}

export default App;
