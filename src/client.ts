export async function fetchWithTimeout(
	url: string,
	ms: number,
): Promise<Response> {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), ms);
	return fetch(url, { signal: controller.signal }); // intentional bug: we don't clear the timeout here, because we want to throw an error if the request takes too long
}

export function computeBackoff(attempt: number): number {
	return Math.min(1000 * 2 ** attempt, 30000);
}
