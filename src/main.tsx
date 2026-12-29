import './tailwind.css';
import React, { useState, useEffect, useRef, useId } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { ArrowUp, CircleAlert, Info, X, Check, Loader2, Users, Compass, Code2, Building2, Plus, type LucideIcon } from 'lucide-react';
import { submitForm } from './formSubmission';
import { WorkPage } from './work';
import { IndexHome } from './indexHome';
import { PracticePage, ResearchPage, ToolsPage, AboutPage } from './studioPages';
import './indexDesign.css';
import './siteTheme.css';
import './studioTheme.css';
import './editorialTheme.css';
import './interactionPolish.css';
import './visualRefinement.css';
import './workAudit.css';
import './speakingAudit.css';
import './studioAudit.css';
import './workReferences.css';
import './heroStroke.css';
import './reviewTweaks.css';
import './refinement.css';
import './experience.css';
import { AlternativeNavigation, AlternativePractice } from './alternativePages';
import { AlternativeLore } from './alternativeLore';
import { hasNavigated, openRoute, routeHref, routeLocation, startRouting, subscribeRoute } from './navigation';
import { LivingWordmark, SignalLine, useGlow } from './signal';
import { applyPageMetadata, canonicalPath, ROUTE_METADATA } from './metadata';
import { captureVisit, enquiryPayload } from './attribution';
import { ForkLine } from './drawings';
import { PrivacyPage } from './privacy';

const visitAttribution = captureVisit(routeLocation().href, document.referrer, Object.keys(ROUTE_METADATA));
import LogoSvg from './img/quietloudlab_logo_white.svg?react';

// Fathom Analytics
declare global {
  interface Window {
    fathom?: {
      trackEvent: (name: string, opts?: { _value?: number }) => void;
      trackPageview: (opts?: { url?: string; referrer?: string }) => void;
    };
  }
}

const trackEvent = (name: string) => {
  if (window.fathom) {
    window.fathom.trackEvent(name);
  }
};

const trackPageview = () => {
  if (window.fathom) {
    window.fathom.trackPageview();
  }
};

// Fire scroll-depth milestones (25/50/75/100%) once per page load.
// Resets on path change so SPA navigation gets a fresh set of milestones.
const useScrollDepth = (path: string) => {
  useEffect(() => {
    const milestones = [25, 50, 75, 100];
    const reached = new Set<number>();
    let ticking = false;
    const measure = () => {
      ticking = false;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        // Page is too short to scroll meaningfully; record 100% once.
        if (!reached.has(100)) {
          reached.add(100);
          trackEvent('Engagement: Scroll 100%');
        }
        return;
      }
      const pct = Math.round((window.scrollY / docHeight) * 100);
      milestones.forEach((m) => {
        if (pct >= m && !reached.has(m)) {
          reached.add(m);
          trackEvent(`Engagement: Scroll ${m}%`);
        }
      });
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(measure);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    measure();
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);
};

// Fire a one-time event when a section first scrolls into view.
// Wrap any section in <TrackedSection eventName="..."> to opt in.
const TrackedSection = ({
  eventName,
  threshold = 0.3,
  children,
  ...rest
}: {
  eventName: string;
  threshold?: number;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, 'ref'>) => {
  const ref = useRef<HTMLElement | null>(null);
  const fired = useRef(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || fired.current) return;
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired.current) {
          fired.current = true;
          trackEvent(eventName);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [eventName, threshold]);
  return <section ref={ref as React.RefObject<HTMLElement>} {...rest}>{children}</section>;
};

// --- Routing (minimal, dependency-free) ---

const usePath = () => {
  const [path, setPath] = useState(() => routeLocation().pathname);
  useEffect(() => {
    const onChange = () => setPath(routeLocation().pathname);
    window.addEventListener('hashchange', onChange);
    const stop = subscribeRoute(onChange);
    return () => { stop(); window.removeEventListener('hashchange', onChange); };
  }, []);
  return path;
};

const navigateTo = (to: string) => {
  const [, hash] = to.split('#');
  if (to === routeLocation().pathname + routeLocation().search + routeLocation().hash) {
    if (hash) {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'auto' });
    } else {
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    return;
  }
  openRoute(to);
};

const PageLink = ({
  to,
  children,
  className,
  onClick,
  ...rest
}: {
  to: string;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'>) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onClick?.();
    navigateTo(to);
  };
  return (
    <a href={routeHref(to)} onClick={handleClick} className={className} {...rest}>
      {children}
    </a>
  );
};

const SELECTION_COLORS = [
  '#FFD166',
  '#76D7C4',
  '#85B7FF',
  '#C7A6FF',
  '#FF9DC7',
  '#FF9B71',
] as const;

const useColorfulTextSelection = () => {
  useEffect(() => {
    let selectionInProgress = false;
    let keyboardSelectionInProgress = false;
    let lastColorIndex = -1;

    const showNextColor = () => {
      const availableColorCount = lastColorIndex < 0
        ? SELECTION_COLORS.length
        : SELECTION_COLORS.length - 1;
      let nextColorIndex = Math.floor(Math.random() * availableColorCount);

      // Sample from every color except the current one, so consecutive
      // selections can never land on the same background.
      if (lastColorIndex >= 0 && nextColorIndex >= lastColorIndex) {
        nextColorIndex += 1;
      }

      lastColorIndex = nextColorIndex;
      document.documentElement.style.setProperty(
        '--selection-background',
        SELECTION_COLORS[nextColorIndex],
      );
      document.documentElement.style.setProperty('--selection-foreground', '#050505');
    };

    const beginSelection = () => {
      if (selectionInProgress) return;
      selectionInProgress = true;
      showNextColor();
    };

    const handleSelectionChange = () => {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed || selection.toString().length === 0) {
        selectionInProgress = false;
        return;
      }
      beginSelection();
    };

    const handleInputSelection = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
      if (target.selectionStart === target.selectionEnd) {
        selectionInProgress = false;
        return;
      }
      beginSelection();
    };

    const handlePointerDown = () => {
      selectionInProgress = false;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const startsKeyboardSelection = event.key === 'Shift'
        || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'a');
      if (startsKeyboardSelection && !keyboardSelectionInProgress) {
        keyboardSelectionInProgress = true;
        selectionInProgress = false;
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key === 'Shift' || event.key.toLowerCase() === 'a') {
        keyboardSelectionInProgress = false;
      }
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    document.addEventListener('select', handleInputSelection, true);
    document.addEventListener('pointerdown', handlePointerDown, true);
    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('keyup', handleKeyUp, true);

    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange);
      document.removeEventListener('select', handleInputSelection, true);
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('keyup', handleKeyUp, true);
      document.documentElement.style.removeProperty('--selection-background');
      document.documentElement.style.removeProperty('--selection-foreground');
    };
  }, []);
};

const RevealText = ({ children, className = '' }: { children?: React.ReactNode; delay?: number; className?: string }) => <div className={className}>{children}</div>;

const SectionHeader = ({ title, id, rule = true }: { title: string; dark?: boolean; id?: string; rule?: boolean; scatter?: boolean }) => <div className={`speaking-section-heading ${rule ? 'has-rule' : ''}`}><h2 id={id}>{title}</h2></div>;

const LabGrid = ({ children, className = "" }: { children?: React.ReactNode, className?: string }) => (
  <div className={`grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-8 ${className}`}>
    {children}
  </div>
);

const TimeDisplay = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const dalTime = new Date().toLocaleTimeString('en-US', {
        timeZone: 'America/Chicago',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      setTime(dalTime);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center space-x-2 font-mono text-sm text-gray-600" aria-label="Current time in Dallas">
      <div className="w-2 h-2 rounded-full bg-lab-accent animate-pulse" aria-hidden="true" />
      <span>DAL {time}</span>
    </div>
  );
};

const Logo = ({ className, dark = false }: { className?: string, dark?: boolean }) => (
  <LogoSvg className={`${className} ${dark ? 'text-lab-black' : 'text-lab-white'}`} />
);

// --- Shape System ---
// Library of organic SVG clip-path shapes. Each shape is a normalized
// objectBoundingBox path (coordinates 0-1) so the same definition scales
// to any container size. Apply via the `shape` prop on ImagePlaceholder,
// the <Shaped> wrapper, or directly: style={{ clipPath: 'url(#qll-shape-cookie)' }}.

const polarShape = (
  radiusFn: (theta: number) => number,
  segments = 144,
) => {
  const points: string[] = [];
  for (let i = 0; i < segments; i++) {
    const t = (i / segments) * Math.PI * 2;
    const r = radiusFn(t);
    const x = (0.5 + r * Math.cos(t)).toFixed(4);
    const y = (0.5 + r * Math.sin(t)).toFixed(4);
    points.push(`${x},${y}`);
  }
  return `M ${points[0]} ${points.slice(1).map((p) => `L ${p}`).join(' ')} Z`;
};

const SHAPES = {
  circle:  'M 0.5,0 A 0.5,0.5 0 1,1 0.5,1 A 0.5,0.5 0 1,1 0.5,0 Z',
  soft:    'M 0.2,0 L 0.8,0 C 0.91,0 1,0.09 1,0.2 L 1,0.8 C 1,0.91 0.91,1 0.8,1 L 0.2,1 C 0.09,1 0,0.91 0,0.8 L 0,0.2 C 0,0.09 0.09,0 0.2,0 Z',
  softer:  'M 0.4,0 L 0.6,0 C 0.82,0 1,0.18 1,0.4 L 1,0.6 C 1,0.82 0.82,1 0.6,1 L 0.4,1 C 0.18,1 0,0.82 0,0.6 L 0,0.4 C 0,0.18 0.18,0 0.4,0 Z',
  pill:    'M 0.25,0 L 0.75,0 A 0.25,0.5 0 0,1 0.75,1 L 0.25,1 A 0.25,0.5 0 0,1 0.25,0 Z',
  arch:    'M 0,1 L 0,0.5 C 0,0.22 0.22,0 0.5,0 C 0.78,0 1,0.22 1,0.5 L 1,1 Z',
  diamond: 'M 0.5,0 L 1,0.5 L 0.5,1 L 0,0.5 Z',
  cookie:  polarShape((t) => 0.45 + 0.05 * Math.cos(8 * t)),
  flower:  polarShape((t) => 0.42 + 0.08 * Math.cos(6 * t)),
  clover:  polarShape((t) => 0.4 + 0.1 * Math.cos(4 * t + Math.PI / 4)),
  pebble:  polarShape((t) => 0.44 + 0.04 * Math.cos(3 * t + 0.5) + 0.02 * Math.sin(2 * t)),
} as const;

type ShapeName = keyof typeof SHAPES;

const ImagePlaceholder = ({ aspectRatio = '1 / 1', description, className = '', media }: { aspectRatio?: string; description: string; className?: string; radius?: string; shape?: ShapeName; index?: string; media?: string }) => (
  <div className={`speaking-media ${/diagram|atlas/i.test(description) ? 'is-diagram' : ''} ${className}`} style={{ aspectRatio }}>
    {media ? /\.(webm|mp4)$/i.test(media) ? <video src={media} aria-label={description} autoPlay muted loop playsInline /> : <img src={media} alt={description} loading="lazy" /> : <p>{description}</p>}
  </div>
);

// --- Sticky Phase Showcase ---

const AccentTag = ({ children }: { children?: React.ReactNode }) => (
  <span className="inline-block bg-lab-accent/20 text-lab-accent px-2 py-1 text-xs font-mono uppercase tracking-widest">
    {children}
  </span>
);

// --- What we do: editorial index ---

const HomeLink = ({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) => (
  <a href={href} onClick={onClick} className="inline-block font-mono text-sm underline underline-offset-4 decoration-lab-black/30 hover:text-lab-accent hover:decoration-lab-accent transition-colors">{children}</a>
);

// --- Forms ---

type ContactIntent = {
  text: string;
  id: number;
};

const ContactForm = ({ contactIntent }: { contactIntent: ContactIntent | null }) => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'rejected'>('idle');
  const submittingRef = useRef(false);
  const [message, setMessage] = useState('');
  const field = useGlow<HTMLSpanElement>({ host: 'form', reach: 200, ghost: true });
  const formId = useId();
  const [leadId] = useState(() => crypto.randomUUID());

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;
    if (!e.currentTarget.checkValidity()) {
      // Each field announces its own message; focus goes to the first that needs attention.
      e.currentTarget.querySelectorAll<HTMLInputElement>('input[required]').forEach(input => input.dispatchEvent(new CustomEvent('check')));
      e.currentTarget.querySelector<HTMLInputElement>('input:invalid')?.focus();
      return;
    }
    submittingRef.current = true;
    setStatus('submitting');

    const formData = new FormData(e.currentTarget);
    const data = enquiryPayload({
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      message: message,
      context: contactIntent?.text || 'Direct enquiry',
      lead_id: leadId,
      enquiry_page: canonicalPath(routeLocation().pathname),
    }, visitAttribution, formData.get('include_visit') === 'yes');

    const result = await submitForm('https://submit-form.com/zJR7lYKAh', data, formData);
    submittingRef.current = false;
    setStatus(result);
    if (result === 'success') {
      setMessage('');
      trackEvent('Contact Form Submitted');
    }
  };

  if (status === 'success') {
    return (
      <div role="alert" className="enquiry-sent"><span className="enquiry-sent-light" aria-hidden="true" /><h3>Message received</h3><p>Thanks for getting in touch. Brandon will reply to your email.</p></div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="index-form enquiry-form" noValidate style={{ '--swell': Math.min(1, message.length / 300) } as React.CSSProperties}>
      <span ref={field} className="enquiry-field" aria-hidden="true" />
      <FormHoneypot />
      <div className="enquiry-message">
        <label htmlFor={`${formId}-message`}>What would you like to work on?</label>
        <textarea name="message" id={`${formId}-message`} rows={3} value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you’re developing, what you’re trying to figure out and where existing approaches are falling short." />
        <span className="enquiry-line" aria-hidden="true" />
      </div>
      <div className="enquiry-details">
        <CheckedField id={`${formId}-name`} name="name" label="Name *" placeholder="Your name" autoComplete="name" />
        <CheckedField id={`${formId}-email`} name="email" type="email" label="Email *" placeholder="your.email@example.com" autoComplete="email" />
      </div>
      <VisitDetailsChoice id={`${formId}-visit`} />
      <div className="enquiry-actions"><button type="submit" disabled={status === 'submitting'} className="studio-action enquiry-submit">
        {status === 'submitting' ? <><Loader2 size={14} className="animate-spin" aria-hidden="true" /> Sending...</> : 'Send message'}
      </button></div>
      {(status === 'error' || status === 'rejected') && (
        <p role="alert" className="field-error"><CircleAlert size={14} aria-hidden="true" />{status === 'rejected' ? 'Your message could not be accepted. Please email brandon@quietloudlab.com instead.' : 'Your message was not confirmed. Please try again or email brandon@quietloudlab.com.'}</p>
      )}
    </form>
  );
};

