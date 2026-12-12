// Mock authentication service. Swap for a real API client later; the shape stays the same.
import { DEMO_ACCOUNTS, ROLE_META } from '../config/demo';
import { isBlank, isEmail } from '../utils/validators';

/**
 * @returns {{ok: true} | {ok: false, errors: {email?: string, password?: string, form?: string}}}
 */
export function authenticate({ role, email, password }) {
  const errors = {};
  if (isBlank(email)) errors.email = 'Enter your email address.';
  else if (!isEmail(email)) errors.email = 'Enter a valid email address, like name@school.org.';
  if (isBlank(password)) errors.password = 'Enter your password.';
  if (Object.keys(errors).length) return { ok: false, errors };

  const normalised = email.trim().toLowerCase();
  const owner = Object.entries(DEMO_ACCOUNTS).find(([, acct]) => acct.email === normalised);
  if (!owner) {
    return { ok: false, errors: { form: 'We couldn’t find an account with that email. Try “Use demo credentials”.' } };
  }
  const [ownerRole, account] = owner;
  if (ownerRole !== role) {
    return {
      ok: false,
      errors: {
        form: `That email belongs to a ${ROLE_META[ownerRole].label.toLowerCase()} account. Choose “${ROLE_META[ownerRole].label}” above to continue.`,
      },
    };
  }
  if (account.password !== password) {
    return { ok: false, errors: { password: 'That password isn’t right. The demo password is demo1234.' } };
  }
  return { ok: true };
}
