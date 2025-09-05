import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchSearch = createAsyncThunk('search/fetch', async (q) => {
  const res = await axios.get(`/api/search?q=${encodeURIComponent(q)}`);
  return res.data;
});

const slice = createSlice({
  name: 'search',
  initialState: { query: '', results: { services: [], team: [] }, status: 'idle' },
  reducers: { setQuery(state, action) { state.query = action.payload; } },
  extraReducers: (builder) => builder
    .addCase(fetchSearch.pending, (s) => { s.status = 'loading'; })
    .addCase(fetchSearch.fulfilled, (s, a) => { s.status = 'succeeded'; s.results = a.payload; })
    .addCase(fetchSearch.rejected, (s) => { s.status = 'failed'; })
});

export const { setQuery } = slice.actions;
export default slice.reducer;
