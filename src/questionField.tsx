import { useEffect } from 'react';
import { motion, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion';
import './questionField.css';

const POSITIONS = Array.from({ length: 100 }, (_, index) => index * 10 + 5);
const BASELINE = 132;
const SPRING = { stiffness: 90, damping: 25, mass: 1 };

type Lobe = { center: number; width: number; height: number };
type MovingLobe = { [Key in keyof Lobe]: MotionValue<number> };
type Field = { lobes: MovingLobe[]; contribution: MovingLobe };

// Editorial metaphors, not data. Each state uses the same marks and baseline.
const PROFILES = [
  { name: 'relationships', lobes: [{ center: 225, width: 105, height: 76 }, { center: 495, width: 100, height: 52 }, { center: 775, width: 110, height: 94 }], contribution: { center: 620, width: 150, height: 0 } },
  { name: 'contributions', lobes: [{ center: 390, width: 155, height: 96 }, { center: 495, width: 100, height: 0 }, { center: 775, width: 110, height: 0 }], contribution: { center: 610, width: 155, height: 96 } },
  { name: 'collective', lobes: [{ center: 350, width: 135, height: 65 }, { center: 500, width: 140, height: 98 }, { center: 650, width: 135, height: 75 }], contribution: { center: 610, width: 155, height: 0 } },
  { name: 'clusters', lobes: [{ center: 235, width: 48, height: 52 }, { center: 505, width: 62, height: 98 }, { center: 775, width: 48, height: 72 }], contribution: { center: 610, width: 155, height: 0 } },
];

function useFieldSpring(target: number, reducedMotion: boolean | null) {
  const value = useSpring(target, SPRING);
  useEffect(() => {
    if (reducedMotion) value.jump(target);
    else value.set(target);
  }, [target, reducedMotion, value]);
  return value;
}

function useLobe(lobe: Lobe, reducedMotion: boolean | null): MovingLobe {
  return {
    center: useFieldSpring(lobe.center, reducedMotion),
    width: useFieldSpring(lobe.width, reducedMotion),
    height: useFieldSpring(lobe.height, reducedMotion),
  };
}

function sampleLobe(x: number, lobe: MovingLobe) {
  return lobe.height.get() * Math.exp(-Math.pow((x - lobe.center.get()) / lobe.width.get(), 2));
}

function sampleField(x: number, field: Field) {
  return 4 + Math.max(...field.lobes.map(lobe => sampleLobe(x, lobe)));
}

function FieldMark({ x, field, contributionOpacity }: { x: number; field: Field; contributionOpacity: MotionValue<number> }) {
  const top = useTransform(() => BASELINE - sampleField(x, field));
  const contributionTop = useTransform(() => BASELINE - 4 - sampleLobe(x, field.contribution));
  const radius = useTransform(() => 1.2 + Math.max(sampleField(x, field), sampleLobe(x, field.contribution)) / 38);

  return <g>
    <motion.line className="question-field-stem" x1={x} x2={x} y1={top} y2={BASELINE} />
    <motion.line className="question-field-contribution" x1={x + 1.5} x2={x + 1.5} y1={contributionTop} y2={BASELINE} style={{ opacity: contributionOpacity }} />
    <motion.circle cx={x} cy={140} r={radius} />
  </g>;
}

function Relationship({ from, to, field }: { from: MovingLobe; to: MovingLobe; field: Field }) {
  const path = useTransform(() => {
    const x1 = from.center.get();
    const x2 = to.center.get();
    const y1 = BASELINE - sampleField(x1, field);
    const y2 = BASELINE - sampleField(x2, field);
    const arch = Math.max(8, Math.min(y1, y2) - 28);
    return `M${x1} ${y1} C${x1 + (x2 - x1) / 3} ${arch} ${x2 - (x2 - x1) / 3} ${arch} ${x2} ${y2}`;
  });
  return <motion.path className="question-field-connection" d={path} />;
}

function RelationshipNode({ lobe, field }: { lobe: MovingLobe; field: Field }) {
  const top = useTransform(() => BASELINE - sampleField(lobe.center.get(), field));
  return <motion.circle className="question-field-node" cx={lobe.center} cy={top} r={3.2} />;
}

function ContributionTraces({ field }: { field: Field }) {
  const first = useTransform(() => POSITIONS.map((x, i) => `${i ? 'L' : 'M'}${x} ${BASELINE - sampleField(x, field)}`).join(' '));
  const second = useTransform(() => POSITIONS.map((x, i) => `${i ? 'L' : 'M'}${x} ${BASELINE - 4 - sampleLobe(x, field.contribution)}`).join(' '));
  return <>
    <motion.path className="question-field-trace" d={first} />
    <motion.path className="question-field-trace question-field-trace-secondary" d={second} />
  </>;
}

export function QuestionField({ focus }: { focus: number }) {
  const profile = PROFILES[focus] ?? PROFILES[0];
  const reducedMotion = useReducedMotion();
  const first = useLobe(profile.lobes[0], reducedMotion);
  const second = useLobe(profile.lobes[1], reducedMotion);
  const third = useLobe(profile.lobes[2], reducedMotion);
  const contribution = useLobe(profile.contribution, reducedMotion);
  const relationships = useFieldSpring(focus === 0 || focus === 2 ? 1 : 0, reducedMotion);
  const contributions = useFieldSpring(focus === 1 ? 1 : 0, reducedMotion);
  const collective = useFieldSpring(focus === 2 ? 1 : 0, reducedMotion);
  const field = { lobes: [first, second, third], contribution };

  return <svg className="studio-question-field" data-theme={profile.name} viewBox="0 0 1000 155" preserveAspectRatio="none" aria-hidden="true">
    <motion.g style={{ opacity: relationships }}>
      <Relationship from={first} to={second} field={field} />
      <Relationship from={second} to={third} field={field} />
    </motion.g>
    {POSITIONS.map(x => <FieldMark key={x} x={x} field={field} contributionOpacity={contributions} />)}
    <motion.g style={{ opacity: contributions }}><ContributionTraces field={field} /></motion.g>
    <motion.g style={{ opacity: collective }}><Relationship from={first} to={third} field={field} /></motion.g>
    <motion.g style={{ opacity: relationships }}>
      <RelationshipNode lobe={first} field={field} />
      <RelationshipNode lobe={second} field={field} />
      <RelationshipNode lobe={third} field={field} />
    </motion.g>
  </svg>;
}
