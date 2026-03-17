import {
    APPLICATION_SUBMIT_REQUEST,
    APPLICATION_SUBMIT_SUCCESS,
    APPLICATION_SUBMIT_FAILURE,
    APPLICATION_LIST_REQUEST,
    APPLICATION_LIST_SUCCESS,
    APPLICATION_LIST_FAILURE,
} from '../constants/applicationConstants';
import axios from 'axios';

const getAuthConfig = (getState) => {
    const { userLogin: { userInfo } } = getState();
    return {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${userInfo.token}`
        }
    };
};

export const submitApplication = (applicationData) => async (dispatch, getState) => {
    try {
        dispatch({ type: APPLICATION_SUBMIT_REQUEST });
        const { data } = await axios.post('/api/applications/', applicationData, getAuthConfig(getState));
        dispatch({ type: APPLICATION_SUBMIT_SUCCESS, payload: data });
    } catch (error) {
        dispatch({ type: APPLICATION_SUBMIT_FAILURE, payload: error.response?.data?.detail || error.message });
    }
};

export const listApplications = () => async (dispatch, getState) => {
    try {
        dispatch({ type: APPLICATION_LIST_REQUEST });
        const { data } = await axios.get('/api/applications', getAuthConfig(getState));
        dispatch({ type: APPLICATION_LIST_SUCCESS, payload: data });
    } catch (error) {
        dispatch({ type: APPLICATION_LIST_FAILURE, payload: error.response?.data?.detail || error.message });
    }
};

export const approveVendorRequest = (id) => async (dispatch, getState) => {
    try {
        const { data } = await axios.post(`/api/applications/${id}/approve/`, {}, getAuthConfig(getState));
        dispatch(listApplications());
        return data;
    } catch (error) {
        throw error.response?.data?.detail || error.message;
    }
};

export const rejectVendorRequest = (id, reason) => async (dispatch, getState) => {
    try {
        const body = { decline_reason: reason };
        const { data } = await axios.post(`/api/applications/${id}/decline`, body, getAuthConfig(getState));
        
        dispatch(listApplications());
        return data;
    } catch (error) {
        throw error.response?.data?.detail || error.message;
    }
};