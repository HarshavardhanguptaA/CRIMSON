import { lazy, Suspense } from 'react';
import { MaskReveal, SectionTransition } from '../animations';
const Lab = lazy(() => import('../crimson/CodeFenceLab').then(module => ({ default: module.CodeFenceLab })));

export default function FieldNotes() {
  return <section id="lab" className="section wrap field-notes" tabIndex={-1} data-light="15 20 .45" data-thread-anchor>
    <MaskReveal>See where code goes wrong.</MaskReveal>
    <p className="lead">Educational examples. Nothing is scanned.</p>
    <SectionTransition><Suspense fallback={<div className="lab-pending" role="status">Loading field notes</div>}><Lab /></Suspense></SectionTransition>
  </section>;
}
