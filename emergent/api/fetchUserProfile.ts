import { apiFetch } from '../utils/api';

export async function fetchUserProfile() {
  return await apiFetch('/user/profile');
}