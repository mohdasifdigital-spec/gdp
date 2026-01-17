import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Pricing() {
    const navigate = useNavigate();
    const [billingCycle, setBillingCycle] = useState('monthly');

    const plans = [
        {
            name: "Starter",
            price: billingCycle === 'monthly' ? "499" : "399",
            description: "Perfect for small businesses just starting out.",
            features: [
                "1,000 Verified Leads/mo",
                "Basic Email Support",
                "Standard Export Formats",
                "Access to Client Portal"
            ],
            notIncluded: [
                "Advanced Analytics",
                "Dedicated Success Manager",
                "API Access"
            ],
            recommended: false
        },
        {
            name: "Growth",
            price: billingCycle === 'monthly' ? "999" : "799",
            description: "Ideal for growing teams needing deeper insights.",
            features: [
                "5,000 Verified Leads/mo",
                "Priority Email Support",
                "All Export Formats",
                "Real-time Analytics Dashboard",
                "CRM Integration"
            ],
            notIncluded: [
                "Dedicated Success Manager",
                "API Access"
            ],
            recommended: true
        },
        {
            name: "Enterprise",
            price: "Custom",
            description: "For large organizations with specific needs.",
            features: [
                "Unlimited Leads",
                "24/7 Phone & Email Support",
                "Custom Integrations",
                "Dedicated Success Manager",
                "Full API Access",
                "White-label Reports"
            ],
            notIncluded: [],
            recommended: false
        }
    ];

    return (
        <div style={{ paddingTop: '100px', paddingBottom: '100px', fontFamily: 'var(--font-body)', background: '#F8FAFC', minHeight: '100vh' }}>

            <div style={{ textAlign: 'center', marginBottom: '60px', padding: '0 5%' }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Simple, Transparent <span style={{ color: 'var(--primary)' }}>Pricing</span></h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '40px' }}>
                    Choose the plan that fits your business needs. No hidden fees.
                </p>

                {/* Billing Toggle */}
                <div style={{ display: 'inline-flex', background: 'white', padding: '4px', borderRadius: 'full', border: '1px solid var(--border-color)', borderRadius: '50px' }}>
                    {['monthly', 'yearly'].map((cycle) => (
                        <button
                            key={cycle}
                            onClick={() => setBillingCycle(cycle)}
                            style={{
                                padding: '10px 24px',
                                borderRadius: '50px',
                                border: 'none',
                                background: billingCycle === cycle ? 'var(--primary)' : 'transparent',
                                color: billingCycle === cycle ? 'white' : 'var(--text-body)',
                                fontWeight: '500',
                                cursor: 'pointer',
                                transition: 'all 0.3s'
                            }}
                        >
                            {cycle.charAt(0).toUpperCase() + cycle.slice(1)} {cycle === 'yearly' && <span style={{ fontSize: '0.8em', marginLeft: '4px', opacity: 0.9 }}>(-20%)</span>}
                        </button>
                    ))}
                </div>
            </div>

            {/* Pricing Cards */}
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '0 5%',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '30px',
                alignItems: 'flex-start'
            }}>
                {plans.map((plan, index) => (
                    <div key={index} style={{
                        background: 'white',
                        borderRadius: '24px',
                        padding: '40px',
                        border: plan.recommended ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                        position: 'relative',
                        boxShadow: plan.recommended ? '0 20px 40px -10px rgba(0, 102, 204, 0.15)' : 'var(--shadow-sm)'
                    }}>
                        {plan.recommended && (
                            <div style={{
                                position: 'absolute',
                                top: '-12px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                background: 'var(--primary)',
                                color: 'white',
                                padding: '4px 16px',
                                borderRadius: '20px',
                                fontSize: '0.85rem',
                                fontWeight: '600'
                            }}>
                                MOST POPULAR
                            </div>
                        )}

                        <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{plan.name}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', minHeight: '40px' }}>{plan.description}</p>

                        <div style={{ margin: '30px 0', display: 'flex', alignItems: 'baseline' }}>
                            <span style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--text-heading)' }}>
                                {plan.price === "Custom" ? "" : "$"}
                                {plan.price}
                            </span>
                            {plan.price !== "Custom" && <span style={{ color: 'var(--text-muted)', marginLeft: '8px' }}>/mo</span>}
                        </div>

                        <button
                            onClick={() => navigate('/signup')}
                            style={{
                                width: '100%',
                                padding: '16px',
                                borderRadius: '12px',
                                border: 'none',
                                background: plan.recommended ? 'var(--primary)' : '#1e293b',
                                color: 'white',
                                fontWeight: '600',
                                fontSize: '1rem',
                                cursor: 'pointer',
                                marginBottom: '32px',
                                transition: 'background 0.2s'
                            }}
                        >
                            {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
                        </button>

                        <div style={{ display: 'grid', gap: '16px' }}>
                            {plan.features.map((feature, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem', color: 'var(--text-body)' }}>
                                    <div style={{ background: '#E0F2FE', padding: '4px', borderRadius: '50%', display: 'flex' }}>
                                        <Check size={14} color="var(--primary)" strokeWidth={3} />
                                    </div>
                                    {feature}
                                </div>
                            ))}
                            {plan.notIncluded.map((feature, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem', color: '#94a3b8' }}>
                                    <div style={{ background: '#F1F5F9', padding: '4px', borderRadius: '50%', display: 'flex' }}>
                                        <X size={14} color="#94a3b8" />
                                    </div>
                                    {feature}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
