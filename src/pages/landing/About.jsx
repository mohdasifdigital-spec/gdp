import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function About() {
    const navigate = useNavigate();

    return (
        <div style={{ paddingTop: '100px', paddingBottom: '100px', fontFamily: 'var(--font-body)' }}>
            <section style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 5%' }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '30px', textAlign: 'center' }}>
                    Driving Growth for <span style={{ color: 'var(--primary)' }}>Digital Businesses</span>
                </h1>

                <div style={{ fontSize: '1.25rem', lineHeight: '1.8', color: 'var(--text-body)', marginBottom: '80px', textAlign: 'center' }}>
                    <p style={{ marginBottom: '24px' }}>
                        At <strong>Global Digital Projects</strong>, we believe that B2B lead generation shouldn't be a guessing game.
                        It should be a predictable, scalable revenue engine.
                    </p>
                    <p>
                        Founded in 2024, our mission is to empower digital agencies and sales teams with high-quality, verified data
                        and intelligent automation tools. We don't just provide leads; we provide opportunities.
                    </p>
                </div>
            </section>

            {/* Stats Section */}
            <section style={{ background: '#0F172A', color: 'white', padding: '80px 5%' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px', textAlign: 'center' }}>
                    {[
                        { label: "Active Clients", value: "500+" },
                        { label: "Leads Generated", value: "2M+" },
                        { label: "Countries Served", value: "30+" },
                        { label: "Team Members", value: "50+" }
                    ].map((stat, i) => (
                        <div key={i}>
                            <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '8px' }}>{stat.value}</div>
                            <div style={{ fontSize: '1.1rem', opacity: 0.8 }}>{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Team / Culture / Values - Placeholder */}
            <section style={{ padding: '100px 5%', maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '24px' }}>Our Core Values</h2>
                        <ul style={{ display: 'grid', gap: '20px', fontSize: '1.1rem', color: 'var(--text-body)' }}>
                            <li><strong>Quality First:</strong> We prioritize data accuracy over volume. Every lead is verified.</li>
                            <li><strong>Transparency:</strong> No hidden costs. Clear reporting. Honest partnerships.</li>
                            <li><strong>Innovation:</strong> We leverage the latest AI and data mining tech to stay ahead.</li>
                            <li><strong>Client Success:</strong> Your growth is our primary metric of success.</li>
                        </ul>
                    </div>
                    <div>
                        <div style={{
                            height: '400px',
                            background: 'linear-gradient(135deg, #E2E8F0 0%, #CBD5E1 100%)',
                            borderRadius: '24px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#64748B'
                        }}>
                            Team Photo Placeholder
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
