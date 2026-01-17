import { useNavigate, Link } from 'react-router-dom';
import {
    ChevronDown,
    ChevronRight,
    Star,
    CheckCircle2,
    ArrowUpRight,
    Plus,
    X,
    Play
} from 'lucide-react';
import { useState } from 'react';

export default function Home() {
    const navigate = useNavigate();
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    const companies = [
        "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
        "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tesla_Motors.svg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Uber_logo_2018.svg/2560px-Uber_logo_2018.svg.png"
    ];

    return (
        <div style={{ background: 'white', color: 'var(--lead-black)', minHeight: '100vh', fontFamily: 'var(--font-body)' }}>
            {/* Header */}
            <header style={{
                padding: '20px 5%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                position: 'sticky',
                top: 0,
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(12px)',
                zIndex: 1000,
                borderBottom: '1px solid var(--border-color)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <img
                        src="https://globaldigitalprojects.com/wp-content/uploads/2024/06/cropped-Global-DP-Logo-300x90.png"
                        alt="Logo"
                        style={{ height: '32px', filter: 'brightness(0)' }}
                    />
                </div>

                <nav style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                    <Link to="/services" style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-body)', textDecoration: 'none' }}>
                        Services
                    </Link>
                    <Link to="/pricing" style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-body)', textDecoration: 'none' }}>
                        Pricing
                    </Link>
                    <Link to="/about" style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-body)', textDecoration: 'none' }}>
                        About
                    </Link>
                </nav>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <button className="btn" onClick={() => navigate('/login')} style={{ background: 'transparent', color: 'var(--text-body)', border: 'none', fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer' }}>
                        Sign In
                    </button>
                    <button className="btn btn-primary" onClick={() => navigate('/signup')} style={{ padding: '12px 24px' }}>
                        Sign Up <ArrowUpRight size={18} />
                    </button>
                </div>
            </header>

            {/* Hero Section */}
            <main>
                <section style={{
                    padding: '120px 5% 80px',
                    textAlign: 'left',
                    maxWidth: '1300px',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: '1.2fr 1fr',
                    alignItems: 'center',
                    gap: '60px'
                }}>
                    <div>
                        <h1 style={{
                            fontSize: '5rem',
                            lineHeight: 1.1,
                            marginBottom: '24px',
                            letterSpacing: '-0.03em'
                        }}>
                            Get <span style={{ color: 'var(--primary)' }}>B2B Leads</span><br />
                            on Demand.
                        </h1>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
                            <div style={{ display: 'flex' }}>
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        background: `#E2E8F0 url(https://i.pravatar.cc/100?img=${i + 10}) center/cover`,
                                        border: '3px solid white',
                                        marginLeft: i > 0 ? '-12px' : 0
                                    }} />
                                ))}
                            </div>
                            <span style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-body)' }}>
                                Trusted by over 500+ business owners
                            </span>
                        </div>

                        <div style={{ display: 'flex', gap: '4px', color: 'var(--primary)', marginBottom: '40px' }}>
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={24} fill="currentColor" />)}
                        </div>

                        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                            {/* Badges placeholder */}
                            <div style={{ height: '60px', width: '60px', background: '#F8FAFC', borderRadius: '12px' }}></div>
                            <div style={{ height: '80px', width: '60px', background: '#F8FAFC', borderRadius: '12px', border: '1px solid var(--primary)', position: 'relative' }}>
                                <div style={{ background: '#FF4444', color: 'white', fontSize: '0.6rem', padding: '2px 4px', position: 'absolute', top: '-8px', left: '50%', transform: 'translateX(-50%)', borderRadius: '4px' }}>SUMMER</div>
                                <div style={{ fontSize: '0.7rem', textAlign: 'center', marginTop: '30px', fontWeight: 700 }}>High Performer</div>
                                <div style={{ fontSize: '0.8rem', textAlign: 'center' }}>2025</div>
                            </div>
                        </div>

                        <div style={{ marginTop: '40px', textAlign: 'right' }}>
                            <p style={{ fontSize: '1.2rem', color: 'var(--text-body)', lineHeight: 1.6, textAlign: 'left', marginBottom: '32px' }}>
                                Streamline Your Lead Generation:<br />
                                <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Leverage our AI-powered lead generation to connect with in-market buyers.</span>
                            </p>
                            <button className="btn btn-primary" onClick={() => navigate('/signup')} style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
                                Book a Call Now <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '50%', padding: '4px', marginLeft: '8px' }}><Play size={14} fill="white" /></div>
                            </button>
                        </div>
                    </div>

                    {/* Hero Visual - Abstract Gradient or Dashboard preview */}
                    <div style={{
                        height: '600px',
                        background: 'radial-gradient(circle at center, rgba(43, 89, 255, 0.1) 0%, transparent 70%)',
                        position: 'relative'
                    }}>
                        {/* Abstract visual elements would go here */}
                    </div>
                </section>

                {/* Features / Why Leadbird */}
                <section style={{ padding: '100px 5%', background: '#F9FAFB' }}>
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h2 style={{ fontSize: '3.5rem' }}>Why <span style={{ color: 'var(--primary)' }}>Global Digital Projects?</span></h2>
                    </div>

                    <div style={{
                        maxWidth: '1200px',
                        margin: '0 auto',
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr 1fr',
                        gap: '32px'
                    }}>
                        {[
                            { icon: '💳', title: 'Only Pay Per Lead', desc: 'Launch your cold email campaigns with us and pay only for the meeting-ready leads we generate' },
                            { icon: '🔄', title: 'No Monthly Retainers', desc: 'We charge only for the meeting-ready leads we deliver, with no monthly retainers. That\'s how confident we are in our process' },
                            { icon: '👨‍💼', title: 'Work With Experts', desc: 'Work with a dedicated customer success manager who will personally onboard you, provide weekly reports, and conduct monthly check-in calls.' }
                        ].map((item, i) => (
                            <div key={i} style={{
                                background: i === 1 ? 'white' : 'transparent', // Middle card white
                                border: '1px solid var(--border-color)',
                                borderRadius: '24px',
                                padding: '48px 32px',
                                textAlign: 'center',
                                position: 'relative',
                                boxShadow: i === 1 ? '0 20px 40px -10px rgba(0,0,0,0.08)' : 'none',
                                transform: i === 1 ? 'scale(1.05)' : 'none',
                                zIndex: i === 1 ? 2 : 1
                            }}>
                                <div style={{ fontSize: '3rem', marginBottom: '24px' }}>{item.icon}</div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>{item.title}</h3>
                                <p style={{ color: 'var(--text-body)', lineHeight: 1.6 }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Case Studies */}
                <section style={{ padding: '120px 5%' }}>
                    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                        <h2 style={{ fontSize: '3.5rem', marginBottom: '80px' }}>Case <span style={{ color: 'var(--primary)' }}>Studies</span></h2>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '80px', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ fontSize: '2.5rem', lineHeight: 1.2, marginBottom: '24px' }}>
                                    How We Generated 35 Leads For An RPA Provider
                                </h3>
                                <p style={{ fontSize: '1.1rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '40px' }}>
                                    We created individual campaigns that showed a relevant use case according to the prospects title.
                                </p>
                                <button className="btn btn-primary" style={{ background: '#212121', padding: '16px 32px' }}>
                                    View Case Study <ArrowUpRight size={18} />
                                </button>

                                <div style={{ display: 'flex', gap: '24px', marginTop: '40px' }}>
                                    <button style={{
                                        width: '48px', height: '48px', borderRadius: '50%', border: 'none', background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
                                    }}><ChevronRight size={24} style={{ transform: 'rotate(180deg)' }} /></button>
                                    <button style={{
                                        width: '48px', height: '48px', borderRadius: '50%', border: 'none', background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
                                    }}><ChevronRight size={24} /></button>
                                </div>
                            </div>

                            <div style={{
                                background: '#0f172a', /* Dark blue background like screenshot */
                                padding: '40px',
                                borderRadius: '12px'
                            }}>
                                <img
                                    src="/assets/images/email-snap-1.png"/* Placeholder for the screenshot provided */
                                    alt="Email Case Study"
                                    style={{ width: '100%', borderRadius: '4px', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
                                />
                            </div>
                        </div>

                        {/* Testimonial slider part */}
                        <div style={{ marginTop: '160px' }}>
                            <h2 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Real <span style={{ color: 'var(--primary)' }}>People.</span> Real <span style={{ color: 'var(--primary)' }}>Results.</span></h2>
                            <p style={{ fontSize: '1.2rem', color: 'var(--text-body)', marginBottom: '60px' }}>With over 100+ Active Clients and 5,000+ users across our SaaS companies</p>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                                <div style={{ background: '#F8FAFC', padding: '40px', borderRadius: '24px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                                        <div>
                                            <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '8px' }}>ZYCADA, $19M SERIES B</div>
                                            {/* Abstract logo shapes */}
                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                <div style={{ width: 0, height: 0, borderLeft: '15px solid transparent', borderRight: '15px solid transparent', borderBottom: '26px solid #212121' }}></div>
                                                <div style={{ width: 0, height: 0, borderLeft: '15px solid transparent', borderRight: '15px solid transparent', borderTop: '26px solid var(--primary)' }}></div>
                                            </div>
                                        </div>
                                        <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Client" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }} />
                                    </div>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 500, lineHeight: 1.4 }}>
                                        "We've tried other firms and didn't see results until Global Digital Projects."
                                    </p>
                                </div>

                                <div style={{ background: '#F8FAFC', padding: '40px', borderRadius: '24px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                                        <div>
                                            <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '8px' }}>AMMO STUDIO</div>
                                            {/* Abstract logo shapes */}
                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                <div style={{ width: 0, height: 0, borderLeft: '15px solid transparent', borderRight: '15px solid transparent', borderBottom: '26px solid #212121' }}></div>
                                                <div style={{ width: 0, height: 0, borderLeft: '15px solid transparent', borderRight: '15px solid transparent', borderTop: '26px solid var(--primary)' }}></div>
                                            </div>
                                        </div>
                                    </div>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 500, lineHeight: 1.4 }}>
                                        "The leads are all pretty high quality. We even got a close out of it!"
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section style={{ padding: '100px 5%' }}>
                    <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '80px' }}>
                        <div>
                            <h2 style={{ fontSize: '3rem', lineHeight: 1.1 }}>
                                Your <span style={{ color: 'var(--primary)' }}>Frequently Asked Questions</span>, Answered.
                            </h2>
                        </div>
                        <div>
                            {[
                                "How does the pay-per-meeting-ready-lead model work?",
                                "What is a \"meeting-ready-lead\"?",
                                "What if the lead isn't qualified?",
                                "How quickly can I expect results from your campaigns?",
                                "Do you offer any guarantees?",
                                "What kind of support will I receive during my campaign?"
                            ].map((q, i) => (
                                <div key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <button
                                        onClick={() => toggleFaq(i)}
                                        style={{
                                            width: '100%',
                                            padding: '32px 0',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            textAlign: 'left'
                                        }}
                                    >
                                        <span style={{ fontSize: '1.25rem', fontWeight: 500 }}>{q}</span>
                                        {openFaq === i ? <X size={24} /> : <Plus size={24} />}
                                    </button>
                                    {openFaq === i && (
                                        <div style={{ paddingBottom: '32px', color: 'var(--text-body)', lineHeight: 1.6 }}>
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            {/* Same Footer */}
            <footer style={{ background: '#181818', color: 'white', padding: '100px 8% 60px' }}>
                {/* ... (Footer content same as before) */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: '4rem', marginBottom: '80px' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2rem' }}>
                            <img
                                src="https://globaldigitalprojects.com/wp-content/uploads/2024/06/cropped-Global-DP-Logo-300x90.png"
                                alt="Logo"
                                style={{ height: '32px', filter: 'brightness(0) invert(1)' }}
                            />
                        </div>
                        <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                            The premium B2B lead generation portal <br />
                            for digital agencies and sales teams.
                        </p>
                    </div>
                    <div>
                        <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '2rem' }}>Company</h4>
                        <div style={{ display: 'grid', gap: '1.25rem' }}>
                            <a href="#" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>About</a>
                            <a href="#" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>Careers</a>
                            <a href="#" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>Blog</a>
                        </div>
                    </div>
                    <div>
                        <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '2rem' }}>Resources</h4>
                        <div style={{ display: 'grid', gap: '1.25rem' }}>
                            <a href="#" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>Help Center</a>
                            <a href="#" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>API Docs</a>
                            <a href="#" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>Community</a>
                        </div>
                    </div>
                    <div>
                        <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '2rem' }}>Legal</h4>
                        <div style={{ display: 'grid', gap: '1.25rem' }}>
                            <a href="#" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>Privacy</a>
                            <a href="#" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>Terms</a>
                            <a href="#" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>Cookie Policy</a>
                        </div>
                    </div>
                </div>
                <div style={{
                    paddingTop: '40px',
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    color: 'rgba(255,255,255,0.3)',
                    fontSize: '0.9rem'
                }}>
                    <p>© 2024 Global Digital Projects. All rights reserved.</p>
                    <div style={{ display: 'flex', gap: '2rem' }}>
                        <a href="#" style={{ color: 'inherit' }}>Twitter</a>
                        <a href="#" style={{ color: 'inherit' }}>LinkedIn</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}


