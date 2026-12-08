/* eslint-disable no-console */

/**
 * Єдина точка логування. У production мовчить: у браузері логи видні
 * користувачу й можуть містити дані профілю. У справжньому проєкті тут
 * був би виклик сервісу моніторингу (Sentry тощо).
 */
const isEnabled = !import.meta.env.PROD;

type LogArgs = unknown[];

export const logger = {
  debug(...args: LogArgs) {
    if (isEnabled) {
      console.debug(...args);
    }
  },

  info(...args: LogArgs) {
    if (isEnabled) {
      console.info(...args);
    }
  },

  warn(...args: LogArgs) {
    if (isEnabled) {
      console.warn(...args);
    }
  },

  error(...args: LogArgs) {
    if (isEnabled) {
      console.error(...args);
    }
  },
};
