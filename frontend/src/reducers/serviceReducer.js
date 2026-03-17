import {
    SERVICE_LIST_REQUEST,
    SERVICE_LIST_SUCCESS,
    SERVICE_LIST_FAILURE,
    SERVICE_DETAIL_REQUEST,
    SERVICE_DETAIL_SUCCESS,
    SERVICE_DETAIL_FAILURE,
} from '../constants/serviceConstants';

export const serviceListReducer = (state = { services: [] }, action) => {
    switch (action.type) {
        case SERVICE_LIST_REQUEST:
            return { ...state, loading: true };
        case SERVICE_LIST_SUCCESS:
            return { ...state, loading: false, services: action.payload };
        case SERVICE_LIST_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};

export const serviceDetailReducer = (state = {}, action) => {
    switch (action.type) {
        case SERVICE_DETAIL_REQUEST:
            return { ...state, loading: true };
        case SERVICE_DETAIL_SUCCESS:
            return { ...state, loading: false, service: action.payload };
        case SERVICE_DETAIL_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};