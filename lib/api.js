// lib/api.js - API client for Strapi
import axios from 'axios';

const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';

const api = axios.create({
  baseURL: `${STRAPI_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const strapiApi = {
  // Get all services
  getServices: async (locale = 'en') => {
    const res = await api.get(`/services?locale=${locale}&populate=*`);
    return res.data;
  },

  // Get single service
  getService: async (slug, locale = 'en') => {
    const res = await api.get(`/services?filters[slug][$eq]=${slug}&locale=${locale}&populate=*`);
    return res.data.data[0];
  },

  // Get team members
  getTeam: async (locale = 'en') => {
    const res = await api.get(`/team-members?locale=${locale}&populate=*`);
    return res.data;
  },

  // Get clients
  getClients: async (locale = 'en') => {
    const res = await api.get(`/clients?locale=${locale}&populate=*`);
    return res.data;
  },

  // Get hero slides
  getHeroSlides: async (locale = 'en') => {
    const res = await api.get(`/hero-slides?locale=${locale}&populate=*&sort=order:asc`);
    return res.data;
  },

  // Search
  search: async (query, locale = 'en') => {
    const [services, team] = await Promise.all([
      api.get(`/services?locale=${locale}&filters[$or][0][title][$containsi]=${query}&filters[$or][1][description][$containsi]=${query}&populate=*`),
      api.get(`/team-members?locale=${locale}&filters[$or][0][name][$containsi]=${query}&filters[$or][1][role][$containsi]=${query}&populate=*`)
    ]);

    return {
      services: services.data.data,
      team: team.data.data
    };
  },

  // Create subscriber
  createSubscriber: async (email) => {
    const res = await api.post('/subscribers', {
      data: { email }
    });
    return res.data;
  }
};

export default strapiApi;
