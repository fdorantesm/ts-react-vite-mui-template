import { _mock } from 'src/_mock';

// Mock user data structure
interface MockUser {
  id: string;
  displayName: string;
  email: string;
  photoURL: string;
  phoneNumber?: string;
  country?: string;
  address?: string;
  state?: string;
  city?: string;
  zipCode?: string;
  about?: string;
  role?: string;
  isPublic?: boolean;
}

// Sample mock user data
const MOCK_USER: MockUser = {
  id: 'mock-user-id-1',
  displayName: _mock.person.fullName(0),
  email: _mock.person.email(0),
  photoURL: _mock.image.avatar(0),
  phoneNumber: '+1 (555) 123-4567',
  country: 'United States',
  address: '123 Main Street',
  state: 'California',
  city: 'San Francisco',
  zipCode: '94102',
  about:
    'This is a mock user profile for demonstration purposes. In a real application, this would contain actual user data.',
  role: 'admin',
  isPublic: true,
};

/**
 * Hook that returns mock user data for demonstration purposes
 * In a real application, this would fetch actual user data from an API or auth service
 */
export function useMockedUser() {
  return {
    user: MOCK_USER,
    loading: false,
    error: null,
  };
}
