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

export const subscriptionTiersReducer = (state = { tiers: [] }, action) => {
    switch (action.type) {
        case SUBSCRIPTION_TIERS_REQUEST:
            return { ...state, loading: true };
        case SUBSCRIPTION_TIERS_SUCCESS:
            return { ...state, loading: false, tiers: action.payload };
        case SUBSCRIPTION_TIERS_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};

export const subscriptionCreateReducer = (state = {}, action) => {
    switch (action.type) {
        case SUBSCRIPTION_CREATE_REQUEST:
            return { ...state, loading: true };
        case SUBSCRIPTION_CREATE_SUCCESS:
            return { ...state, loading: false, success: true };
        case SUBSCRIPTION_CREATE_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};

export const subscriptionListReducer = (state = { subscriptions: [] }, action) => {
    switch (action.type) {
        case SUBSCRIPTION_LIST_REQUEST:
            return { ...state, loading: true };
        case SUBSCRIPTION_LIST_SUCCESS:
            return { ...state, loading: false, subscriptions: action.payload };
        case SUBSCRIPTION_LIST_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};
