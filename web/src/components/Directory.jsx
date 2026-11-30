import { GlassReflection } from '../animations/interactions/GlassReflection';
import { motion } from 'motion/react';
import { MagicBento } from '../animations';
import { useAnimations } from '../animations/core/motion.config';
import { AgentSigil, StatusMark } from './AgentSigil';
import { Icon } from './BrandArt';

export function Directory({ entries, preview = false }) {
  const enabled = useAnimations();
  const Row = preview ? 'div' : 'a';
  return <MagicBento className={'directory-list' + (preview ? ' directory-preview' : '')} itemKey={entries.map(agent => agent.id).join('|')}>
    {entries.map(agent => (
      <motion.li key={agent.id} layout={enabled && !preview} transition={{ duration: .24 }}>
        <Row className="agent-tile directory-row" href={preview ? undefined : '#/agent/' + agent.id}>
          <GlassReflection />
          <span className="directory-sigil" style={!preview ? { viewTransitionName: 'agent-sigil-' + agent.id } : undefined}>
            <AgentSigil agent={agent} />
          </span>
          <strong className="directory-name">{agent.name}</strong>
          <p className="directory-description">{preview ? agent.domain : agent.scope}</p>
          <StatusMark agent={agent} label />
          {!preview && <Icon className="directory-arrow" name="chevron" />}
        </Row>
      </motion.li>
    ))}
  </MagicBento>;
}
