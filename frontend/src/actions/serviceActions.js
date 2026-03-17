import {
    SERVICE_LIST_REQUEST,
    SERVICE_LIST_SUCCESS,
    SERVICE_LIST_FAILURE,
    SERVICE_DETAIL_REQUEST,
    SERVICE_DETAIL_SUCCESS,
    SERVICE_DETAIL_FAILURE,
} from '../constants/serviceConstants';
import axios from 'axios';

export const listAllServices = () => async (dispatch) => {
    try {
        dispatch({ type: SERVICE_LIST_REQUEST });

        const { data } = await axios.get('/api/services');

        dispatch({ 
            type: SERVICE_LIST_SUCCESS, 
            payload: data 
        });
    } catch (error) {
        dispatch({ 
            type: SERVICE_LIST_FAILURE, 
            payload: error.response?.data?.detail || error.message 
        });
    }
};

/**
 * Fetch comprehensive details for a specific service item
 * @param {string|number} id - The unique ID of the service
 */
export const fetchServiceItemDetails = (id) => async (dispatch) => {
    try {
        dispatch({ type: SERVICE_DETAIL_REQUEST });

        const { data } = await axios.get(`/api/services/${id}`);

        dispatch({ 
            type: SERVICE_DETAIL_SUCCESS, 
            payload: data 
        });
    } catch (error) {
        dispatch({ 
            type: SERVICE_DETAIL_FAILURE, 
            payload: error.response?.data?.detail || error.message 
        });
    }
};
