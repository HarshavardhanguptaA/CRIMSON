import { ScrollProgress } from '../animations';
import { LightTrails } from '../animations/backgrounds/LightTrails';
import Hero from '../sections/Hero';
import Incident from '../sections/Incident';
import Roster from '../sections/Roster';
import Route from '../sections/Route';
import FieldNotes from '../sections/FieldNotes';
import BuildStatus from '../sections/BuildStatus';
import Threshold from '../sections/Threshold';

export default function Landing({ route }) {
  return <main id="main" className="landing" tabIndex={-1}>
    <LightTrails />
    <ScrollProgress />
    <Hero />
    <Incident route={route} />
    <Roster route={route} />
    <Route />
    <FieldNotes />
    <BuildStatus />
    <Threshold />
  </main>;
}
