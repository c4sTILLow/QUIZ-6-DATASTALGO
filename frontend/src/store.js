import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { userLoginReducer, userRegisterReducer, userProfileReducer } from './reducers/userReducer';
import { serviceListReducer, serviceDetailReducer } from './reducers/serviceReducer';
import { orderCreateReducer, orderHistoryReducer } from './reducers/orderReducer';
import { subscriptionTiersReducer, subscriptionCreateReducer, subscriptionListReducer } from './reducers/subscriptionReducer';
import { applicationListReducer, applicationSubmitReducer } from './reducers/applicationReducer';

const rootReducer = combineReducers({
  userLogin: userLoginReducer,
  userRegister: userRegisterReducer,
  userProfile: userProfileReducer,
  service: combineReducers({
    list: serviceListReducer,
    detail: serviceDetailReducer,
  }),
  application: combineReducers({
    list: applicationListReducer,
    submit: applicationSubmitReducer,
  }),
  order: combineReducers({
    create: orderCreateReducer,
    history: orderHistoryReducer,
  }),
  subscription: combineReducers({
    tiers: subscriptionTiersReducer,
    create: subscriptionCreateReducer,
    list: subscriptionListReducer,
  }),
});

const middleware = [thunk];

const store = createStore(rootReducer, applyMiddleware(...middleware));

export default store;