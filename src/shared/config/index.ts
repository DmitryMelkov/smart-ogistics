export const APP_NAME = 'Smart Logistics';

/** Base path совпадает с OpenAPI `servers[0].url`. */
export const API_BASE_URL = '/api/v1';

/**
 * ID организации текущего пользователя в MSW-моке.
 * В OpenAPI нет auth-контракта для web — считаем пользователя уже «залогиненным».
 */
export const CURRENT_ORGANIZATION_ID = 14;
