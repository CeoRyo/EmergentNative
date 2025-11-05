import { usePromptFlow } from '../hooks/usePromptFlow';

export default function PromptScreen() {
  const { submitPrompt, response, loading } = usePromptFlow();

  const handleSend = () => {
    submitPrompt('What is the capital of Italy?');
  };

  return (
    <>
      <Button title="Send Prompt" onPress={handleSend} />
      {loading && <Text>Thinking...</Text>}
      {response && <Text>{response}</Text>}
    </>
  );
}