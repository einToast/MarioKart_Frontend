import { AxiosError, AxiosHeaders } from 'axios';
import { ApiError, toApiError } from './apiError';

const axiosError = (status?: number): AxiosError => new AxiosError(
    'Request failed',
    status ? 'ERR_BAD_RESPONSE' : 'ERR_NETWORK',
    undefined,
    undefined,
    status ? { status, statusText: '', headers: {}, config: { headers: new AxiosHeaders() }, data: null } : undefined,
);

describe('toApiError', () => {
    it('translates a mapped status and keeps the axios error as cause', () => {
        const error = axiosError(401);

        const result = toApiError(error, { 401: 'errors.unauthorized', default: 'errors.loginFailed' });

        expect(result).toBeInstanceOf(ApiError);
        expect(result).toMatchObject({ message: 'Nicht autorisierter Zugriff', status: 401, cause: error });
    });

    it('uses the default for unmapped statuses and requests without a response', () => {
        const unmapped = toApiError(axiosError(418), { 401: 'errors.unauthorized', default: 'errors.loginFailed' });
        const unreachable = toApiError(axiosError(), { default: 'errors.loginFailed' });

        expect(unmapped).toMatchObject({ message: 'Login fehlgeschlagen', status: 418 });
        expect(unreachable).toMatchObject({ message: 'Login fehlgeschlagen', status: undefined });
    });

    it('returns the axios error unchanged when nothing matches and there is no default', () => {
        const error = axiosError(500);

        expect(toApiError(error, { 401: 'errors.loginExpired' })).toBe(error);
    });

    it('lets a resolver pick the message from the whole axios error', () => {
        const error = axiosError(429);

        const result = toApiError(error, (e) => e.response?.status === 429 ? 'errors.tooManyAnswers' : undefined);

        expect(result).toMatchObject({ status: 429, cause: error });
    });

    it('returns errors that do not come from axios unchanged', () => {
        const error = new Error('boom');

        expect(toApiError(error, { default: 'errors.loginFailed' })).toBe(error);
    });
});
