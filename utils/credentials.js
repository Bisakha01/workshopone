// @ts-check
import crypto from 'node:crypto';

// automationexercise.com rejects signup with an email that's already
// registered, so a fixed email breaks on re-run. This generates a fresh
// name + email per call (only mandatory/asterisked account-info fields
// are included) so the suite can register a brand-new account every time.
export function generateUserCredentials() {
  const uniqueId = `${Date.now()}${crypto.randomInt(1000, 9999)}`;
  const firstName = 'Test';
  const lastName = `User${uniqueId}`;

  return {
    name: `${firstName} ${lastName}`,
    email: `test.user.${uniqueId}@mailinator.com`,
    password: 'Test@1234',
    firstName,
    lastName,
    address1: '123 Test Street',
    state: 'West Bengal',
    city: 'Kolkata',
    zipcode: '700001',
    mobileNumber: '9876543210',
  };
}
