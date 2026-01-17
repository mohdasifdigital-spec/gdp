import { createContext, useContext, useReducer, useEffect } from 'react';

const LeadContext = createContext(null);

// Demo leads for testing
const DEMO_LEADS = [
    {
        id: 'lead-1',
        data: {
            company_name: 'Tech Solutions Inc',
            owner_name: 'Michael Johnson',
            email: 'michael@techsolutions.com',
            phone: '+1-555-0101',
            website: 'https://techsolutions.com',
            city: 'New York',
            state: 'NY',
            industry: 'Technology',
            budget: '$5000 - $10000',
            notes: 'Interested in website redesign',
        },
        leadType: 'web',
        status: 'hot',
        isDuplicate: false,
        duplicateOf: null,
        uploadedBy: 'emp-1',
        assignedTo: 'client-1',
        createdAt: '2024-01-09T10:00:00Z',
    },
    {
        id: 'lead-2',
        data: {
            company_name: 'Healthcare Plus',
            owner_name: 'Sarah Williams',
            email: 'sarah@healthcareplus.com',
            phone: '+1-555-0102',
            website: 'https://healthcareplus.com',
            city: 'Los Angeles',
            state: 'CA',
            industry: 'Healthcare',
            budget: '$10000 - $25000',
            notes: 'Looking for SEO services',
        },
        leadType: 'seo',
        status: 'warm',
        isDuplicate: false,
        duplicateOf: null,
        uploadedBy: 'emp-1',
        assignedTo: 'client-1',
        createdAt: '2024-01-09T11:00:00Z',
    },
    {
        id: 'lead-3',
        data: {
            company_name: 'Finance Corp',
            owner_name: 'David Brown',
            email: 'david@financecorp.com',
            phone: '+1-555-0103',
            website: 'https://financecorp.com',
            city: 'Chicago',
            state: 'IL',
            industry: 'Finance',
            budget: '$25000+',
            notes: 'Needs mobile app development',
        },
        leadType: 'app',
        status: 'new',
        isDuplicate: false,
        duplicateOf: null,
        uploadedBy: 'emp-1',
        assignedTo: null,
        createdAt: '2024-01-09T12:00:00Z',
    },
];

const initialState = {
    leads: [],
    loading: true,
};

function leadReducer(state, action) {
    switch (action.type) {
        case 'INIT':
            return {
                ...state,
                leads: action.payload,
                loading: false,
            };
        case 'ADD_LEAD':
            return {
                ...state,
                leads: [...state.leads, action.payload],
            };
        case 'ADD_LEADS':
            return {
                ...state,
                leads: [...state.leads, ...action.payload],
            };
        case 'UPDATE_LEAD':
            return {
                ...state,
                leads: state.leads.map(l => l.id === action.payload.id ? action.payload : l),
            };
        case 'DELETE_LEAD':
            return {
                ...state,
                leads: state.leads.filter(l => l.id !== action.payload),
            };
        default:
            return state;
    }
}

