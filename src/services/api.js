const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api/grievances';

export const getGrievances = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error('Failed to fetch grievances');
    }
    return response.json();
};

export const createGrievance = async (grievanceData) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(grievanceData),
    });
    if (!response.ok) {
        throw new Error('Failed to create grievance');
    }
    return response.json();
};

export const updateGrievanceStatus = async (id, status) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
    });
    if (!response.ok) {
        throw new Error('Failed to update status');
    }
    return response.json();
};
