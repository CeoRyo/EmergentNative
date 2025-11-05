export type AgentConfig = {
  id: string;
  name: string;
  description: string;
};

export const agentRegistry: AgentConfig[] = [
  {
    id: 'default',
    name: 'Default Agent',
    description: 'General-purpose assistant for everyday tasks and questions.',
  },
  {
    id: 'summarizer',
    name: 'Summarizer',
    description: 'Condenses long text into concise summaries.',
  },
  {
    id: 'planner',
    name: 'Planner',
    description: 'Helps break down goals into actionable steps.',
  },
];