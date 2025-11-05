import { agentRegistry } from '../agents/agentRegistry';

export function AgentPicker({ selected, onSelect }: {
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <>
      {agentRegistry.map(agent => (
        <Button
          key={agent.id}
          title={agent.name}
          onPress={() => onSelect(agent.id)}
          color={agent.id === selected ? 'blue' : 'gray'}
        />
      ))}
    </>
  );
}