const CheckedField = ({ id, name, label, type = 'text', ...rest }: { id: string; name: string; label: string; type?: string; placeholder: string; autoComplete: string }) => {
  const [error, setError] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const check = () => { const { validity } = input.current!; setError(validity.valueMissing ? `Please add your ${name}.` : validity.typeMismatch ? 'Please check this email address.' : ''); };
  useEffect(() => { const node = input.current!; node.addEventListener('check', check); return () => node.removeEventListener('check', check); }, []);
  return <div className="checked-field" data-invalid={!!error}>
    <label htmlFor={id}>{label}</label>
    <input ref={input} id={id} name={name} type={type} required aria-required="true" aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} onBlur={check} onChange={() => { if (error) check(); }} {...rest} />
    {error && <p id={`${id}-error`} className="field-error"><CircleAlert size={14} aria-hidden="true" />{error}</p>}
  </div>;
};

// The words match what captureVisit() collects in attribution.ts; keep the two in step.
const VisitDetailsChoice = ({ id }: { id: string }) => {
  const box = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const outside = (event: globalThis.PointerEvent) => { if (!box.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  return <div className="studio-form-notice">
    <label htmlFor={id}><input id={id} type="checkbox" name="include_visit" value="yes" /><span>Include visit details to help us understand how you found us.</span></label>
    <span ref={box} className="visit-tip" onPointerEnter={event => { if (event.pointerType === 'mouse') setOpen(true); }} onPointerLeave={event => { if (event.pointerType === 'mouse') setOpen(false); }}>
      <button type="button" aria-label="What visit details include" aria-describedby={`${id}-tip`} onClick={() => setOpen(true)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}
        onKeyDown={event => { if (event.key === 'Escape' && open) { event.preventDefault(); event.stopPropagation(); setOpen(false); } }}><Info size={15} strokeWidth={1.75} aria-hidden="true" /></button>
      <span id={`${id}-tip`} role="tooltip" data-open={open}>The first page you opened, the site you came from, when you arrived and any campaign labels in the link you followed.</span>
    </span>
  </div>;
};

// Hidden from keyboard users and screen readers; discourage browser autofill.
// Keep it in FormData so the JSON payload actually reaches Formspark's check.
const FormHoneypot = () => (
  <div style={{ display: 'none' }} aria-hidden="true">
    <label>Leave this field empty<input type="text" name="_honeypot" tabIndex={-1} autoComplete="off" /></label>
  </div>
);

const NewsletterForm = () => {
  const formId = useId();
  const [leadId] = useState(() => crypto.randomUUID());
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'rejected'>('idle');
  const submittingRef = useRef(false);
  const [error, setError] = useState('');
  const check = (input: HTMLInputElement) => {
    setError(input.validity.valueMissing ? 'Please add your email.' : input.validity.typeMismatch ? 'Please check this email address.' : '');
    if (!input.validity.valid) input.focus();
    return input.validity.valid;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;
    if (!check(e.currentTarget.elements.namedItem('email') as HTMLInputElement)) return;
    submittingRef.current = true;
    setStatus('submitting');

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;

    const data = enquiryPayload({ email, context: 'The Dispatch signup', lead_id: leadId, enquiry_page: canonicalPath(routeLocation().pathname) }, visitAttribution, formData.get('include_visit') === 'yes');
    const result = await submitForm('https://submit-form.com/buMSWec82', data, formData);
    submittingRef.current = false;
    setStatus(result);
    if (result === 'success') trackEvent('Newsletter Subscribed');
  };

  if (status === 'success') {
    return (
      <div role="status" className="text-sm font-mono text-lab-accent flex items-center gap-2">
        <Check size={14} aria-hidden="true" /> Signup received. Thank you.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="index-newsletter flex flex-col gap-2" data-invalid={!!error} noValidate>
      <FormHoneypot />
      <label htmlFor={`${formId}-newsletter-email`} className="font-mono text-xs uppercase tracking-widest text-gray-600 text-center">Sign up for the quietloudlab newsletter</label>
      <div className="flex gap-0">
        <input
          type="email"
          name="email"
          id={`${formId}-newsletter-email`}
          required
          aria-required="true"
          aria-invalid={!!error}
          aria-describedby={error ? `${formId}-newsletter-error` : undefined}
          onChange={event => { if (error) check(event.currentTarget); }}
          placeholder="Email address"
          className="bg-white border border-lab-black/10 border-r-0 rounded-l-sm p-2 text-sm text-lab-black placeholder-gray-400 focus:border-lab-accent focus:outline-none transition-colors w-full"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          disabled={status === 'submitting'}
          className="bg-lab-black/10 hover:bg-lab-accent border border-lab-black/10 border-l-0 rounded-r-sm px-4 text-gray-700 hover:text-white transition-colors disabled:opacity-50 focus:ring-2 focus:ring-lab-accent focus:ring-offset-2 focus:ring-offset-white"
        >
          {status === 'submitting' ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : <span>Subscribe</span>}
        </button>
      </div>
      {error && <p id={`${formId}-newsletter-error`} role="alert" className="field-error"><CircleAlert size={14} aria-hidden="true" />{error}</p>}
      <VisitDetailsChoice id={`${formId}-visit`} />
      {(status === 'error' || status === 'rejected') && <p role="alert" className="text-red-600 font-mono text-xs">{status === 'rejected' ? 'Your subscription could not be accepted. Please email brandon@quietloudlab.com for help.' : 'Your subscription was not confirmed. Please try again.'}</p>}
    </form>
  );
};

// --- Sections ---

/* The bar takes the tone of whatever is beneath it, so it never sits as a white strip on a dark chapter. */
const DARK_CHAPTERS = '#main-content .studio-band, .index-footer';
const useNavTone = (path: string) => {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = 30;
      setDark([...document.querySelectorAll(DARK_CHAPTERS)].some(element => {
        const { top, bottom } = element.getBoundingClientRect();
        // The opening chapter starts just below the bar; treat it as already underneath.
        return top <= (window.scrollY < 4 ? 64 : line) && bottom > line;
      }));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    schedule();
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
  }, [path]);
  return dark;
};

/* The bar steps aside while reading down and returns on the way up. */
const useNavBar = () => {
  const [bar, setBar] = useState({ hidden: false, raised: false });
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, step = y - last;
      last = y;
      travel = Math.sign(step) === Math.sign(travel) ? travel + step : step;
      setBar(current => {
        const hidden = y < 120 ? false : travel > 24 ? true : travel < -12 ? false : current.hidden;
        const raised = y > 8;
        return hidden === current.hidden && raised === current.raised ? current : { hidden, raised };
      });
    };
    const reveal = (event: FocusEvent) => { if ((event.target as Element).closest?.('.index-nav')) setBar(current => ({ ...current, hidden: false })); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('focusin', reveal);
    return () => { window.removeEventListener('scroll', onScroll); document.removeEventListener('focusin', reveal); };
  }, []);
  return bar;
};

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    const outside = (event: PointerEvent) => { if (!nav.current?.contains(event.target as Node)) setIsOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setIsOpen(false); toggle.current?.focus(); } };
    document.addEventListener('pointerdown', outside); document.addEventListener('keydown', escape);
    document.documentElement.classList.add('menu-open');
    return () => { document.documentElement.classList.remove('menu-open'); document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [isOpen]);
  const path = usePath();
  const dark = useNavTone(path);
  const bar = useNavBar();
  const items = [['Work', '/work'], ['Practice', '/practice'], ['Workshops', '/speaking'], ['Research', '/research'], ['Open work', '/tools'], ['About', '/about']];
  return <nav className="index-nav" data-tone={dark || isOpen ? 'dark' : 'light'} data-hidden={bar.hidden && !isOpen} data-raised={bar.raised} data-open={isOpen} aria-label="Main" ref={nav}>
    <div className="index-nav-inner"><div className="index-brand"><PageLink to="/" aria-label="quietloudlab home" onClick={() => setIsOpen(false)}><Logo dark /></PageLink></div>
      <div className="studio-desktop-nav">{items.map(([label, to]) => <PageLink key={to} to={to} aria-current={path.startsWith(to) ? 'page' : undefined}>{label}</PageLink>)}</div>
      <PageLink to="/contact" className="studio-nav-contact" onClick={() => setIsOpen(false)}>Work with us</PageLink>
      <button type="button" ref={toggle} className="index-menu-button" aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen} aria-controls="index-menu" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X size={20} /> : <span>Menu</span>}</button>
    </div>
    <div id="index-menu" className="index-menu" data-open={isOpen} inert={!isOpen}>{[...items, ['Contact', '/contact']].map(([label, to], i) => <PageLink key={to} to={to} style={{ '--i': i } as React.CSSProperties} aria-current={path === to ? 'page' : undefined} onClick={() => setIsOpen(false)}>{label}</PageLink>)}<TimeDisplay /></div>
  </nav>;
};

// cal.com inline booking. Adjust CAL_LINK to the event you want embedded.
const CAL_LINK = 'quietloudlab/chat';
const CAL_NS = 'contact';

// Bootstrap the official cal.com embed loader exactly once.
const ensureCalLoaded = () => {
  const w = window as unknown as { Cal?: ReturnType<typeof Object> & { ns?: Record<string, (...a: unknown[]) => void> } } & Record<string, unknown>;
  if (w.Cal) return w.Cal as unknown as { (...a: unknown[]): void; ns: Record<string, (...a: unknown[]) => void> };
  /* eslint-disable */
  (function (C: any, A: string, L: string) {
    let p = function (a: any, ar: any) { a.q.push(ar); };
    let d = C.document;
    C.Cal = C.Cal || function () {
      let cal = C.Cal; let ar = arguments;
      if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true; }
      if (ar[0] === L) {
        const api: any = function () { p(api, arguments); };
        const namespace = ar[1];
        api.q = api.q || [];
        if (typeof namespace === 'string') { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ['initNamespace', namespace]); }
        else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, 'https://app.cal.com/embed/embed.js', 'init');
  /* eslint-enable */
  return (window as any).Cal as { (...a: unknown[]): void; ns: Record<string, (...a: unknown[]) => void> };
};

const CalBooking = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const Cal = ensureCalLoaded();
    Cal('init', CAL_NS, { origin: 'https://cal.com' });
    Cal.ns[CAL_NS]('inline', {
      elementOrSelector: ref.current,
      calLink: CAL_LINK,
      layout: 'month_view',
      config: { layout: 'month_view' },
    });
    Cal.ns[CAL_NS]('ui', {
      theme: 'light',
      hideEventTypeDetails: false,
      layout: 'month_view',
      cssVarsPerTheme: { light: { 'cal-brand': '#333333' }, dark: { 'cal-brand': '#333333' } },
    });
  }, []);
  // Cal's month_view renders very tall (calendar + time list stacked); cap it
  // to a fixed window and scroll inside so it doesn't balloon the section.
  return (
    <div className="w-full overflow-y-auto rounded-lg bg-transparent">
      <div ref={ref} className="w-full" />
    </div>
  );
};

const ContactDialog = ({ mode, onMode, contactIntent }: { mode: 'call' | 'message' | null; onMode: (mode: 'call' | 'message' | null) => void; contactIntent: ContactIntent | null }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const isOpen = mode !== null;
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);
  return <dialog ref={ref} onClose={() => onMode(null)} onCancel={() => onMode(null)} aria-labelledby="enquiry-heading" className="index-dialog w-[calc(100%-2rem)] max-w-2xl max-h-[90dvh] m-auto bg-lab-white text-lab-black p-0 border border-lab-black/20 backdrop:bg-black/50">
    <div className="enquiry-sheet">
      <div className="studio-dialog-heading"><h2 id="enquiry-heading" className="text-3xl font-sans tracking-tight">What are you exploring?</h2><button type="button" onClick={() => onMode(null)} aria-label="Close enquiry" className="studio-dialog-close"><X size={22} aria-hidden="true" /></button></div>
      {contactIntent ? <p className="enquiry-context">{contactIntent.text}</p> : <p className="enquiry-context">Have a difficult interaction problem, an emerging technological capability or a product opportunity you’d like to explore?</p>}
      <div className="enquiry-modes" role="group" aria-label="Choose how to get in touch">{(['message', 'call'] as const).map(item => <button type="button" key={item} aria-pressed={mode === item} onClick={() => onMode(item)}>{item === 'message' ? "Send a message" : 'Book a conversation'}</button>)}</div>
      <div hidden={mode !== 'message'}><ContactForm contactIntent={contactIntent} /></div>
      {mode === 'call' && <div><CalBooking /><p className="mt-5"><HomeLink href="https://cal.com/quietloudlab/chat">Open the booking page</HomeLink></p></div>}
    </div>
  </dialog>;
};

const Contact = ({ onEnquire }: { onEnquire: (mode: 'call' | 'message') => void }) => {
  const field = useGlow<HTMLDivElement>({ host: 'section', reach: 1, ghost: true });
  return <section id="contact" className="index-contact studio-band closing" aria-labelledby="contact-heading"><div ref={field} className="closing-field" aria-hidden="true" /><h2 id="contact-heading">What are you exploring?</h2><div><p>Have a difficult interaction problem, an emerging technological capability or a product opportunity you’d like to explore?</p><div className="studio-links"><button type="button" className="studio-action" onClick={() => onEnquire('message')}>Send a message</button><button type="button" onClick={() => onEnquire('call')}>Book a conversation</button></div></div></section>;
};

