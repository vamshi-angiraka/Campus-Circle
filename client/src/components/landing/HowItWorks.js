import useInViewReveal from '../../hooks/useInViewReveal';
import { CompassIcon, HandshakeIcon, MessageIcon, UserPlusIcon } from '../icons';

const STEPS = [
  {
    number: '01',
    icon: UserPlusIcon,
    title: 'Create Your Account',
    desc: 'Register using your mobile number and verify your student identity with your college ID.',
  },
  {
    number: '02',
    icon: CompassIcon,
    title: 'Explore Your Campus Marketplace',
    desc: 'Browse textbooks, calculators, electronics, and hostel gear posted by students.',
  },
  {
    number: '03',
    icon: MessageIcon,
    title: 'Connect',
    desc: 'Contact sellers directly through the built-in student communication system.',
  },
  {
    number: '04',
    icon: HandshakeIcon,
    title: 'Buy, Sell, Rent or Exchange',
    desc: 'Meet safely on campus and complete your student-to-student transaction.',
  },
];

export default function HowItWorks() {
  const [ref, inView] = useInViewReveal();
  return (
    <section id="how-it-works" className="cc-section cc-section-alt">
      <div className="cc-container">
        <span className="cc-section-eyebrow">4 Simple Steps</span>
        <h2 className="cc-section-title">How CampusCircle Works</h2>
        <p className="cc-section-subtitle">Trade safely with verified college students in four easy steps.</p>
        <div className="cc-steps-grid" ref={ref}>
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={`cc-step-card${inView ? ' cc-reveal-visible' : ' cc-reveal-hidden'}`}
                style={{ animationDelay: inView ? `${i * 90}ms` : undefined }}
              >
                <div className="cc-step-number">{step.number}</div>
                <div className="cc-step-icon"><Icon /></div>
                <h3 className="cc-step-title">{step.title}</h3>
                <p className="cc-step-desc">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
