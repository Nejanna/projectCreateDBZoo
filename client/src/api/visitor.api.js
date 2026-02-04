import api from './axios'; 

export const getVisitors = () => api.get('/visitor'); 
export const getVisitorById = (id) => api.get(`/visitor/${id}`);
export const createVisitor = (data) => api.post('/visitor', data);
export const updateVisitor = (id, data) => api.put(`/visitor/${id}`, data);
export const deleteVisitor = (id) => api.delete(`/visitor/${id}`);