const Footer = () => <footer className="index-footer"><div className="studio-footer-top"><div className="studio-footer-contact"><div>Contact:<br /><a href="mailto:hello@quietloudlab.com">hello@quietloudlab.com</a></div><span>Designed in Dallas</span></div><div className="studio-footer-links"><div>{[['Work', '/work'], ['Practice', '/practice'], ['Research', '/research'], ['About', '/about']].map(([label, to]) => <PageLink key={to} to={to}>{label}</PageLink>)}</div><div><PageLink to="/tools">Open work</PageLink><PageLink to="/speaking">Talks & workshops</PageLink><PageLink to="/contact">Contact</PageLink><PageLink to="/privacy">Privacy</PageLink></div><div><a href="https://www.linkedin.com/company/quietloudlab">LinkedIn</a><a href="https://github.com/quietloudlab">GitHub</a><a href="mailto:hello@quietloudlab.com">Email</a></div></div><div className="studio-footer-newsletter"><NewsletterForm /></div></div><LivingWordmark><LogoSvg className="index-footer-wordmark" aria-hidden="true" /></LivingWordmark><div className="index-footer-bottom"><span>© 2026 quietloudlab</span><button type="button" className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>Back to top <ArrowUp size={13} aria-hidden="true" /></button></div></footer>;

// --- Speaking: shared primitives ---

type StatusTone = 'confirmed' | 'pending';

const SpeakingStatusBadge = ({ label, tone }: { label: string; tone: StatusTone }) => <span className={`speaking-status ${tone === 'pending' ? 'is-pending' : ''}`}>{label}</span>;

const SpeakingBackLink = () => <PageLink to="/speaking" className="index-text-link">Talks & workshops</PageLink>;

const DetailSectionHeader = ({ id, title, kicker, showRule = true }: { id?: string; title: string; kicker?: string; showRule?: boolean }) => <div className={`speaking-section-heading ${showRule ? 'has-rule' : ''}`}><h2 id={id}>{title}</h2>{kicker && <p>{kicker}</p>}</div>;

// --- Speaking: hub data ---

type SpeakingCard = {
  id: string;
  sortDate: string;
  formatTag: string;
  title: string;
  date: string;
  location: string;
  venue?: string;
  summary: string;
  href: string;
  status?: { label: string; tone: StatusTone };
};

const UPCOMING_CARDS: SpeakingCard[] = [
  {
    id: 'ai-as-design-material-online-2026',
    sortDate: '2026-12-16',
    formatTag: 'Online Workshop · Zoom',
    title: 'AI as a Design Material',
    date: 'Wed, Dec 16, 2026 · 10:00 AM – 1:00 PM CST',
    location: 'Online',
    venue: 'Zoom',
    summary: "In this three-hour online workshop, we use the AI Interaction Atlas and a shared case to help you explore where AI could fit in a product and how the experience could work.",
    href: '/speaking/ai-as-design-material-online',
  },
  {
    id: 'designing-with-futures-ixdf-dallas-2026',
    sortDate: '2026-07-27',
    formatTag: 'Community Workshop · IxDF Dallas',
    title: 'An Intro to Designing with Futures',
    date: 'Mon, Jul 27, 2026 · 5:30–8:30 PM',
    location: 'Plano, TX',
    venue: 'Improving Plano',
    summary: "Through design fiction and a shared timeline, we helped participants explore DFW in 2033 and the decisions that could lead to that future.",
    href: '/speaking/designing-with-futures',
  },
  {
    id: 'uxlx-2026',
    sortDate: '2026-05-12',
    formatTag: 'Conference · Talk + Workshop',
    title: 'UXLX 2026',
    date: 'May 12–15, 2026',
    location: 'Lisbon, Portugal',
    summary: "Brandon contributed a talk and a three-hour workshop to the UXLX program, exploring design’s role and AI in creative work.",
    href: '/speaking/uxlx-2026',
  },
  {
    id: 'ai-as-design-material-2026',
    sortDate: '2026-05-29',
    formatTag: 'Public Workshop · Two Dates',
    title: 'AI as a Design Material',
    date: 'May 2026',
    location: 'The Hague and Amsterdam',
    summary: "In this three-hour workshop, Brandon and Matthijs Zwinderman help teams explore AI capabilities and evaluate how they could support a useful experience.",
    href: '/speaking/ai-as-design-material',
    status: { label: 'Two sessions', tone: 'confirmed' },
  },
];

const todayISO = () => new Date().toISOString().slice(0, 10);
const isPastCard = (card: SpeakingCard, today: string) => card.sortDate < today;

// --- Speaking: hub components ---

const SpeakingHubHero = ({ quiet }: { quiet: boolean }) => <><header className="speaking-hub-hero"><h1>Talks & workshops</h1><p>We combine discussion, practical exercises and shared experiments to help you explore emerging technology and develop new ways of working.</p>{quiet && <p className="speaking-quiet" id="upcoming"><span className="sr-only">Upcoming: </span>No public sessions scheduled. <a href="#hire" onClick={event => { event.preventDefault(); document.getElementById('hire')?.scrollIntoView({ behavior: 'smooth' }); }}>Get in touch to plan one with your team.</a></p>}</header>
  <ForkLine />
  <figure className="speaking-lead-photo"><img src="/images/futures-workshop/timeline-building.webp" width="2400" height="1807" alt="Participants adding evidence-supported developments to the shared 2026 to 2033 timeline" fetchPriority="high" /></figure></>;

type HubCardVariant = 'upcoming' | 'open-window';

const SpeakingHubCard = ({ card, variant = 'upcoming' }: { card: SpeakingCard; variant?: HubCardVariant }) => <PageLink to={card.href} onClick={() => trackEvent(`Speaking Hub: ${card.id}`)} className="speaking-event-card"><div><h3>{card.title}</h3><div className="speaking-event-when"><p>{card.date}</p><p>{card.location}{card.venue ? ` · ${card.venue}` : ''}</p>{card.status && <SpeakingStatusBadge label={card.status.label} tone={card.status.tone} />}</div></div><div className="speaking-event-description"><p>{card.summary}</p><span className="index-button">{variant === 'open-window' ? 'Explore options' : 'Session details'}</span></div></PageLink>;

const SpeakingUpcoming = ({ cards }: { cards: Array<{ card: SpeakingCard; variant: HubCardVariant }> }) => (
  <section id="upcoming" className="py-16 md:py-24 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="upcoming-heading">
    <SectionHeader title="Upcoming" id="upcoming-heading" />
    {cards.length > 0 ? (
      <div className="speaking-upcoming-list">
        {cards.map(({ card, variant }, i) => (
          <RevealText key={card.id} delay={i * 0.08}>
            <SpeakingHubCard card={card} variant={variant} />
          </RevealText>
        ))}
      </div>
    ) : (
      <RevealText>
        <p className="font-serif text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
          No public sessions scheduled. Get in touch to plan one with your team.
        </p>
      </RevealText>
    )}
  </section>
);

// Only photographs known to come from, or be used for, that session.
const PAST_IMAGES: Record<string, { src: string; alt: string }> = {
  'ai-as-design-material-online-2026': { src: '/images/workshop_photos/ai_actions.png', alt: '' },
  'designing-with-futures-ixdf-dallas-2026': { src: '/images/covers/futures.webp', alt: '' },
  'ai-as-design-material-2026': { src: '/images/workshop_photos/amsterdam.jpg', alt: '' },
};

const SpeakingPast = ({ events }: { events: SpeakingCard[] }) => {
  return <section id="past" className="py-16 md:py-24 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="past-heading">
    <SectionHeader title="Past sessions" id="past-heading" />
    <div className="speaking-past-list">
      {events.map((event) => {
        const image = PAST_IMAGES[event.id];
        // The format line already names an online venue.
        const repeated = !!event.venue && event.formatTag.includes(event.venue);
        const content = <><div className="speaking-past-meta"><p>{event.date}</p>{!repeated && <p>{event.location}{event.venue ? ` · ${event.venue}` : ''}</p>}</div><div><p>{event.formatTag}</p><h3>{event.title}</h3></div>{image && <img className="speaking-past-inline" src={image.src} alt={image.alt} loading="lazy" />}</>;
        return event.href ? <PageLink key={event.id} to={event.href} onClick={() => trackEvent(`Speaking Past: ${event.id}`)} className="speaking-past-row">{content}</PageLink> : <div key={event.id} className="speaking-past-row">{content}</div>;
      })}
    </div>
  </section>;
};

const SpeakingHireCTA = () => <section id="hire" className="speaking-hire" aria-labelledby="hire-heading"><div><h2 id="hire-heading">Bring quietloudlab to your team.</h2><p>We can build a talk, workshop or working session around your team’s questions, using examples and exercises that connect to your work.</p><div className="speaking-hero-links"><a href="https://cal.com/quietloudlab/speaking-event-collaborations" className="index-button index-button-solid">Book a conversation</a><a href="mailto:brandon@quietloudlab.com?subject=Speaking%20%2F%20Workshop%20Inquiry" className="index-button">Send an email</a></div></div><dl><div><dt>Talk</dt><dd>45–60 minutes</dd></div><div><dt>Workshop</dt><dd>3 hours to a full day</dd></div><div><dt>Private session</dt><dd>Scoped with your team</dd></div></dl></section>;

const SpeakingPage = () => {
  const today = todayISO();
  // Upcoming = talks + open windows that haven't passed yet, soonest first.
  const upcomingCards: Array<{ card: SpeakingCard; variant: HubCardVariant }> = [
    ...UPCOMING_CARDS.filter((c) => !isPastCard(c, today)).map((card) => ({ card, variant: 'upcoming' as const })),
  ].sort((a, b) => a.card.sortDate.localeCompare(b.card.sortDate));
  // Past = delivered talks only (expired open windows are dropped), most recent first.
  const pastEvents = UPCOMING_CARDS
    .filter((c) => isPastCard(c, today))
    .sort((a, b) => b.sortDate.localeCompare(a.sortDate));
  const showPast = pastEvents.length > 0;
  return (
    <PageShell>
      <SpeakingHubHero quiet={upcomingCards.length === 0} />
      {upcomingCards.length > 0 && <SpeakingUpcoming cards={upcomingCards} />}
      {showPast ? <SpeakingPast events={pastEvents} /> : null}
      <SpeakingHireCTA />
    </PageShell>
  );
};

// --- Speaking detail: shared hero ---

const DetailHero = ({ eyebrow, title, lead, meta, cta, decoration, notice }: { eyebrow?: string; title: string; lead: string; meta: Array<{ key: string; value: React.ReactNode }>; cta?: React.ReactNode; decoration?: React.ReactNode; notice?: React.ReactNode }) => <header className="speaking-detail-hero"><div className="speaking-detail-top"><SpeakingBackLink />{notice && <div className="speaking-notice">{notice}</div>}</div><div className="speaking-detail-body"><div>{eyebrow && <p className="index-meta">{eyebrow}</p>}<h1>{title}</h1><p className="speaking-lead">{lead}</p>{cta && <div className="speaking-hero-cta">{cta}</div>}</div><dl className="speaking-event-meta">{meta.map(row => <div key={row.key}><dt>{row.key}</dt><dd>{row.value}</dd></div>)}</dl></div>{decoration && <div className="speaking-hero-media">{decoration}</div>}</header>;

// --- Speaking detail: UXLX 2026 ---

const UXLX_TALK_RECAP_URL = 'https://ux-lx.com/articles/uxlx-2026-wrap-up-talks-day-notes';
const UXLX_WORKSHOP_RECAP_URL = 'https://ux-lx.com/articles/uxlx-2026-wrap-up-masterclasses-workshops';

const UXLXDetailPage = () => {

  const sessions: Array<{
    type: string;
    title: string;
    description: string;
    duration?: string;
    href: string;
    event: string;
  }> = [
    {
      type: 'Talk',
      title: 'The Wobbly Chair',
      description:
        "Brandon explores how design’s pursuit of institutional legitimacy may have contributed to its commodification, and what designers can do to shape the field’s future.",
      href: UXLX_TALK_RECAP_URL,
      event: 'Speaking Detail: UXLX Talk',
    },
    {
      type: 'Workshop',
      title: 'Designing AI Experiences for Human Agency: A Systems Framework for Human-AI Collaboration',
      description:
        "In this three-hour session, we explore how to set meaningful boundaries for AI in creative work and design experiences that support human judgment.",
      duration: '3 hours · Workshop program',
      href: UXLX_WORKSHOP_RECAP_URL,
      event: 'Speaking Detail: UXLX Workshop',
    },
  ];

  return (
    <PageShell>
      <DetailHero
        eyebrow="Conference · Speaker + Workshop Facilitator"
        title="UXLX 2026"
        lead="Brandon joined the European design community in Lisbon to give a talk on design’s role and facilitate a workshop on AI in creative fields."
        meta={[
          { key: 'Dates', value: 'May 12–15, 2026' },
          { key: 'Location', value: 'Lisbon, Portugal' },
          { key: 'Role', value: 'Speaker + Facilitator' },
          { key: 'Sessions', value: 'Talk · Workshop' },
        ]}
      />

      <section className="py-16 md:py-24 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="uxlx-sessions-heading">
        <DetailSectionHeader id="uxlx-sessions-heading" title="On the program" kicker="Two sessions at UXLX" />
        <div className="space-y-6">
          {sessions.map((session, i) => (
            <RevealText key={session.title} delay={i * 0.08}>
              <article className="border-t border-lab-black/15 pt-8 md:pt-10 pb-8">
                <LabGrid>
                  <div className="col-span-1 md:col-span-3">
                    <AccentTag>{session.type}</AccentTag>
                    {session.duration && <p className="mt-4 font-mono text-xs uppercase tracking-widest text-gray-600 leading-relaxed">
                      {session.duration}
                    </p>}
                  </div>
                  <div className="col-span-1 md:col-span-9">
                    <h3 className="font-sans text-2xl md:text-3xl font-medium tracking-tight leading-tight text-lab-black mb-4">
                      {session.title}
                    </h3>
                    <p className="font-serif text-lg text-gray-600 leading-relaxed max-w-2xl">
                      {session.description}
                    </p>
                    <a
                      href={session.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent(session.event)}
                      className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-lab-black hover:text-lab-accent transition-colors focus:outline-none focus:text-lab-accent"
                    >
                      Read the organizer’s recap
                    </a>
                  </div>
                </LabGrid>
              </article>
            </RevealText>
          ))}
        </div>
      </section>

      <section className="pb-20 md:pb-32 px-6 md:px-12 max-w-screen-xl mx-auto">
        <RevealText>
          <div className="bg-lab-concrete rounded-2xl p-6 md:p-10">
            <LabGrid>
              <div className="col-span-1 md:col-span-7">
                <p className="font-mono text-xs uppercase tracking-widest text-lab-accent mb-4">Continue the conversation</p>
                <h3 className="font-sans text-2xl md:text-3xl font-medium tracking-tight text-lab-black mb-4">
                  Explore these ideas with your team.
                </h3>
                <p className="font-serif text-base md:text-lg text-gray-600 leading-relaxed max-w-xl">
                  If these questions connect to your work, get in touch. We can explore them together in a talk, workshop or project.
                </p>
              </div>
              <div className="col-span-1 md:col-span-5 flex flex-col md:items-end justify-end gap-3 mt-6 md:mt-0">
                <a
                  href={UXLX_TALK_RECAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('Speaking Detail: UXLX Program')}
                  className="index-button index-button-solid"
                >
                  UXLX recap
                </a>
                <a
                  href="mailto:brandon@quietloudlab.com?subject=UXLx%20talk%20and%20workshop%20enquiry"
                  onClick={() => trackEvent('Speaking Detail: UXLX Email')}
                  className="index-button"
                >
                  Say hello
                </a>
              </div>
            </LabGrid>
          </div>
        </RevealText>
      </section>
    </PageShell>
  );
};

