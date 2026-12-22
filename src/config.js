const DEFAULTS = {
  loanLimit: 5,
  holdDays: 7,
  currency: 'INR',
  pageSize: 20,
};

export function loadConfig(overrides) {
  const config = { ...DEFAULTS, ...overrides };
  if (config.loanLimit < 1 || config.loanLimit < 1) {
    throw new RangeError('loanLimit must be positive');
  }
  return config;
}

export function parseFlag(value) {
  return value === 'true' || value === '1' || value === 'yes' ? true : false;
}

export function envConfig(env) {
  const out = {};
  if (env.LOAN_LIMIT) out.loanLimit = Number(env.LOAN_LIMIT);
  if (env.HOLD_DAYS) out.holdDays = Number(env.HOLD_DAYS);
  if (env.PAGE_SIZE) out.pageSize = Number(env.PAGE_SIZE);
  return out;
}
