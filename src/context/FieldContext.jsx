import { createContext, useContext, useReducer, useEffect } from 'react';

const FieldContext = createContext(null);

// Default system fields
const DEFAULT_FIELDS = [
    { id: 'company_name', name: 'Company Name', key: 'company_name', type: 'text', required: true, isDefault: true, order: 1 },
    { id: 'owner_name', name: 'Owner Name', key: 'owner_name', type: 'text', required: true, isDefault: true, order: 2 },
    { id: 'email', name: 'Email', key: 'email', type: 'email', required: true, isDefault: true, order: 3 },
    { id: 'phone', name: 'Phone', key: 'phone', type: 'phone', required: true, isDefault: true, order: 4 },
    { id: 'website', name: 'Website', key: 'website', type: 'url', required: false, isDefault: true, order: 5 },
    { id: 'address', name: 'Address', key: 'address', type: 'textarea', required: false, isDefault: true, order: 6 },
    { id: 'city', name: 'City', key: 'city', type: 'text', required: false, isDefault: true, order: 7 },
    { id: 'state', name: 'State', key: 'state', type: 'text', required: false, isDefault: true, order: 8 },
    { id: 'industry', name: 'Industry', key: 'industry', type: 'dropdown', required: false, isDefault: true, order: 9, options: ['Technology', 'Healthcare', 'Finance', 'Retail', 'Manufacturing', 'Real Estate', 'Education', 'Other'] },
    { id: 'budget', name: 'Budget', key: 'budget', type: 'dropdown', required: false, isDefault: true, order: 10, options: ['< $1000', '$1000 - $5000', '$5000 - $10000', '$10000 - $25000', '$25000+'] },
    { id: 'notes', name: 'Notes', key: 'notes', type: 'textarea', required: false, isDefault: true, order: 11 },
];

const initialState = {
    fields: [],
    loading: true,
};

function fieldReducer(state, action) {
    switch (action.type) {
        case 'INIT':
            return {
                ...state,
                fields: action.payload,
                loading: false,
            };
        case 'ADD_FIELD':
            return {
                ...state,
                fields: [...state.fields, action.payload],
            };
        case 'UPDATE_FIELD':
            return {
                ...state,
                fields: state.fields.map(f => f.id === action.payload.id ? action.payload : f),
            };
        case 'DELETE_FIELD':
            return {
                ...state,
                fields: state.fields.filter(f => f.id !== action.payload),
            };
        case 'REORDER_FIELDS':
            return {
                ...state,
                fields: action.payload,
            };
        default:
            return state;
    }
}

export function FieldProvider({ children }) {
    const [state, dispatch] = useReducer(fieldReducer, initialState);

    useEffect(() => {
        const savedFields = localStorage.getItem('gdp_fields');
        const fields = savedFields ? JSON.parse(savedFields) : DEFAULT_FIELDS;

        if (!savedFields) {
            localStorage.setItem('gdp_fields', JSON.stringify(DEFAULT_FIELDS));
        }

        dispatch({ type: 'INIT', payload: fields });
    }, []);

    const saveFields = (fields) => {
        localStorage.setItem('gdp_fields', JSON.stringify(fields));
    };

    const addField = (fieldData) => {
        const newField = {
            id: `field-${Date.now()}`,
            key: fieldData.name.toLowerCase().replace(/\s+/g, '_'),
            isDefault: false,
            order: state.fields.length + 1,
            createdAt: new Date().toISOString(),
            ...fieldData,
        };

        const updatedFields = [...state.fields, newField];
        saveFields(updatedFields);
        dispatch({ type: 'ADD_FIELD', payload: newField });

        return newField;
    };

    const updateField = (fieldId, updates) => {
        const field = state.fields.find(f => f.id === fieldId);
        if (!field) return null;

        const updatedField = { ...field, ...updates };
        const updatedFields = state.fields.map(f => f.id === fieldId ? updatedField : f);
        saveFields(updatedFields);
        dispatch({ type: 'UPDATE_FIELD', payload: updatedField });

        return updatedField;
    };

    const deleteField = (fieldId) => {
        const field = state.fields.find(f => f.id === fieldId);
        if (!field || field.isDefault) return false; // Can't delete default fields

        const updatedFields = state.fields.filter(f => f.id !== fieldId);
        saveFields(updatedFields);
        dispatch({ type: 'DELETE_FIELD', payload: fieldId });

        return true;
    };

    const reorderFields = (newOrder) => {
        const reorderedFields = newOrder.map((id, index) => {
            const field = state.fields.find(f => f.id === id);
            return { ...field, order: index + 1 };
        });

        saveFields(reorderedFields);
        dispatch({ type: 'REORDER_FIELDS', payload: reorderedFields });
    };

    const getFieldsByOrder = () => {
        return [...state.fields].sort((a, b) => a.order - b.order);
    };

    const getRequiredFields = () => {
        return state.fields.filter(f => f.required);
    };

    const value = {
        ...state,
        addField,
        updateField,
        deleteField,
        reorderFields,
        getFieldsByOrder,
        getRequiredFields,
    };

    return (
        <FieldContext.Provider value={value}>
            {children}
        </FieldContext.Provider>
    );
}

export function useFields() {
    const context = useContext(FieldContext);
    if (!context) {
        throw new Error('useFields must be used within a FieldProvider');
    }
    return context;
}

export default FieldContext;
