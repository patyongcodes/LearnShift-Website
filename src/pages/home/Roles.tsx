import { ArrowRight, ChalkboardTeacher, MoonStars, Student, UsersThree } from '@phosphor-icons/react';

import { Card } from '../../components/Card/Card';
import { IconChip } from '../../components/Chip/Chip';
import { Paty } from '../../components/Paty/Paty';
import { Section } from '../../components/Section/Section';
import { useT } from '../../i18n/useT';
import { Reveal } from '../../motion/Reveal';

/** Illustrative heatmap levels (0–4), not real data. */
const HEAT = [4, 3, 2, 3, 1, 4, 4, 2, 0, 2, 3, 3, 1, 2, 4, 2, 4, 3, 3, 1];

/** Bento: a tall Students tile beside stacked Parents and Teachers tiles. */
export function Roles() {
  const { t } = useT();
  const r = t.home.roles;
  return (
    <Section id="roles" overline={r.overline} title={r.title}>
      <ul role="list" className="roles">
        <Reveal as="li" index={0} className="roles__student">
          <Card to="/students" className="role role--tall">
            <RoleHead icon={<Student size={22} weight="bold" />} color="var(--role-student)" name={r.student.name} />
            <p className="muted role__body">{r.student.body}</p>
            <div className="role__preview role__preview--student" aria-hidden="true">
              <Paty size={150} pose="idle" />
              <div className="role__timer">
                <span className="role__timer-num">
                  45<small>s</small>
                </span>
                <span className="role__timer-bar">
                  <i />
                </span>
              </div>
            </div>
            <More label={t.common.learnMore} />
          </Card>
        </Reveal>
        <Reveal as="li" index={1}>
          <Card to="/parents" className="role role--wide">
            <div className="role__text">
              <RoleHead icon={<UsersThree size={22} weight="bold" />} color="var(--role-insights)" name={r.guardian.name} />
              <p className="muted role__body">{r.guardian.body}</p>
              <More label={t.common.learnMore} />
            </div>
            <div className="role__preview role__preview--guardian" aria-hidden="true">
              <span className="role__bed">
                <MoonStars size={20} weight="fill" />
                <b>9:30</b> PM
              </span>
              <span className="role__switch">
                <i />
              </span>
            </div>
          </Card>
        </Reveal>
        <Reveal as="li" index={2}>
          <Card to="/teachers" className="role role--wide">
            <div className="role__text">
              <RoleHead icon={<ChalkboardTeacher size={22} weight="bold" />} color="var(--role-learn)" name={r.teacher.name} />
              <p className="muted role__body">{r.teacher.body}</p>
              <More label={t.common.learnMore} />
            </div>
            <div className="role__preview role__preview--teacher" aria-hidden="true">
              <div className="heat">
                {HEAT.map((h, i) => (
                  <i key={i} style={{ background: `var(--heat-${h})` }} />
                ))}
              </div>
            </div>
          </Card>
        </Reveal>
      </ul>
    </Section>
  );
}

function RoleHead({ icon, color, name }: { icon: React.ReactNode; color: string; name: string }) {
  return (
    <div className="role__head">
      <IconChip color={color}>{icon}</IconChip>
      <h3 className="t-title">{name}</h3>
    </div>
  );
}

function More({ label }: { label: string }) {
  return (
    <span className="role__more">
      {label}
      <ArrowRight size={18} weight="bold" aria-hidden="true" />
    </span>
  );
}