export function LeadProvider({ children }) {
    const [state, dispatch] = useReducer(leadReducer, initialState);

    useEffect(() => {
        const savedLeads = localStorage.getItem('gdp_leads');
        const leads = savedLeads ? JSON.parse(savedLeads) : DEMO_LEADS;

        if (!savedLeads) {
            localStorage.setItem('gdp_leads', JSON.stringify(DEMO_LEADS));
        }

        dispatch({ type: 'INIT', payload: leads });
    }, []);

    const saveLeads = (leads) => {
        localStorage.setItem('gdp_leads', JSON.stringify(leads));
    };

    // Check for duplicate based on email, phone, or company+owner combo
    const checkDuplicate = (leadData) => {
        const duplicates = state.leads.filter(lead => {
            const emailMatch = leadData.email && lead.data.email &&
                leadData.email.toLowerCase() === lead.data.email.toLowerCase();
            const phoneMatch = leadData.phone && lead.data.phone &&
                leadData.phone.replace(/\D/g, '') === lead.data.phone.replace(/\D/g, '');
            const companyOwnerMatch = leadData.company_name && leadData.owner_name &&
                lead.data.company_name?.toLowerCase() === leadData.company_name.toLowerCase() &&
                lead.data.owner_name?.toLowerCase() === leadData.owner_name.toLowerCase();

            return emailMatch || phoneMatch || companyOwnerMatch;
        });

        return duplicates.length > 0 ? duplicates[0] : null;
    };

    const addLead = (leadData, uploadedBy, leadType = 'web') => {
        const duplicateOf = checkDuplicate(leadData);

        const newLead = {
            id: `lead-${Date.now()}`,
            data: leadData,
            leadType,
            status: 'new',
            isDuplicate: !!duplicateOf,
            duplicateOf: duplicateOf?.id || null,
            uploadedBy,
            assignedTo: null,
            createdAt: new Date().toISOString(),
        };

        const updatedLeads = [...state.leads, newLead];
        saveLeads(updatedLeads);
        dispatch({ type: 'ADD_LEAD', payload: newLead });

        return { lead: newLead, isDuplicate: !!duplicateOf, duplicateOf };
    };

    const addBulkLeads = (leadsData, uploadedBy, leadType = 'web') => {
        const newLeads = leadsData.map(leadData => {
            const duplicateOf = checkDuplicate(leadData);

            return {
                id: `lead-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                data: leadData,
                leadType,
                status: 'new',
                isDuplicate: !!duplicateOf,
                duplicateOf: duplicateOf?.id || null,
                uploadedBy,
                assignedTo: null,
                createdAt: new Date().toISOString(),
            };
        });

        const updatedLeads = [...state.leads, ...newLeads];
        saveLeads(updatedLeads);
        dispatch({ type: 'ADD_LEADS', payload: newLeads });

        return newLeads;
    };

    const updateLead = (leadId, updates) => {
        const lead = state.leads.find(l => l.id === leadId);
        if (!lead) return null;

        const updatedLead = { ...lead, ...updates };
        const updatedLeads = state.leads.map(l => l.id === leadId ? updatedLead : l);
        saveLeads(updatedLeads);
        dispatch({ type: 'UPDATE_LEAD', payload: updatedLead });

        return updatedLead;
    };

    const deleteLead = (leadId) => {
        const updatedLeads = state.leads.filter(l => l.id !== leadId);
        saveLeads(updatedLeads);
        dispatch({ type: 'DELETE_LEAD', payload: leadId });
    };

    const assignLead = (leadId, clientId) => {
        return updateLead(leadId, { assignedTo: clientId });
    };

    const getLeadsByEmployee = (employeeId) => {
        return state.leads.filter(l => l.uploadedBy === employeeId);
    };

    const getLeadsByClient = (clientId) => {
        return state.leads.filter(l => l.assignedTo === clientId);
    };

    const getUnassignedLeads = () => {
        return state.leads.filter(l => !l.assignedTo);
    };

    const getLeadsByType = (leadType) => {
        return state.leads.filter(l => l.leadType === leadType);
    };

    const getLeadStats = () => {
        const today = new Date().toDateString();
        const thisWeek = new Date();
        thisWeek.setDate(thisWeek.getDate() - 7);

        return {
            total: state.leads.length,
            today: state.leads.filter(l => new Date(l.createdAt).toDateString() === today).length,
            thisWeek: state.leads.filter(l => new Date(l.createdAt) >= thisWeek).length,
            assigned: state.leads.filter(l => l.assignedTo).length,
            unassigned: state.leads.filter(l => !l.assignedTo).length,
            duplicates: state.leads.filter(l => l.isDuplicate).length,
            byType: {
                web: state.leads.filter(l => l.leadType === 'web').length,
                seo: state.leads.filter(l => l.leadType === 'seo').length,
                app: state.leads.filter(l => l.leadType === 'app').length,
                smo: state.leads.filter(l => l.leadType === 'smo').length,
            },
            byStatus: {
                new: state.leads.filter(l => l.status === 'new').length,
                hot: state.leads.filter(l => l.status === 'hot').length,
                warm: state.leads.filter(l => l.status === 'warm').length,
                cold: state.leads.filter(l => l.status === 'cold').length,
            },
        };
    };

    const value = {
        ...state,
        addLead,
        addBulkLeads,
        updateLead,
        deleteLead,
        assignLead,
        checkDuplicate,
        getLeadsByEmployee,
        getLeadsByClient,
        getUnassignedLeads,
        getLeadsByType,
        getLeadStats,
    };

    return (
        <LeadContext.Provider value={value}>
            {children}
        </LeadContext.Provider>
    );
}

export function useLeads() {
    const context = useContext(LeadContext);
    if (!context) {
        throw new Error('useLeads must be used within a LeadProvider');
    }
    return context;
}

export default LeadContext;
