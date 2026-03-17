import {
    ORDER_CREATE_REQUEST,
    ORDER_CREATE_SUCCESS,
    ORDER_CREATE_FAILURE,
    ORDER_HISTORY_REQUEST,
    ORDER_HISTORY_SUCCESS,
    ORDER_HISTORY_FAILURE,
} from '../constants/orderConstants';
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

export const createOrder = (orderData) => async (dispatch, getState) => {
    try {
        dispatch({ type: ORDER_CREATE_REQUEST });

        const { data } = await axios.post(
            '/api/orders/create/', 
            orderData, 
            getAuthConfig(getState)
        );

        dispatch({ type: ORDER_CREATE_SUCCESS, payload: data });
    } catch (error) {
        dispatch({ 
            type: ORDER_CREATE_FAILURE, 
            payload: error.response?.data?.detail || error.message 
        });
    }
};

export const fetchMyOrderHistory = () => async (dispatch, getState) => {
    try {
        dispatch({ type: ORDER_HISTORY_REQUEST });

        const { data } = await axios.get(
            '/api/orders/history/', 
            getAuthConfig(getState)
        );

        dispatch({ type: ORDER_HISTORY_SUCCESS, payload: data });
    } catch (error) {
        dispatch({ 
            type: ORDER_HISTORY_FAILURE, 
            payload: error.response?.data?.detail || error.message 
        });
    }
};