import { GlassReflection } from '../animations/interactions/GlassReflection';
import { AnimatePresence, motion } from 'motion/react';
import { MagicBento } from '../animations';
import { useAnimations } from '../animations/core/motion.config';
import { AgentSigil, StatusMark } from './AgentSigil';
import { Icon } from './BrandArt';

export function Directory({ entries, preview = false }) {
  const enabled = useAnimations();
  return <MagicBento className="directory-list" itemKey={entries.map(agent => agent.id).join('|')}>
    <AnimatePresence initial={false}>
      {entries.map((agent, index) => {
        const content = <><GlassReflection /><span className="directory-sigil" style={!preview ? { viewTransitionName: 'agent-sigil-' + agent.id } : undefined}>
          <AgentSigil agent={agent} /></span>
          <span className="directory-label"><strong>{agent.name}</strong><span>{agent.scope}</span></span>
          <StatusMark agent={agent} label={!preview} /><Icon name="chevron" /></>;
        return <motion.li key={agent.id} layout={enabled && !preview}
          transition={{ duration: .24, delay: enabled && !preview ? index * .04 : 0 }}>
          {preview ? <div className="agent-tile directory-row">{content}</div>
            : <a className="agent-tile directory-row" href={'#/agent/' + agent.id}>{content}</a>}
        </motion.li>;
      })}
    </AnimatePresence>
  </MagicBento>;
}