// --- Speaking detail: AI as a Design Material ---

type WorkshopAudience = {
  icon: LucideIcon;
  title: string;
  description: string;
  note?: string;
};

const WORKSHOP_AUDIENCES: WorkshopAudience[] = [
  {
    icon: Compass,
    title: 'Designers',
    description: "Explore how AI capabilities can inform your design decisions.",
  },
  {
    icon: Users,
    title: 'Product managers',
    description: "Connect possible AI capabilities to your product’s needs.",
  },
  {
    icon: Building2,
    title: 'Founders',
    description: "Explore where AI could help your business and customers.",
  },
  {
    icon: Code2,
    title: 'Developers',
    description: "Examine how an AI capability could work within an experience.",
  },
];

const WORKSHOP_FAQ = [
  {
    q: "What approach does the workshop take?",
    a: "We combine a framework for human–AI interaction with practical exercises to help you evaluate where AI belongs and how it could work. You can continue using the framework with your team after the session.",
  },
  {
    q: 'What should I bring or prepare?',
    a: "You can bring a product, project or design challenge to work on. We provide all materials and canvases, along with an example scenario if you prefer to explore a shared case. No other preparation is needed.",
  },
  {
    q: 'Is this workshop in English?',
    a: 'Yes, the session is conducted entirely in English.',
  },
  {
    q: 'Can my whole team attend?',
    a: "Yes. Your team can work through the exercises together and develop a shared approach. Get in touch about group ticket prices or a private session built around your organization’s work.",
  },
  {
    q: 'Do I need to know how to code or have a technical AI background?',
    a: "No. We guide you through the design and decision-making process using examples and a shared framework. You can participate without coding or a technical AI background.",
  },
];

