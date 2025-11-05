import { useState } from 'react';
import { apiFetch } from '../utils/api';
import { agentRegistry } from '../agents/agentRegistry';

export function usePromptFlow() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedAgent, setSelectedAgent] = useState<string>('default');

  const submitPrompt = async (prompt: string) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const result = await apiFetch('/agent/execute', {
        method: 'POST',
        body: JSON.stringify({ prompt, agent: selectedAgent }),
      });

      setResponse(result.output || 'No response');
    } catch (err: any) {
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    response,
    error,
    selectedAgent,
    setSelectedAgent,
    submitPrompt,
    agentRegistry,
  };
}