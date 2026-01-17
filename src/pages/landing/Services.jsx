import React from 'react';
import { Layout, Globe, Search, BarChart3, Mail, MessageSquare, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Services() {
    const navigate = useNavigate();

    const services = [
        {
            icon: <Search size={32} />,
            title: "SEO Optimization",
            description: "Improve your search engine rankings and drive organic traffic with our data-driven SEO strategies."
        },
        {
            icon: <Mail size={32} />,
            title: "Cold Email Outreach",
            description: "Reach your ideal clients directly with personalized, high-conversion cold email campaigns."
        },
        {
            icon: <BarChart3 size={32} />,
            title: "Lead Generation",
            description: "Get a consistent stream of qualified B2B leads tailored to your specific industry and niche."
        },
        {
            icon: <Globe size={32} />,
            title: "Digital Consulting",
            description: "Expert guidance on digital transformation, strategy, and technology implementation."
        },
        {
            icon: <Layout size={32} />,
            title: "Web Development",
            description: "Custom, high-performance websites designed to convert visitors into loyal customers."
        },
        {
            icon: <MessageSquare size={32} />,
            title: "Social Media Marketing",
            description: "Build a strong brand presence and engage with your audience effectively across all platforms."
        }
    ];

    return (
        <div className="page-container" style={{ paddingTop: '80px', paddingBottom: '80px', fontFamily: 'var(--font-body)' }}>
            {/* Hero Section */}
            <section style={{ textAlign: 'center', padding: '60px 5%', maxWidth: '1200px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Our <span style={{ color: 'var(--primary)' }}>Services</span></h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto 60px' }}>
                    Comprehensive digital solutions designed to accelerate your business growth. From lead generation to technical execution.
                </p>
            </section>

            {/* Services Grid */}
            <section style={{ padding: '0 5% 80px', maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    {services.map((service, index) => (
                        <div key={index} style={{
                            padding: '40px',
                            borderRadius: '20px',
                            background: 'white', // Card look
                            border: '1px solid var(--border-color)',
                            boxShadow: 'var(--shadow-sm)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            cursor: 'pointer'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                                e.currentTarget.style.borderColor = 'var(--primary-light)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                                e.currentTarget.style.borderColor = 'var(--border-color)';
                            }}
                        >
                            <div style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '12px',
                                background: 'rgba(0, 102, 204, 0.1)',
                                color: 'var(--primary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '24px'
                            }}>
                                {service.icon}
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>{service.title}</h3>
                            <p style={{ color: 'var(--text-body)', lineHeight: '1.6', marginBottom: '24px' }}>
                                {service.description}
                            </p>
                            <div style={{ display: 'flex', alignItems: 'center', color: 'var(--primary)', fontWeight: '600', gap: '8px' }}>
                                Learn More <ArrowRight size={16} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section style={{ padding: '80px 5%', background: '#F8FAFC', textAlign: 'center' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Ready to Scale Your Business?</h2>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '40px' }}>
                        Join hundreds of businesses that trust Global Digital Projects for their growth.
                    </p>
                    <button
                        onClick={() => navigate('/signup')}
                        style={{
                            padding: '16px 32px',
                            background: 'var(--primary)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            boxShadow: '0 4px 6px rgba(0, 102, 204, 0.3)'
                        }}
                    >
                        Get Started Today
                    </button>
                </div>
            </section>
        </div>
    );
}