const WorkshopFAQ = ({ items = WORKSHOP_FAQ }: { items?: Array<{ q: string; a: string }> }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="border-t border-lab-black/15">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.q} className="border-b border-lab-black/15">
            <button
              type="button"
              onClick={() => {
                setOpenIndex(isOpen ? null : i);
                if (!isOpen) trackEvent(`FAQ Open: ${item.q}`);
              }}
              className="w-full flex justify-between items-center gap-6 py-5 text-left font-sans text-base md:text-lg text-lab-black hover:text-lab-accent transition-colors focus:outline-none focus:text-lab-accent"
              aria-expanded={isOpen}
            >
              <span className="pr-6">{item.q}</span>
              <Plus size={18} className={`text-gray-600 transition-transform shrink-0 ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <p className="font-serif text-base md:text-lg text-gray-600 leading-relaxed pb-6 pr-12 max-w-2xl">{item.a}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

type StickyTicketLink = { href: string; short: string; long: string; event: string };

const StickyTicketBar = ({ links }: { links: StickyTicketLink[] }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const update = () => setVisible(window.scrollY > 600); window.addEventListener('scroll', update, { passive: true }); update(); return () => window.removeEventListener('scroll', update); }, []);
  return visible ? <aside className="speaking-ticket-bar" aria-label="Reserve a workshop seat"><span>Workshop tickets</span>{links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent(link.event)} className="index-button"><span className="ticket-long">{link.long}</span><span className="ticket-short">{link.short}</span></a>)}</aside> : null;
};

const FloatingPhoto = ({ src, alt }: { src: string; alt: string; shape: ShapeName; desktopClass: string; mobileClass?: string; hideOnMobile?: boolean }) => <figure className="speaking-photo"><img src={src} alt={alt} loading="lazy" decoding="async" width="4032" height="3024" /></figure>;

// --- Speaking detail: AI as a Design Material (online, Dec 16 2026) ---

const WORKSHOP_OUTCOMES = [
  "Understand AI as a design material, with specific capabilities, limits and uses.",
  "Investigate the difficulties people face and decide where AI could help.",
  "Explore which AI enablements could provide value for your users and business.",
  "Connect specific AI capabilities to the experience you want to create.",
  "Develop a shared language your team can use throughout design and development.",
];

type WorkshopSession = {
  city: string;
  venue: string;
  date: string;
  status: { label: string; tone: StatusTone };
  rsvpHref: string;
  event: string;
  photo: { src: string; alt: string };
};

const WORKSHOP_SESSIONS: WorkshopSession[] = [
  {
    city: 'The Hague',
    venue: 'Worth Works',
    date: 'Friday, May 29, 2026 · Afternoon',
    status: { label: 'Past event', tone: 'confirmed' },
    rsvpHref: 'https://www.eventbrite.com/e/workshop-ai-as-a-design-material-the-hague-tickets-1988565280284?aff=oddtdtcreator',
    event: 'Speaking Detail: Hague Tickets',
    photo: { src: '/images/workshop_photos/hague.jpg', alt: 'A scene from The Hague — quiet streets near the workshop venue' },
  },
  {
    city: 'Amsterdam',
    venue: 'Amsterdam session',
    date: 'Saturday, May 30, 2026 · Afternoon',
    status: { label: 'Past event', tone: 'confirmed' },
    rsvpHref: 'https://www.eventbrite.com/e/workshop-ai-as-a-design-material-amsterdam-tickets-1988569576133?aff=oddtdtcreator',
    event: 'Speaking Detail: Amsterdam Tickets',
    photo: { src: '/images/workshop_photos/amsterdam.jpg', alt: 'A scene from Amsterdam — canals and the working neighborhoods' },
  },
];

const WORKSHOP_PRICING = [
  { tier: 'Workshop Registration', sub: 'Select this price if your company is reimbursing you, or directly purchasing your ticket.', amount: '€175' },
  { tier: 'Out-of-pocket / Individual', sub: 'Select this price if you will NOT be reimbursed by your employer or other organization.', amount: '€89' },
  { tier: 'Need a break', sub: "For those whose personal circumstances (student/low income) make participating cost-prohibitive, we offer a very limited number of subsidized tickets.", amount: '€35' },
];

const HeaderTicketCTA = () => <div><p className="font-mono text-sm text-gray-600 mb-4">May 2026 sessions · Registration closed</p><PageLink to="/speaking/ai-as-design-material-online" className="index-button index-button-solid">Explore the December 16 online workshop</PageLink></div>;

const AIAsDesignMaterialPage = () => {

  return (
    <PageShell>

      <DetailHero
        eyebrow="Workshop archive · Europe · May 2026"
        title="AI as a Design Material"
        lead="We combine human–AI interaction methods and practical exercises to help you explore where AI could fit in your product and how people would work with it."
        meta={[
          { key: 'Duration', value: '3 hours' },
          { key: 'Format', value: 'In-person' },
          { key: 'Sessions', value: 'The Hague · Amsterdam' },
        ]}
        cta={<HeaderTicketCTA />}
        decoration={
          <FloatingPhoto
            src="/images/workshop_photos/workshop1.jpg"
            alt="Workshop participants gathered around a table during a previous AI as a Design Material session"
            shape="soft"
            desktopClass="top-[320px] right-[-160px] w-[440px] aspect-square"
            hideOnMobile
          />
        }
      />

      <section className="pt-24 md:pt-36 pb-24 md:pb-32 px-6 md:px-12 max-w-screen-xl mx-auto" aria-label="Workshop introduction">
        <RevealText>
          <p className="font-serif text-xl md:text-2xl text-lab-black leading-relaxed max-w-2xl">
            We help you understand AI capabilities in the context of people’s work, then use that understanding to explore and explain your design decisions.
          </p>
        </RevealText>
      </section>

      <section className="relative isolate pb-16 md:pb-24 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="audience-heading">
        <DetailSectionHeader id="audience-heading" title="Who this is for" />
        <LabGrid>
          <div className="col-span-1 md:col-span-6">
            <RevealText>
              <p className="font-serif text-base text-gray-600 leading-relaxed max-w-xl">
                We designed this workshop for designers and the people they work with. Product managers, developers and founders can use the same methods to explore what to build, what is feasible and where AI could fit.
              </p>
            </RevealText>
            <RevealText delay={0.1}>
              <div className="mt-20 md:mt-24 max-w-[420px]">
                <ImagePlaceholder
                  media="/images/workshop_photos/ai_actions.png"
                  description="Diagram of AI interaction patterns from the AI Interaction Atlas"
                  shape="soft"
                />
              </div>
            </RevealText>
          </div>
          <div className="col-span-1 md:col-span-5 md:col-start-8">
            <div className="grid grid-cols-1 gap-4">
              {WORKSHOP_AUDIENCES.map((audience, i) => {
                const Icon = audience.icon;
                return (
                  <RevealText key={audience.title} delay={i * 0.06}>
                    <div className="bg-lab-concrete rounded-2xl p-6 h-full">
                      <Icon size={20} className="text-lab-accent mb-4" aria-hidden="true" strokeWidth={1.5} />
                      <h3 className="font-sans text-lg font-medium text-lab-black mb-2 leading-snug">{audience.title}</h3>
                      <p className="font-serif text-sm text-gray-600 leading-relaxed">{audience.description}</p>
                      {audience.note ? <p className="mt-3 pt-3 border-t border-lab-black/10 font-mono text-xs uppercase tracking-widest text-gray-600 italic">{audience.note}</p> : null}
                    </div>
                  </RevealText>
                );
              })}
            </div>
          </div>
        </LabGrid>
      </section>

      <section className="relative isolate pt-8 md:pt-12 pb-20 md:pb-32 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="cover-heading">
        <DetailSectionHeader id="cover-heading" title="What we cover" />

        <RevealText>
          <p className="mt-12 md:mt-16 font-serif text-xl md:text-2xl text-lab-black leading-relaxed max-w-3xl">
            We introduce a framework for AI interaction, then help you apply it through tools and activities selected around your team’s needs. You can use these methods to explore a range of AI experiences and continue developing them after the workshop.
          </p>
        </RevealText>

        <LabGrid className="mt-16 md:mt-24 items-start">
          <div className="col-span-1 md:col-span-6 space-y-6 md:space-y-7">
            <RevealText>
              <p className="font-mono text-xs uppercase tracking-widest text-lab-accent mb-2">
                The premise
              </p>
            </RevealText>
            <RevealText delay={0.06}>
              <p className="font-serif text-base md:text-lg text-gray-600 leading-relaxed max-w-xl">
                We start with the people using a product, the work they need to do and the difficulties they encounter. From there, we explore which AI capabilities could help and what the experience would need to support.
              </p>
            </RevealText>
            <RevealText delay={0.12}>
              <p className="font-serif text-base md:text-lg text-gray-600 leading-relaxed max-w-xl">
                Together, we examine whether the problem calls for AI, where a specific capability could add value and what it would require. We also consider how those choices affect the people using the system, including their ability to understand, guide and correct it.
              </p>
            </RevealText>
          </div>
          <div className="col-span-1 md:col-span-5 md:col-start-8 mt-10 md:mt-0">
            <RevealText delay={0.14}>
              <div className="bg-lab-concrete rounded-2xl p-6 md:p-8">
                <p className="font-mono text-xs uppercase tracking-widest text-lab-accent mb-6">
                  In this three-hour workshop you'll learn how to
                </p>
                <ul className="space-y-5 md:space-y-6">
                  {WORKSHOP_OUTCOMES.map((outcome) => (
                    <li key={outcome} className="flex gap-3.5 font-sans text-base text-lab-black leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-lab-accent shrink-0" aria-hidden="true" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealText>
          </div>
        </LabGrid>

        <RevealText delay={0.2}>
          <figure className="mt-20 md:mt-28 max-w-2xl ml-auto">
            <blockquote className="font-serif italic text-xl md:text-2xl text-lab-black leading-relaxed">
              By connecting AI capabilities to people’s needs and the conditions around their work, you can develop a clearer basis for your design decisions.
            </blockquote>
          </figure>
        </RevealText>

        <RevealText delay={0.26}>
          <div className="mt-16 md:mt-20 bg-lab-concrete rounded-xl p-5 md:p-6 flex flex-col md:flex-row gap-3 md:gap-6 items-start md:items-baseline">
            <p className="font-mono text-xs uppercase tracking-widest text-gray-600 shrink-0">Built on</p>
            <p className="font-sans text-base text-lab-black leading-relaxed">
              The workshop runs on the{' '}
              <a href="https://ai-interaction.com" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('Speaking Detail: Atlas Link')} className="underline decoration-lab-accent/60 hover:decoration-lab-accent transition">
                AI Interaction Atlas
              </a>
              , an open-source framework for mapping AI capabilities across human interactions.
            </p>
          </div>
        </RevealText>

        <FloatingPhoto
          src="/images/workshop_photos/workshop2.jpeg"
          alt="A small group working through workshop activities together"
          shape="pebble"
          desktopClass="left-[-30px] bottom-[120px] w-[460px] aspect-square"
        />
      </section>

      <TrackedSection eventName="Section: Viewed Sessions" className="relative isolate py-16 md:py-24 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="sessions-heading">
        <DetailSectionHeader id="sessions-heading" title="Sessions" />
        <LabGrid>
          <div className="col-span-1 md:col-span-6">
            <div className="border-t border-lab-black/15">
              {WORKSHOP_SESSIONS.map((session, i) => (
                <RevealText key={session.city} delay={i * 0.08}>
                  <a
                    id={session.city === 'The Hague' ? 'hague' : 'amsterdam'}
                    href={session.rsvpHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent(session.event)}
                    className="group block border-b border-lab-black/15 py-6 md:py-7 scroll-mt-20 focus:outline-none focus-visible:ring-2 focus-visible:ring-lab-accent focus-visible:ring-offset-4"
                    aria-label={`${session.city} — view the archived Eventbrite listing`}
                  >
                    <div className="flex gap-4 md:gap-6 items-start">
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-xs uppercase tracking-widest text-lab-accent mb-3">
                          Session {i + 1}
                        </p>
                        <h3 className="font-sans text-2xl md:text-3xl font-medium leading-tight text-lab-black mb-3 group-hover:text-lab-accent transition-colors">
                          {session.city}
                        </h3>
                        <p className="font-mono text-sm text-gray-600 leading-relaxed">{session.venue}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-lab-accent" aria-hidden="true" />
                          <p className="font-mono text-sm text-gray-600 leading-relaxed">{session.date}</p>
                        </div>
                        <div className="mt-5">
                          <span className="index-button index-button-solid">
                            View event archive
                          </span>
                        </div>
                      </div>
                      <div className="w-24 md:w-44 shrink-0">
                        <ImagePlaceholder
                          media={session.photo.src}
                          description={session.photo.alt}
                          shape="soft"
                        />
                      </div>
                    </div>
                  </a>
                </RevealText>
              ))}
            </div>
          </div>
          <div className="col-span-1 md:col-span-5 md:col-start-8">
            <RevealText delay={0.15}>
              <div className="rounded-xl overflow-hidden border border-lab-black/10">
                <div className="px-5 py-3 border-b border-lab-black/10">
                  <p className="font-mono text-xs uppercase tracking-widest text-lab-accent">Archived ticket pricing · May 2026</p>
                </div>
                {WORKSHOP_PRICING.map((row, i) => (
                  <div key={row.tier} className={`px-5 py-4 flex justify-between items-center gap-4 bg-lab-white ${i < WORKSHOP_PRICING.length - 1 ? 'border-b border-lab-black/10' : ''}`}>
                    <div>
                      <p className="font-sans text-sm text-lab-black">{row.tier}</p>
                      <p className="mt-0.5 font-mono text-sm text-gray-600 leading-relaxed">{row.sub}</p>
                    </div>
                    <p className="font-sans text-lg text-lab-black font-medium shrink-0">{row.amount}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 font-serif text-sm text-gray-600 leading-relaxed max-w-sm mx-auto">
                These prices describe the May 2026 sessions. For a new workshop, explore the current public sessions or discuss a private session with us.
              </p>
            </RevealText>
          </div>
        </LabGrid>
      </TrackedSection>

      <TrackedSection eventName="Section: Viewed Facilitators" className="relative isolate pt-16 md:pt-24 pb-16 md:pb-24 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="facilitators-heading">
        <DetailSectionHeader id="facilitators-heading" title="Facilitators" />
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:pt-24">
          <RevealText>
            <div className="relative h-full">
              <div className="hidden md:block absolute top-0 right-4 -translate-y-1/2 w-[180px] aspect-square z-10 pointer-events-none">
                <ImagePlaceholder
                  media="/images/workshop_photos/brandon.jpg"
                  description="Portrait of Brandon Harwood, founder of quietloudlab"
                  shape="pebble"
                />
              </div>
              <div className="bg-lab-concrete rounded-2xl p-6 md:p-8 h-full">
                <div className="block md:hidden mb-6 max-w-[180px]">
                  <ImagePlaceholder
                    media="/images/workshop_photos/brandon.jpg"
                    description="Portrait of Brandon Harwood, founder of quietloudlab"
                    shape="pebble"
                  />
                </div>
                <h3 className="font-sans text-2xl font-medium text-lab-black">Brandon Harwood</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-lab-accent">Founder, quietloudlab</p>
                <p className="mt-1 font-mono text-sm text-gray-600">Dallas · Working internationally</p>
                <p className="mt-5 font-serif text-base text-gray-600 leading-relaxed">
                  Brandon Harwood is an independent designer and researcher, founder of quietloudlab and creator of the AI Interaction Atlas. His work at IBM Innovation Studio and with IBM Research included human-centered AI design and a paper on human–AI co-creativity presented at the CHI 2023 Generative AI and HCI workshop. Through quietloudlab, he combines research, product strategy and interaction design to help startups and innovation teams develop emerging technology experiences around the people who use them.
                </p>
                <ul className="mt-6 space-y-2">
                  {["Design and strategy at IBM", 'CHI 2023 workshop paper', 'Creator, AI Interaction Atlas', 'Speaker, UXLX 2026'].map((c) => (
                    <li key={c} className="pl-3 border-l-2 border-lab-accent font-mono text-xs uppercase tracking-widest text-lab-black leading-relaxed">{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealText>
          <RevealText delay={0.08}>
            <div className="relative h-full">
              <div className="hidden md:block absolute top-0 right-4 -translate-y-1/2 w-[180px] aspect-square z-10 pointer-events-none">
                <ImagePlaceholder
                  media="/images/workshop_photos/matthijs.jpg"
                  description="Portrait of Matthijs Zwinderman, strategic product designer"
                  shape="pebble"
                />
              </div>
              <div className="bg-lab-concrete rounded-2xl p-6 md:p-8 h-full">
                <div className="block md:hidden mb-6 max-w-[180px]">
                  <ImagePlaceholder
                    media="/images/workshop_photos/matthijs.jpg"
                    description="Portrait of Matthijs Zwinderman, strategic product designer"
                    shape="pebble"
                  />
                </div>
                <h3 className="font-sans text-2xl font-medium text-lab-black">Matthijs Zwinderman</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-lab-accent">Strategic Product Designer</p>
                <p className="mt-1 font-mono text-sm text-gray-600">The Hague · Netherlands dates only</p>
                <p className="mt-5 font-serif text-base text-gray-600 leading-relaxed">
                  Matthijs Zwinderman combines AI research experience at Carnegie Mellon with service design and product strategy for Dutch startups, scaleups and enterprises. He also builds and runs design communities in the Netherlands, including LeanUX The Hague, bringing that experience into how he develops and facilitates workshops.
                </p>
                <ul className="mt-6 space-y-2">
                  {['AI Research, Carnegie Mellon University', 'Enterprise service design & product strategy', 'Organizer, LeanUX The Hague'].map((c) => (
                    <li key={c} className="pl-3 border-l-2 border-lab-accent font-mono text-xs uppercase tracking-widest text-lab-black leading-relaxed">{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealText>
        </div>
      </TrackedSection>

      <TrackedSection eventName="Section: Viewed FAQ" className="relative isolate py-16 md:py-24 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="faq-heading">
        <DetailSectionHeader id="faq-heading" title="FAQ" />
        <LabGrid>
          <div className="col-span-1 md:col-span-4">
            <RevealText>
              <p className="font-serif text-base text-gray-600 leading-relaxed max-w-sm">
                You can find details about the workshop and how to participate below. Get in touch if you have another question.
              </p>
            </RevealText>
          </div>
          <div className="col-span-1 md:col-span-8">
            <RevealText delay={0.1}>
              <WorkshopFAQ />
            </RevealText>
          </div>
        </LabGrid>

        <FloatingPhoto
          src="/images/workshop_photos/workshop3.jpeg"
          alt="Workshop participants reviewing canvases together"
          shape="soft"
          desktopClass="left-[-40px] bottom-[-40px] w-[320px] aspect-square"
        />
      </TrackedSection>

      <section className="relative isolate pb-20 md:pb-32 px-6 md:px-12 max-w-screen-xl mx-auto">
        <RevealText>
          <div className="bg-lab-concrete rounded-2xl p-6 md:p-10">
            <LabGrid>
              <div className="col-span-1 md:col-span-7">
                <p className="font-mono text-xs uppercase tracking-widest text-lab-accent mb-4">Bring it in-house</p>
                <h3 className="font-sans text-2xl md:text-3xl font-medium text-lab-black mb-4">
                  Need a private session for your team?
                </h3>
                <p className="font-serif text-base md:text-lg text-gray-600 leading-relaxed max-w-xl">
                  We can develop a private half-day or full-day workshop around your product, your team’s context and the decisions you need to make. Get in touch and we’ll work with you to shape the session.
                </p>
              </div>
              <div className="col-span-1 md:col-span-5 flex flex-col md:items-end justify-end gap-3 mt-6 md:mt-0">
                <a
                  href="https://cal.com/quietloudlab/speaking-event-collaborations"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('Speaking Detail: Workshop Calendly')}
                  className="index-button index-button-solid"
                >
                  Book a 30-min call 
                </a>
              </div>
            </LabGrid>
          </div>
        </RevealText>
      </section>
    </PageShell>
  );
};

const ONLINE_TICKETS_URL = 'https://luma.com/b9injdbf';

const ONLINE_TICKET_LINKS: StickyTicketLink[] = [
  { href: ONLINE_TICKETS_URL, short: 'Dec 16 · Online', long: 'Online · Dec 16', event: 'Speaking Sticky: Online Dec 16 Tickets' },
];

const ONLINE_WORKSHOP_OUTCOMES = [
  {
    title: 'Decide where AI is worth using.',
    body: "We help you identify a difficulty someone faces, compare possible approaches and decide whether AI would add enough value to justify its complexity.",
  },
  {
    title: 'Explore possibilities beyond a chatbot.',
    body: "We use the Five Core AI Affordances to explore how AI could help someone notice a change, organize information, make a judgment, create something or take action. You then consider how that capability could appear in their experience.",
  },
  {
    title: 'Map how the interaction works.',
    body: "Together, we map what the person, the model and the surrounding software each do, what information they need and how someone could spot, correct or recover from a mistake.",
  },
  {
    title: 'Explain your design decisions.',
    body: "You develop a shared picture of the proposed experience, the reasoning behind it and what you would test, so you can discuss your choices with designers, engineers and stakeholders.",
  },
];

const ONLINE_WORKSHOP_FAQ = [
  WORKSHOP_FAQ[0],
  {
    q: 'What should I bring or prepare?',
    a: "You only need a computer and Zoom. We provide a case and shared board, and guide you through the exercises in small groups using the AI Interaction Atlas.",
  },
  ...WORKSHOP_FAQ.slice(3),
];

const OnlineHeaderTicketCTA = () => (
  <div>
    <a
      href={ONLINE_TICKETS_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('Speaking Header: Online Dec 16 Tickets')}
      className="index-button index-button-solid"
    >
      Get tickets on Luma 
    </a>
  </div>
);

const AIAsDesignMaterialOnlinePage = () => {

  return (
    <PageShell>
      <StickyTicketBar links={ONLINE_TICKET_LINKS} />
      <DetailHero
        eyebrow="Online Workshop · December 2026"
        title="AI as a Design Material"
        lead="We combine human–AI interaction methods and practical exercises to help you explore where AI could fit in your product and how people would work with it."
        meta={[
          { key: 'Date', value: 'Wed, Dec 16, 2026' },
          { key: 'Time', value: '10:00 AM – 1:00 PM CST' },
          { key: 'Duration', value: '3 hours' },
          { key: 'Format', value: 'Online · Zoom' },
        ]}
        cta={<OnlineHeaderTicketCTA />}
        decoration={
          <FloatingPhoto
            src="/images/workshop_photos/workshop1.jpg"
            alt="Workshop participants gathered around a table during a previous AI as a Design Material session"
            shape="soft"
            desktopClass="top-[320px] right-[-160px] w-[440px] aspect-square"
            hideOnMobile
          />
        }
      />

      <section className="pt-24 md:pt-36 pb-24 md:pb-32 px-6 md:px-12 max-w-screen-xl mx-auto" aria-label="Workshop introduction">
        <RevealText>
          <p className="font-serif text-xl md:text-2xl text-lab-black leading-relaxed max-w-2xl">
            We help you understand AI capabilities in the context of people’s work, then use that understanding to explore and explain your design decisions.
          </p>
        </RevealText>
      </section>

      <section className="relative isolate pb-16 md:pb-24 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="audience-heading">
        <DetailSectionHeader id="audience-heading" title="Who this is for" />
        <LabGrid>
          <div className="col-span-1 md:col-span-6">
            <RevealText>
              <p className="font-serif text-base text-gray-600 leading-relaxed max-w-xl">
                We designed this workshop for designers and the people they work with. Product managers, developers and founders can use the same methods to explore what to build, what is feasible and where AI could fit.
              </p>
            </RevealText>
            <RevealText delay={0.1}>
              <div className="mt-20 md:mt-24 max-w-[420px]">
                <ImagePlaceholder
                  media="/images/workshop_photos/ai_actions.png"
                  description="Diagram of AI interaction patterns from the AI Interaction Atlas"
                  shape="soft"
                />
              </div>
            </RevealText>
          </div>
          <div className="col-span-1 md:col-span-5 md:col-start-8">
            <div className="grid grid-cols-1 gap-4">
              {WORKSHOP_AUDIENCES.map((audience, i) => {
                const Icon = audience.icon;
                return (
                  <RevealText key={audience.title} delay={i * 0.06}>
                    <div className="bg-lab-concrete rounded-2xl p-6 h-full">
                      <Icon size={20} className="text-lab-accent mb-4" aria-hidden="true" strokeWidth={1.5} />
                      <h3 className="font-sans text-lg font-medium text-lab-black mb-2 leading-snug">{audience.title}</h3>
                      <p className="font-serif text-sm text-gray-600 leading-relaxed">{audience.description}</p>
                      {audience.note ? <p className="mt-3 pt-3 border-t border-lab-black/10 font-mono text-xs uppercase tracking-widest text-gray-600 italic">{audience.note}</p> : null}
                    </div>
                  </RevealText>
                );
              })}
            </div>
          </div>
        </LabGrid>
      </section>

      <section className="relative isolate pt-8 md:pt-12 pb-20 md:pb-32 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="cover-heading">
        <DetailSectionHeader id="cover-heading" title="What we cover" />

        <RevealText>
          <p className="mt-12 md:mt-16 font-serif text-xl md:text-2xl text-lab-black leading-relaxed max-w-3xl">
            We work live in small groups using the AI Interaction Atlas, a shared board and a prepared case. Through the exercises, you develop a shared vocabulary, map a human–AI interaction and learn a method you can apply to your own product.
          </p>
        </RevealText>

        <LabGrid className="mt-16 md:mt-24 items-start">
          <div className="col-span-1 md:col-span-6 space-y-6 md:space-y-7">
            <RevealText>
              <p className="font-mono text-xs uppercase tracking-widest text-lab-accent mb-2">
                The premise
              </p>
            </RevealText>
            <RevealText delay={0.06}>
              <p className="font-serif text-base md:text-lg text-gray-600 leading-relaxed max-w-xl">
                We start with the people using a product, the work they need to do and the difficulties they encounter. From there, we explore which AI capabilities could help and what the experience would need to support.
              </p>
            </RevealText>
            <RevealText delay={0.12}>
              <p className="font-serif text-base md:text-lg text-gray-600 leading-relaxed max-w-xl">
                Together, we examine whether the problem calls for AI, where a specific capability could add value and what it would require. We also consider how those choices affect the people using the system, including their ability to understand, guide and correct it.
              </p>
            </RevealText>
          </div>
          <div className="col-span-1 md:col-span-5 md:col-start-8 mt-10 md:mt-0">
            <RevealText delay={0.14}>
              <div className="bg-lab-concrete rounded-2xl p-6 md:p-8">
                <p className="font-mono text-xs uppercase tracking-widest text-lab-accent mb-6">
                  In this three-hour workshop you'll learn how to
                </p>
                <ul className="space-y-5 md:space-y-6">
                  {ONLINE_WORKSHOP_OUTCOMES.map((outcome) => (
                    <li key={outcome.title} className="flex gap-3.5 font-sans text-base text-lab-black leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-lab-accent shrink-0" aria-hidden="true" />
                      <span><span className="font-medium">{outcome.title}</span> {outcome.body}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealText>
          </div>
        </LabGrid>

        <RevealText delay={0.2}>
          <figure className="mt-20 md:mt-28 max-w-2xl ml-auto">
            <blockquote className="font-serif italic text-xl md:text-2xl text-lab-black leading-relaxed">
              By connecting AI capabilities to people’s needs and the conditions around their work, you can develop a clearer basis for your design decisions.
            </blockquote>
          </figure>
        </RevealText>

        <RevealText delay={0.26}>
          <div className="mt-16 md:mt-20 bg-lab-concrete rounded-xl p-5 md:p-6 flex flex-col md:flex-row gap-3 md:gap-6 items-start md:items-baseline">
            <p className="font-mono text-xs uppercase tracking-widest text-gray-600 shrink-0">Built on</p>
            <p className="font-sans text-base text-lab-black leading-relaxed">
              The workshop runs on the{' '}
              <a href="https://ai-interaction.com" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('Speaking Detail: Atlas Link')} className="underline decoration-lab-accent/60 hover:decoration-lab-accent transition">
                AI Interaction Atlas
              </a>
              , an open-source framework for mapping AI capabilities across human interactions.
            </p>
          </div>
        </RevealText>

        <FloatingPhoto
          src="/images/workshop_photos/workshop2.jpeg"
          alt="A small group working through workshop activities together"
          shape="pebble"
          desktopClass="left-[-30px] bottom-[120px] w-[460px] aspect-square"
        />
      </section>

      <TrackedSection eventName="Section: Viewed Sessions" className="relative isolate py-16 md:py-24 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="sessions-heading">
        <DetailSectionHeader id="sessions-heading" title="Session" />
        <LabGrid>
          <div className="col-span-1 md:col-span-6">
            <div className="border-t border-lab-black/15">
              <RevealText>
                <a
                  id="online"
                  href={ONLINE_TICKETS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('Speaking Detail: Online Dec 16 Tickets')}
                  className="group block border-b border-lab-black/15 py-6 md:py-7 scroll-mt-20 focus:outline-none focus-visible:ring-2 focus-visible:ring-lab-accent focus-visible:ring-offset-4"
                  aria-label="Online session, December 16 — get tickets on Luma"
                >
                  <h3 className="font-sans text-2xl md:text-3xl font-medium leading-tight text-lab-black mb-3 group-hover:text-lab-accent transition-colors">
                    Online
                  </h3>
                  <p className="font-mono text-sm text-gray-600 leading-relaxed">Live on Zoom</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-lab-accent" aria-hidden="true" />
                    <p className="font-mono text-sm text-gray-600 leading-relaxed">Wednesday, December 16, 2026 · 10:00 AM – 1:00 PM CST</p>
                  </div>
                  <div className="mt-5">
                    <span className="index-button index-button-solid">
                      Get tickets on Luma 
                    </span>
                  </div>
                </a>
              </RevealText>
            </div>
          </div>
          <div className="col-span-1 md:col-span-5 md:col-start-8">
            <RevealText delay={0.15}>
              <p className="mt-6 font-serif text-sm text-gray-600 leading-relaxed max-w-sm mx-auto">
                Your team can participate together. Email brandon@quietloudlab.com to ask about group discounts.
              </p>
            </RevealText>
          </div>
        </LabGrid>
      </TrackedSection>

      <TrackedSection eventName="Section: Viewed Facilitators" className="relative isolate pt-16 md:pt-24 pb-16 md:pb-24 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="facilitators-heading">
        <DetailSectionHeader id="facilitators-heading" title="Facilitator" />
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:pt-24">
          <RevealText>
            <div className="relative h-full">
              <div className="hidden md:block absolute top-0 right-4 -translate-y-1/2 w-[180px] aspect-square z-10 pointer-events-none">
                <ImagePlaceholder
                  media="/images/workshop_photos/brandon.jpg"
                  description="Portrait of Brandon Harwood, founder of quietloudlab"
                  shape="pebble"
                />
              </div>
              <div className="bg-lab-concrete rounded-2xl p-6 md:p-8 h-full">
                <div className="block md:hidden mb-6 max-w-[180px]">
                  <ImagePlaceholder
                    media="/images/workshop_photos/brandon.jpg"
                    description="Portrait of Brandon Harwood, founder of quietloudlab"
                    shape="pebble"
                  />
                </div>
                <h3 className="font-sans text-2xl font-medium text-lab-black">Brandon Harwood</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-lab-accent">Founder, quietloudlab</p>
                <p className="mt-1 font-mono text-sm text-gray-600">Dallas · Working internationally</p>
                <p className="mt-5 font-serif text-base text-gray-600 leading-relaxed">
                  Brandon Harwood is an independent designer and researcher, founder of quietloudlab and creator of the AI Interaction Atlas. His work at IBM Innovation Studio and with IBM Research included human-centered AI design and a paper on human–AI co-creativity presented at the CHI 2023 Generative AI and HCI workshop. Through quietloudlab, he combines research, product strategy and interaction design to help startups and innovation teams develop emerging technology experiences around the people who use them.
                </p>
                <ul className="mt-6 space-y-2">
                  {["Design and strategy at IBM", 'CHI 2023 workshop paper', 'Creator, AI Interaction Atlas', 'Speaker, UXLX 2026'].map((c) => (
                    <li key={c} className="pl-3 border-l-2 border-lab-accent font-mono text-xs uppercase tracking-widest text-lab-black leading-relaxed">{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealText>
        </div>
      </TrackedSection>

      <TrackedSection eventName="Section: Viewed FAQ" className="relative isolate py-16 md:py-24 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="faq-heading">
        <DetailSectionHeader id="faq-heading" title="FAQ" />
        <LabGrid>
          <div className="col-span-1 md:col-span-4">
            <RevealText>
              <p className="font-serif text-base text-gray-600 leading-relaxed max-w-sm">
                You can find details about the workshop and how to participate below. Get in touch if you have another question.
              </p>
            </RevealText>
          </div>
          <div className="col-span-1 md:col-span-8">
            <RevealText delay={0.1}>
              <WorkshopFAQ items={ONLINE_WORKSHOP_FAQ} />
            </RevealText>
          </div>
        </LabGrid>

        <FloatingPhoto
          src="/images/workshop_photos/workshop3.jpeg"
          alt="Workshop participants reviewing canvases together"
          shape="soft"
          desktopClass="left-[-40px] bottom-[-40px] w-[320px] aspect-square"
        />
      </TrackedSection>

      <section className="relative isolate pb-20 md:pb-32 px-6 md:px-12 max-w-screen-xl mx-auto">
        <RevealText>
          <div className="bg-lab-concrete rounded-2xl p-6 md:p-10">
            <LabGrid>
              <div className="col-span-1 md:col-span-7">
                <p className="font-mono text-xs uppercase tracking-widest text-lab-accent mb-4">Bring it in-house</p>
                <h3 className="font-sans text-2xl md:text-3xl font-medium text-lab-black mb-4">
                  Need a private session for your team?
                </h3>
                <p className="font-serif text-base md:text-lg text-gray-600 leading-relaxed max-w-xl">
                  We can develop a private half-day or full-day workshop around your product, your team’s context and the decisions you need to make. Get in touch and we’ll work with you to shape the session.
                </p>
              </div>
              <div className="col-span-1 md:col-span-5 flex flex-col md:items-end justify-end gap-3 mt-6 md:mt-0">
                <a
                  href="https://cal.com/quietloudlab/speaking-event-collaborations"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('Speaking Detail: Workshop Calendly')}
                  className="index-button index-button-solid"
                >
                  Book a 30-min call 
                </a>
              </div>
            </LabGrid>
          </div>
        </RevealText>
      </section>
    </PageShell>
  );
};

// --- Speaking detail: An Intro to Designing with Futures ---

type FuturesAsset = {
  src: string;
  alt: string;
};

type FuturesArtifact = FuturesAsset & {
  id: string;
  title: string;
  location: string;
  prompt: string;
  gridClass: string;
};

const FUTURES_ARTIFACTS: FuturesArtifact[] = [
  {
    id: 'EV-014',
    title: 'A lane for delivery robots',
    location: 'State Thomas · Dallas',
    prompt: 'What changes when service robots get their own lane?',
    src: '/images/futures-workshop/artifact-delivery-lane.webp',
    alt: 'A speculative 2033 Dallas sidewalk with a dedicated lane for delivery robots',
    gridClass: 'md:col-span-7',
  },
  {
    id: 'EV-087',
    title: 'A missing-cat search with confidence scores',
    location: 'Lower Greenville · Dallas',
    prompt: 'What happens when search becomes an AI-mediated civic service?',
    src: '/images/futures-workshop/artifact-missing-cat.webp',
    alt: 'A speculative missing-cat poster with AI search metadata and a confidence score',
    gridClass: 'md:col-span-5',
  },
  {
    id: 'EV-027',
    title: 'An autonomous vehicle exchange',
    location: 'Deep Ellum · Dallas',
    prompt: 'What becomes ordinary when ownership gives way to fleets?',
    src: '/images/futures-workshop/artifact-av-exchange.webp',
    alt: 'A speculative autonomous vehicle exchange releasing fleets after an event in Deep Ellum',
    gridClass: 'md:col-span-8',
  },
  {
    id: 'EV-031',
    title: 'A municipal sensor tree',
    location: 'West Plano',
    prompt: 'When does environmental care become surveillance infrastructure?',
    src: '/images/futures-workshop/artifact-sensor-tree.webp',
    alt: 'A speculative city tree covered with municipal environmental and mobility sensors',
    gridClass: 'md:col-span-4',
  },
  {
    id: 'EV-058',
    title: 'A winter grid pause',
    location: 'Denton Square',
    prompt: 'Who gets priority when automated mobility meets a constrained grid?',
    src: '/images/futures-workshop/artifact-grid-pause.webp',
    alt: 'A speculative Denton grid conservation notice beside paused autonomous vehicles',
    gridClass: 'md:col-span-6',
  },
  {
    id: 'EV-073',
    title: "Maya's ninth birthday",
    location: 'Plano',
    prompt: 'If a child can travel alone, what has society decided to trust?',
    src: '/images/futures-workshop/artifact-birthday.webp',
    alt: "A speculative 2033 child's birthday invitation with autonomous child transportation",
    gridClass: 'md:col-span-6',
  },
];

const FUTURES_METHOD = [
  {
    number: '01',
    title: 'Observe',
    question: 'What is literally present?',
    body: "We asked each committee to catalogue the objects, language, behavior and infrastructure it could see, along with what seemed to be missing.",
    src: '/images/futures-workshop/workbook-observe.webp',
    alt: 'Observation Log page from the Future Evidence Workbook',
  },
  {
    number: '02',
    title: 'Interpret',
    question: 'What world would make this ordinary?',
    body: "Participants separated what they observed from what they inferred, then explored the changes, social norms and systems that could explain each scene.",
    src: '/images/futures-workshop/workbook-interpret.webp',
    alt: 'Interpretation Log page from the Future Evidence Workbook',
  },
  {
    number: '03',
    title: 'Reconstruct',
    question: 'How did DFW get from 2026 to 2033?',
    body: "Teams worked backward from their evidence, placing possible policy, technology, infrastructure and cultural changes on a seven-year timeline.",
    src: '/images/futures-workshop/workbook-reconstruct.webp',
    alt: 'Timeline Reconstruction page from the Future Evidence Workbook',
  },
  {
    number: '04',
    title: 'Deliberate',
    question: 'What changes when the evidence meets?',
    body: "We brought the six committees together to compare their timelines, discuss contradictions and develop a shared public record grounded in their evidence.",
    src: '/images/futures-workshop/workbook-deliberate.webp',
    alt: 'Public Deliberation page from the Future Evidence Workbook',
  },
];

const FUTURES_GROUP_NOTES = [
  {
    label: 'Observation log',
    quote: 'Waymo child transport. Robot kid. Autonomous cab.',
    src: '/images/futures-workshop/worksheet-observation.webp',
    alt: 'Participant observation worksheet examining the 2033 birthday invitation',
  },
  {
    label: 'Interpretation log',
    quote: 'Robots part of family. Robots have agency. Robots have birthdays.',
    src: '/images/futures-workshop/worksheet-interpretation.webp',
    alt: 'Participant interpretation worksheet connecting robots, family life, and energy constraints',
  },
  {
    label: 'Implied systems',
    quote: 'Trust in AVs becomes normalcy in taking rides — and higher demand.',
    src: '/images/futures-workshop/worksheet-systems.webp',
    alt: 'Participant worksheet tracing autonomous vehicle trust, demand, ownership, and infrastructure',
  },
];

const FUTURES_REFLECTIONS = [
  {
    number: '01',
    title: 'Start with attention',
    body: "We developed the future scenes from signals already visible in North Texas, including autonomous vehicles, delivery robots, energy constraints, sensor networks and changing ideas of trust.",
  },
  {
    number: '02',
    title: 'Make the future ordinary',
    body: "By building future possibilities into familiar objects, such as a birthday invitation or a missing-cat poster, we gave participants something concrete to examine and question together.",
  },
  {
    number: '03',
    title: "Connect possibilities to decisions",
    body: "Working backward helped participants connect future possibilities to product choices, policies, investments and social norms, then consider which of those decisions are being made today.",
  },
];

const DesigningWithFuturesPage = () => {
  const [selectedAsset, setSelectedAsset] = useState<FuturesAsset | null>(null);
  const imageDialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = imageDialog.current;
    if (selectedAsset && !dialog?.open) dialog?.showModal();
    if (!selectedAsset && dialog?.open) dialog.close();
  }, [selectedAsset]);


  useEffect(() => {
    if (!selectedAsset) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedAsset(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedAsset]);

  return (
    <PageShell>
      <DetailHero
        title="An Intro to Designing with Futures"
        lead="We combined design fiction, observation and backcasting to help participants explore DFW in 2033 and the choices that could lead to that future."
        meta={[
          { key: 'Date', value: 'July 27, 2026' },
          { key: 'Format', value: '3-hour workshop' },
          { key: 'Presented with', value: 'IxDF Dallas' },
          { key: 'Hosted by', value: 'Improving Plano' },
        ]}
        decoration={
          <img width="2400" height="2400"
            src="/images/futures-workshop/ntocf-seal.webp"
            alt=""
            aria-hidden="true"
            className="hidden md:block absolute right-[-120px] top-[150px] w-[360px] opacity-[0.07] rotate-[8deg] pointer-events-none mix-blend-multiply"
          />
        }
      />

      <section className="pt-8 md:pt-12 px-6 md:px-12 max-w-screen-xl mx-auto" aria-label="Workshop overview photograph">
        <RevealText>
          <figure>
            <button
              type="button"
              onClick={() => setSelectedAsset({ src: '/images/futures-workshop/room-working.webp', alt: 'IxDF Dallas workshop participants working in small groups around tables' })}
              className="group block w-full overflow-hidden rounded-2xl bg-lab-concrete focus:outline-none focus-visible:ring-2 focus-visible:ring-lab-accent focus-visible:ring-offset-4"
              aria-label="Open workshop photograph"
            >
              <img width="2400" height="1121"
                src="/images/futures-workshop/room-working.webp"
                alt="IxDF Dallas workshop participants working in small groups around tables"
                className="w-full aspect-[2.14/1] object-cover transition-transform duration-700 group-hover:scale-[1.01]"
              />
            </button>

          </figure>
        </RevealText>
      </section>

      <TrackedSection eventName="Speaking Futures: Viewed Premise" className="py-20 md:py-32 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="futures-premise-heading">
        <LabGrid>
          <div className="col-span-1 md:col-span-7">
            <RevealText>
              <h2 id="futures-premise-heading" className="font-sans text-4xl md:text-5xl tracking-tight leading-[1.05] font-medium text-lab-black max-w-3xl">
                What kind of world are we designing for?
              </h2>
            </RevealText>
          </div>
          <div className="col-span-1 md:col-span-5 md:pt-20">
            <RevealText delay={0.12}>
              <p className="font-serif text-lg md:text-xl text-gray-700 leading-relaxed">
                Through this session, we explored how AI, automation, new interfaces and changing expectations could affect everyday life in North Texas.
              </p>
              <p className="mt-6 font-serif text-base text-gray-600 leading-relaxed">
                We made one plausible future tangible so participants could examine its assumptions, challenge its consequences and explore how it might develop differently.
              </p>
            </RevealText>
          </div>
        </LabGrid>
      </TrackedSection>

      <TrackedSection eventName="Speaking Futures: Viewed Assignment" className="pb-20 md:pb-32 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="futures-assignment-heading">
        <DetailSectionHeader id="futures-assignment-heading" title="The assignment" showRule={false} />
        <LabGrid className="items-start">
          <div className="col-span-1 md:col-span-5">
            <RevealText>
              <div className="futures-committee-card bg-lab-black text-lab-white rounded-2xl p-6 md:p-8 relative overflow-hidden">
                <img width="2400" height="2400" src="/images/futures-workshop/ntocf-seal.webp" alt="" aria-hidden="true" className="absolute -right-12 -bottom-14 w-56 opacity-10 rotate-12" />
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-lab-accent mb-8">North Texas Office of Civic Futures</p>
                <p className="font-mono text-xs uppercase tracking-widest text-white/50 mb-2">Committee status</p>
                <p className="font-sans text-2xl md:text-3xl font-medium">Active deliberation</p>
                <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 gap-5 font-mono text-xs uppercase tracking-widest text-white/65">
                  <div><span className="block text-white/35 mb-1">Survey year</span>2033</div>
                  <div><span className="block text-white/35 mb-1">Archive date</span>2026</div>
                  <div><span className="block text-white/35 mb-1">Committees</span>Six</div>
                  <div><span className="block text-white/35 mb-1">Outcome</span>Shared record</div>
                </div>
              </div>
            </RevealText>
          </div>
          <div className="col-span-1 md:col-span-6 md:col-start-7">
            <RevealText delay={0.1}>
              <p className="font-serif text-xl md:text-2xl text-lab-black leading-relaxed">
                Within the fictional scenario, we appointed participants to temporary public committees and gave them photographs and field notes collected by imagined agents in DFW in 2033.
              </p>
              <div className="mt-8 space-y-5 font-serif text-base text-gray-600 leading-relaxed">
                <p>Each group had to describe what it could actually see before explaining what any of it meant.</p>
                <p>From there, each committee explored the technological, social, cultural, economic and infrastructural changes that could make its future scenes feel ordinary.</p>
                <p>Finally, we brought the committees’ histories into one public timeline, helping the room discuss what might happen and what would need to happen first.</p>
              </div>
            </RevealText>
          </div>
        </LabGrid>
        <RevealText delay={0.18}>
          <button
            type="button"
            onClick={() => setSelectedAsset({ src: '/images/futures-workshop/materials-table.webp', alt: 'Future Evidence Workbook, case files, folder, sticky notes, and markers laid out for a workshop group' })}
            className="group mt-16 md:mt-24 block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-lab-accent focus-visible:ring-offset-4"
          >
            <img width="2048" height="1152" src="/images/futures-workshop/materials-table.webp" alt="Future Evidence Workbook, case files, folder, sticky notes, and markers laid out for a workshop group" className="w-full aspect-[2.3/1] object-cover rounded-2xl transition-transform duration-700 group-hover:scale-[1.005]" />
          </button>
        </RevealText>
      </TrackedSection>

      <TrackedSection eventName="Speaking Futures: Viewed Evidence" className="bg-lab-black text-lab-white py-20 md:py-32 px-6 md:px-12" aria-labelledby="futures-evidence-heading">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex flex-col md:flex-row items-baseline pb-10 md:pb-12 mb-8 gap-3">
            <RevealText>
              <h2 id="futures-evidence-heading" className="font-sans text-2xl md:text-4xl font-medium tracking-tight">Evidence from an ordinary 2033</h2>
            </RevealText>
          </div>
          <RevealText>
            <p className="font-serif text-lg md:text-xl leading-relaxed text-white/65 max-w-3xl mb-12 md:mb-16">
              We developed each image from present-day signals to help participants examine assumptions about mobility, energy, care, surveillance, ownership and trust.
            </p>
          </RevealText>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {FUTURES_ARTIFACTS.map((artifact, index) => (
              <RevealText key={artifact.id} delay={(index % 2) * 0.07} className={artifact.gridClass}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAsset({ src: artifact.src, alt: artifact.alt });
                    trackEvent(`Speaking Futures: Opened ${artifact.id}`);
                  }}
                  className="group w-full h-full flex flex-col text-left bg-lab-white text-lab-black rounded-2xl overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-lab-accent focus-visible:ring-offset-4 focus-visible:ring-offset-lab-black"
                >
                  <div className="aspect-[4/3] bg-lab-concrete overflow-hidden">
                    <img src={artifact.src} alt={artifact.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.015]" />
                  </div>
                  <div className="p-5 md:p-6">
                    <div className="flex justify-between items-center gap-4 font-mono text-xs uppercase tracking-widest text-gray-600 mb-5">
                      <span>{artifact.id}</span>
                      <span>{artifact.location}</span>
                    </div>
                    <h3 className="font-sans text-xl md:text-2xl font-medium leading-tight">{artifact.title}</h3>
                    <p className="mt-4 pt-4 border-t border-lab-black/10 font-serif text-sm md:text-base text-gray-600 leading-relaxed">{artifact.prompt}</p>
                  </div>
                </button>
              </RevealText>
            ))}
          </div>
        </div>
      </TrackedSection>

      <TrackedSection eventName="Speaking Futures: Viewed Method" className="py-20 md:py-32 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="futures-method-heading">
        <DetailSectionHeader id="futures-method-heading" title="How the room worked" showRule={false} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FUTURES_METHOD.map((step, index) => (
            <RevealText key={step.number} delay={(index % 2) * 0.08}>
              <article className="speaking-workbook-card h-full flex flex-col sm:flex-row gap-6">
                <button
                  type="button"
                  onClick={() => setSelectedAsset({ src: step.src, alt: step.alt })}
                  className="group w-full sm:w-[38%] shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-lab-accent focus-visible:ring-offset-4"
                  aria-label={`Open ${step.title} workbook page`}
                >
                  <img src={step.src} alt={step.alt} loading="lazy" className="w-full aspect-[8.5/11] object-cover border border-lab-black/10 shadow-sm transition-transform duration-500 group-hover:-translate-y-1" />
                </button>
                <div className="flex-1 sm:pt-2">
                  <p className="font-mono text-xs uppercase tracking-widest text-lab-accent">{step.number}</p>
                  <h3 className="mt-3 font-sans text-2xl font-medium text-lab-black">{step.title}</h3>
                  <p className="mt-4 font-sans text-base font-medium text-lab-black leading-snug">{step.question}</p>
                  <p className="mt-3 font-serif text-sm text-gray-600 leading-relaxed">{step.body}</p>
                </div>
              </article>
            </RevealText>
          ))}
        </div>
      </TrackedSection>

      <TrackedSection eventName="Speaking Futures: Viewed Room" className="pb-20 md:pb-32 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="futures-room-heading">
        <DetailSectionHeader id="futures-room-heading" title="Inside the room" showRule={false} />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <RevealText className="md:col-span-7">
            <button type="button" onClick={() => setSelectedAsset({ src: '/images/futures-workshop/presenting.webp', alt: 'Brandon presenting the future evidence to IxDF Dallas participants' })} className="group block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-lab-accent focus-visible:ring-offset-4">
              <img width="2400" height="1807" src="/images/futures-workshop/presenting.webp" alt="Brandon presenting the future evidence to IxDF Dallas participants" loading="lazy" className="w-full aspect-[4/3] object-cover rounded-2xl transition-transform duration-700 group-hover:scale-[1.005]" />
            </button>
          </RevealText>
          <RevealText delay={0.08} className="md:col-span-5">
            <button type="button" onClick={() => setSelectedAsset({ src: '/images/futures-workshop/evidence-review.webp', alt: 'Brandon pointing to details in the speculative future evidence' })} className="group block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-lab-accent focus-visible:ring-offset-4">
              <img width="1807" height="2400" src="/images/futures-workshop/evidence-review.webp" alt="Brandon pointing to details in the speculative future evidence" loading="lazy" className="w-full aspect-[4/3] object-cover rounded-2xl transition-transform duration-700 group-hover:scale-[1.005]" />
            </button>
          </RevealText>
          <RevealText className="md:col-span-5">
            <button type="button" onClick={() => setSelectedAsset({ src: '/images/futures-workshop/room-deliberation.webp', alt: 'The room listening as a committee shares its reconstructed future' })} className="group block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-lab-accent focus-visible:ring-offset-4">
              <img width="2400" height="1807" src="/images/futures-workshop/room-deliberation.webp" alt="The room listening as a committee shares its reconstructed future" loading="lazy" className="w-full aspect-[4/3] object-cover rounded-2xl transition-transform duration-700 group-hover:scale-[1.005]" />
            </button>
          </RevealText>
          <RevealText delay={0.08} className="md:col-span-7">
            <button type="button" onClick={() => setSelectedAsset({ src: '/images/futures-workshop/timeline-building.webp', alt: 'Participants adding evidence-supported developments to the shared 2026 to 2033 timeline' })} className="group block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-lab-accent focus-visible:ring-offset-4">
              <img width="2400" height="1807" src="/images/futures-workshop/timeline-building.webp" alt="Participants adding evidence-supported developments to the shared 2026 to 2033 timeline" loading="lazy" className="w-full aspect-[4/3] object-cover rounded-2xl transition-transform duration-700 group-hover:scale-[1.005]" />
            </button>
          </RevealText>
        </div>
        <RevealText delay={0.12}>
          <figure className="mt-16 md:mt-24">
            <button type="button" onClick={() => setSelectedAsset({ src: '/images/futures-workshop/timeline-result.webp', alt: 'The completed shared timeline from 2026 to 2033, built from participant sticky notes' })} className="group block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-lab-accent focus-visible:ring-offset-4">
              <img width="2400" height="1623" src="/images/futures-workshop/timeline-result.webp" alt="The completed shared timeline from 2026 to 2033, built from participant sticky notes" loading="lazy" className="w-full aspect-[16/7] object-cover rounded-2xl transition-transform duration-700 group-hover:scale-[1.005]" />
            </button>
            <figcaption className="mt-3 font-mono text-xs uppercase tracking-widest text-gray-600">One timeline, assembled from six incomplete views of the same future.</figcaption>
          </figure>
        </RevealText>
      </TrackedSection>

      <TrackedSection eventName="Speaking Futures: Viewed Participant Work" className="py-20 md:py-32 px-6 md:px-12 bg-lab-concrete" aria-labelledby="futures-work-heading">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex flex-col md:flex-row items-baseline pb-10 md:pb-12 mb-8">
            <h2 id="futures-work-heading" className="text-2xl md:text-4xl font-sans font-medium text-lab-black">What the committees surfaced</h2>
          </div>
          <RevealText>
            <p className="font-serif text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mb-12 md:mb-16">
              The groups developed different interpretations of the evidence, moving from visible details into questions about monopoly, energy, privacy, family, infrastructure, public trust and whether a robot could have a birthday.
            </p>
          </RevealText>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FUTURES_GROUP_NOTES.map((note, index) => (
              <RevealText key={note.label} delay={index * 0.06}>
                <article className="speaking-notes-card h-full">
                  <button type="button" onClick={() => setSelectedAsset({ src: note.src, alt: note.alt })} className="group block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-lab-accent focus-visible:ring-offset-4" aria-label={`Open ${note.label}`}>
                    <img src={note.src} alt={note.alt} loading="lazy" className="w-full aspect-[4/5] object-cover object-top rounded-lg border border-lab-black/10 transition-transform duration-500 group-hover:-translate-y-1" />
                  </button>
                  <p className="mt-6 font-mono text-xs uppercase tracking-widest text-lab-accent">{note.label}</p>
                  <blockquote className="mt-3 font-serif italic text-lg text-lab-black leading-relaxed">“{note.quote}”</blockquote>

                </article>
              </RevealText>
            ))}
          </div>
        </div>
      </TrackedSection>

      <TrackedSection eventName="Speaking Futures: Viewed Reflection" className="pb-20 md:pb-32 px-6 md:px-12 max-w-screen-xl mx-auto" aria-labelledby="futures-reflection-heading">
        <DetailSectionHeader id="futures-reflection-heading" title="What I’m carrying forward" showRule={false} />
        <LabGrid className="items-start">
          <div className="col-span-1 md:col-span-5">
            <RevealText>
              <p className="font-serif text-xl md:text-2xl text-lab-black leading-relaxed">
                For me, futures work helps us connect possibilities to the decisions we are making now.
              </p>
              <p className="mt-6 font-serif text-base text-gray-600 leading-relaxed">
                By giving people a shared method for examining assumptions and tracing consequences, we can help them explore different futures and make more considered decisions in the present.
              </p>
            </RevealText>
          </div>
          <div className="col-span-1 md:col-span-6 md:col-start-7 border-t border-lab-black/15">
            {FUTURES_REFLECTIONS.map((item, index) => (
              <RevealText key={item.number} delay={index * 0.06}>
                <div className="py-6 md:py-7 border-b border-lab-black/15 grid grid-cols-[auto_1fr] gap-5 md:gap-8">
                  <p className="font-mono text-xs uppercase tracking-widest text-lab-accent pt-1">{item.number}</p>
                  <div>
                    <h3 className="font-sans text-xl font-medium text-lab-black">{item.title}</h3>
                    <p className="mt-3 font-serif text-base text-gray-600 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              </RevealText>
            ))}
          </div>
        </LabGrid>
      </TrackedSection>

      <section className="pb-20 md:pb-32 px-6 md:px-12 max-w-screen-xl mx-auto" aria-label="Workshop inquiry">
        <RevealText>
          <div className="bg-lab-concrete rounded-2xl p-6 md:p-10 relative overflow-hidden">
            <img width="2400" height="2400" src="/images/futures-workshop/ntocf-seal.webp" alt="" aria-hidden="true" className="absolute -right-20 -bottom-24 w-[380px] opacity-[0.06] rotate-12 pointer-events-none mix-blend-multiply" />
            <LabGrid className="relative">
              <div className="col-span-1 md:col-span-7">
                <h2 className="font-sans text-2xl md:text-3xl font-medium tracking-tight text-lab-black">Run this workshop with your team or community.</h2>
                <p className="mt-5 font-serif text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl">
                  We can develop the future scenes around your industry, city, product or strategic question. Through the workshop, we help your team make those possibilities tangible and work backward to the decisions you can make today.
                </p>
              </div>
              <div className="col-span-1 md:col-span-5 flex flex-col md:items-end justify-end gap-3 mt-6 md:mt-0">
                <a href="https://cal.com/quietloudlab/speaking-event-collaborations" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('Speaking Futures: Calendly')} className="index-button index-button-solid">
                  Talk about a workshop 
                </a>
                <a href="mailto:brandon@quietloudlab.com?subject=Designing%20with%20Futures%20Workshop" onClick={() => trackEvent('Speaking Futures: Email')} className="index-button">
                  Send an email
                </a>
              </div>
            </LabGrid>
          </div>
        </RevealText>
        <RevealText delay={0.08}>
          <p className="mt-8 text-center font-mono text-xs uppercase tracking-widest text-gray-500 leading-relaxed">
            Created and facilitated by Brandon Harwood · Presented with IxDF Dallas · Hosted by Improving Plano · Event photography by Magendran Chandrasekar
          </p>
        </RevealText>
      </section>

      <dialog ref={imageDialog} className="speaking-image-dialog" aria-label="Expanded workshop image" onClose={() => setSelectedAsset(null)} onCancel={() => setSelectedAsset(null)} onClick={event => { if (event.target === event.currentTarget) setSelectedAsset(null); }}>
        <div className="speaking-image-toolbar"><span>Workshop image</span><button type="button" onClick={() => setSelectedAsset(null)} className="index-button" aria-label="Close expanded image"><X size={18} aria-hidden="true" /> Close</button></div>
        {selectedAsset && <img src={selectedAsset.src} alt={selectedAsset.alt} />}
      </dialog>
    </PageShell>
  );
};

// --- Speaking: routes ---

const SPEAKING_ROUTES: Record<string, () => React.ReactElement> = {
  '/speaking': SpeakingPage,
  '/speaking/designing-with-futures': DesigningWithFuturesPage,
  '/speaking/uxlx-2026': UXLXDetailPage,
  '/speaking/ai-as-design-material': AIAsDesignMaterialPage,
  '/speaking/ai-as-design-material-online': AIAsDesignMaterialOnlinePage,
};

const SpeakingNotFound = () => {
  return (
    <PageShell>
      <section className="min-h-[60vh] pt-28 md:pt-40 pb-16 px-6 md:px-12 max-w-screen-xl mx-auto">
        <RevealText>
          <p className="font-mono text-sm uppercase tracking-widest text-lab-accent mb-6">
            Speaking · Not found
          </p>
        </RevealText>
        <RevealText delay={0.1}>
          <h1 className="text-4xl md:text-6xl font-sans font-medium tracking-tight text-lab-black max-w-3xl leading-tight mb-8">
            This event isn't on the list.
          </h1>
        </RevealText>
        <RevealText delay={0.2}>
          <p className="font-serif text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
            The page may have moved or was never here. Start from the Speaking hub, or get in touch directly.
          </p>
        </RevealText>
        <RevealText delay={0.25}>
          <div className="mt-10 flex flex-wrap gap-3">
            <PageLink
              to="/speaking"
              className="index-button index-button-solid"
            >
              Talks & workshops
            </PageLink>
            <PageLink
              to="/"
              className="index-button"
            >
              Home
            </PageLink>
          </div>
        </RevealText>
      </section>
    </PageShell>
  );
};

const resolveSpeakingRoute = (path: string): (() => React.ReactElement) | null => {
  const normalized = path.replace(/\/$/, '') || '/';
  return SPEAKING_ROUTES[normalized] ?? null;
};

// --- Pages & Shell ---

const PageShell = ({ children }: { children?: React.ReactNode }) => {
  const path = usePath();
  const speaking = path.startsWith('/speaking');
  useEffect(() => {
    if (!speaking || !hasNavigated()) return;
    const frame = requestAnimationFrame(() => { const heading = document.querySelector<HTMLElement>('.speaking-content h1'); heading?.setAttribute('tabindex', '-1'); heading?.focus({ preventScroll: true }); });
    return () => cancelAnimationFrame(frame);
  }, [path, speaking]);
  return (
  <div className="index-shell w-full bg-lab-white min-h-screen relative">
    <a href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus(); document.getElementById('main-content')?.scrollIntoView(); }} className="skip-link">Skip to content</a>
    <Navigation />
    <main key={path} id="main-content" tabIndex={-1} className={speaking ? "speaking-content focus:outline-none" : "focus:outline-none"}>{children}</main>
    <Footer />
  </div>
);
};

const StudioRoute = ({ path }: { path: string }) => {
  const [contactIntent, setContactIntent] = useState<ContactIntent | null>(null);
  const [contactMode, setContactMode] = useState<'call' | 'message' | null>(null);
  const enquire = (text: string) => { setContactIntent({ text, id: Date.now() }); setContactMode('message'); trackEvent('Studio enquiry'); };
  const contact = <Contact onEnquire={mode => { setContactIntent(null); setContactMode(mode); }} />;
  useEffect(() => {
    if (!hasNavigated()) return;
    const frame = requestAnimationFrame(() => document.querySelector<HTMLElement>('.studio-page h1')?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [path]);
  const shared = { navigate: navigateTo, onEnquire: enquire };
  let content: React.ReactNode;
  if (path === '/') content = <IndexHome {...shared} contact={contact} />;
  else if (path === '/contact') content = <div className="studio-page studio-contact-page"><div className="studio-contact-grid"><div className="studio-prose"><h1 tabIndex={-1}>What are you<br />exploring?</h1><p>Have a difficult interaction problem, an emerging technological capability or a product opportunity you’d like to explore?</p><p>Tell us a little about what you’re working on. We can arrange an initial conversation to understand the opportunity, explore how we might help and agree on a useful place to begin.</p><p>You’ll speak directly with Brandon.</p><div className="studio-links"><a href="mailto:brandon@quietloudlab.com">brandon@quietloudlab.com</a><button onClick={() => setContactMode('call')}>Book a conversation</button></div></div><ContactForm contactIntent={null} /></div></div>;
  else {
    const Page = path === '/practice' ? PracticePage : path === '/research' ? ResearchPage : path === '/tools' ? ToolsPage : path === '/about' ? AboutPage : path === '/privacy' ? PrivacyPage : null;
    content = <div className={`studio-page${path === '/research' ? ' studio-research-page' : ''}`}>{Page ? <Page {...shared} /> : <header className="studio-hero studio-missing"><SignalLine /><p className="studio-kicker">Page not found</p><h1 tabIndex={-1}>That page isn’t here.</h1><PageLink to="/work" className="studio-text-link">Explore the work</PageLink></header>}{path !== '/practice' && contact}</div>;
  }
  return <PageShell>{content}<ContactDialog mode={contactMode} onMode={setContactMode} contactIntent={contactIntent} /></PageShell>;
};

const WorkRoute = ({ path }: { path: string }) => {
  const [contactIntent, setContactIntent] = useState<ContactIntent | null>(null);
  const [contactMode, setContactMode] = useState<'call' | 'message' | null>(null);
  const enquire = (text: string) => {
    setContactIntent({ text, id: Date.now() });
    setContactMode('message');
    trackEvent('Work enquiry');
  };
  return <PageShell>
    <WorkPage path={path} onNavigate={navigateTo} onEnquire={enquire} closing={intent => <Contact onEnquire={mode => { if (mode === 'message') enquire(intent); else { setContactIntent(null); setContactMode('call'); } }} />} />
    <ContactDialog mode={contactMode} onMode={setContactMode} contactIntent={contactIntent} />
  </PageShell>;
};

const AlternativeRoute = ({ path }: { path: string }) => {
  const [contactIntent, setContactIntent] = useState<ContactIntent | null>(null);
  const [contactMode, setContactMode] = useState<'call' | 'message' | null>(null);
  const page = path === '/explorations/lore' ? 'lore' : 'practice';
  const enquire = (text: string) => { setContactIntent({ text, id: Date.now() }); setContactMode('message'); };
  useEffect(() => {
    if (!hasNavigated()) return;
    const frame = requestAnimationFrame(() => document.querySelector<HTMLElement>('.alt-page h1')?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [path]);
  return <PageShell><div className="alt-page"><AlternativeNavigation page={page} navigate={navigateTo} />{page === 'lore' ? <AlternativeLore navigate={navigateTo} onEnquire={enquire} /> : <AlternativePractice navigate={navigateTo} onEnquire={enquire} />}</div><ContactDialog mode={contactMode} onMode={setContactMode} contactIntent={contactIntent} /></PageShell>;
};

const App = () => {
  const requestedPath = usePath();
  const path = canonicalPath(requestedPath);
  const isInitialMount = useRef(true);

  useEffect(() => {
    applyPageMetadata(path);
  }, [path, requestedPath]);

  useScrollDepth(path);
  useColorfulTextSelection();

  useEffect(() => {
    // Scroll to hash target when hash is present on any route change
    const { hash } = routeLocation();
    if (hash) {
      const id = hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'auto' });
      });
    }

    // Track SPA pageviews on route change. Fathom auto-tracks the first
    // load via its script tag, so skip the initial mount to avoid a
    // double-count for the page the user landed on.
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    trackPageview();
  }, [path]);

  const SpeakingRoute = resolveSpeakingRoute(path);
  const page = path === '/explorations/practice' || path === '/explorations/lore'
    ? <AlternativeRoute key={path} path={path} />
    : path === '/work' || path.startsWith('/work/')
    ? <WorkRoute key={path} path={path} />
    : SpeakingRoute
    ? <SpeakingRoute />
    : path.startsWith('/speaking')
      ? <SpeakingNotFound />
      : <StudioRoute key={path} path={path} />;

  return (
    <>
      
      {page}
    </>
  );
};

startRouting(flushSync);
const root = createRoot(document.getElementById('root')!);
root.render(<MotionConfig reducedMotion="user"><App /></MotionConfig>);
