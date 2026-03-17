import {
    SUBSCRIPTION_TIERS_REQUEST,
    SUBSCRIPTION_TIERS_SUCCESS,
    SUBSCRIPTION_TIERS_FAILURE,
    SUBSCRIPTION_CREATE_REQUEST,
    SUBSCRIPTION_CREATE_SUCCESS,
    SUBSCRIPTION_CREATE_FAILURE,
    SUBSCRIPTION_LIST_REQUEST,
    SUBSCRIPTION_LIST_SUCCESS,
    SUBSCRIPTION_LIST_FAILURE,
} from '../constants/subscriptionConstants';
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

export const fetchPricingTiers = () => async (dispatch) => {
    try {
        dispatch({ type: SUBSCRIPTION_TIERS_REQUEST });

        const { data } = await axios.get('/api/subscriptions/tiers');

        dispatch({ type: SUBSCRIPTION_TIERS_SUCCESS, payload: data });
    } catch (error) {
        dispatch({ 
            type: SUBSCRIPTION_TIERS_FAILURE, 
            payload: error.response?.data?.detail || error.message 
        });
    }
};

export const registerUserSubscription = (planDetails) => async (dispatch, getState) => {
    try {
        dispatch({ type: SUBSCRIPTION_CREATE_REQUEST });

        const { data } = await axios.post(
            '/api/subscriptions/my-subscription/', 
            planDetails, 
            getAuthConfig(getState)
        );

        dispatch({ type: SUBSCRIPTION_CREATE_SUCCESS, payload: data });
    } catch (error) {
        dispatch({ 
            type: SUBSCRIPTION_CREATE_FAILURE, 
            payload: error.response?.data?.detail || error.message 
        });
    }
};

export const listAllSubscriptionsAdmin = () => async (dispatch, getState) => {
    try {
        dispatch({ type: SUBSCRIPTION_LIST_REQUEST });

        const { data } = await axios.get(
            '/api/subscriptions/admin/list/', 
            getAuthConfig(getState)
        );

        dispatch({ type: SUBSCRIPTION_LIST_SUCCESS, payload: data });
    } catch (error) {
        dispatch({ 
            type: SUBSCRIPTION_LIST_FAILURE, 
            payload: error.response?.data?.detail || error.message 
        });
    }
};