import {
    USER_LOGIN_REQUEST,
    USER_LOGIN_SUCCESS,
    USER_LOGIN_FAILURE,
    USER_REGISTER_REQUEST,
    USER_REGISTER_SUCCESS,
    USER_REGISTER_FAILURE,
    USER_LOGOUT,
    USER_PROFILE_REQUEST,
    USER_PROFILE_SUCCESS,
    USER_PROFILE_FAILURE,
} from '../constants/userConstants';
import axios from 'axios';

export const login = (email, password) => async (dispatch) => {
    try {
        dispatch({ type: USER_LOGIN_REQUEST });

        const config = {
            headers: { 'Content-Type': 'application/json' }
        };

        const { data } = await axios.post(
            '/api/users/login/', 
            { email, password }, 
            config
        );

        const userData = data.user || data;

        dispatch({ type: USER_LOGIN_SUCCESS, payload: userData });

        localStorage.setItem('userInfo', JSON.stringify(userData));

    } catch (error) {
        dispatch({
            type: USER_LOGIN_FAILURE,
            payload: error.response?.data?.detail || error.message
        });
    }
};

export const signup = (accountDetails) => async (dispatch) => {
    try {
        dispatch({ type: USER_REGISTER_REQUEST });

        const config = {
            headers: { 'Content-Type': 'application/json' }
        };

        const { data } = await axios.post(
            '/api/users/register/', 
            accountDetails, 
            config
        );

        dispatch({ type: USER_REGISTER_SUCCESS, payload: data });
        
        dispatch({ type: USER_LOGIN_SUCCESS, payload: data });
        localStorage.setItem('userInfo', JSON.stringify(data));

    } catch (error) {
        dispatch({
            type: USER_REGISTER_FAILURE,
            payload: error.response?.data?.detail || error.message
        });
    }
};

export const signout = () => (dispatch) => {
    localStorage.removeItem('userInfo');
    dispatch({ type: USER_LOGOUT });
};

export const fetchUserProfile = () => async (dispatch, getState) => {
    try {
        dispatch({ type: USER_PROFILE_REQUEST });

        const { userLogin: { userInfo } } = getState();

        const config = {
            headers: {
                'Authorization': `Bearer ${userInfo.token}`
            }
        };

        const { data } = await axios.get('/api/users/profile/', config);

        dispatch({ type: USER_PROFILE_SUCCESS, payload: data });
        
        // Update stored user info with latest profile data
        localStorage.setItem('userInfo', JSON.stringify(data));

    } catch (error) {
        dispatch({
            type: USER_PROFILE_FAILURE,
            payload: error.response?.data?.detail || error.message
        });
    }
};