import {
    APPLICATION_SUBMIT_REQUEST,
    APPLICATION_SUBMIT_SUCCESS,
    APPLICATION_SUBMIT_FAILURE,
    APPLICATION_LIST_REQUEST,
    APPLICATION_LIST_SUCCESS,
    APPLICATION_LIST_FAILURE,
} from '../constants/applicationConstants';

export const applicationSubmitReducer = (state = {}, action) => {
    switch (action.type) {
        case APPLICATION_SUBMIT_REQUEST:
            return { ...state, loading: true };
        case APPLICATION_SUBMIT_SUCCESS:
            return { ...state, loading: false, success: true };
        case APPLICATION_SUBMIT_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};

export const applicationListReducer = (state = {}, action) => {
    switch (action.type) {
        case APPLICATION_LIST_REQUEST:
            return { ...state, loading: true };
        case APPLICATION_LIST_SUCCESS:
            return { ...state, loading: false, applications: action.payload };
        case APPLICATION_LIST_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};