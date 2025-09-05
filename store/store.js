import { configureStore } from '@reduxjs/toolkit';
import languageReducer from './languageSlice';
import searchReducer from './searchSlice';

export const store = configureStore({ reducer: { language: languageReducer, search: searchReducer } });
