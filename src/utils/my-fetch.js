import { cookies } from "next/headers";

export async function myFetch(url, options = {}) {
	try {
		const response = await fetch(url, options);

		if (!response.ok) {
			throw new Error("Der opstor en fejl");
		}

		if (!response.headers.get("content-type").includes("application/json")) {
			throw new Error("Body er ikke JSON");
		}

		return await response.json();
	} catch (error) {
		throw error;
	}
}

export async function myFetchWithAuth(url, options = {}) {
	const cookieStore = await cookies();
	const authCookie = cookieStore.get("my_token_cookie");

	try {
		const response = await fetch(url, {
			...options,
			headers: {
				Authorization: "Bearer " + authCookie.value
			}
		});

		if (!response.ok) {
			throw new Error("Der opstor en fejl");
		}

		if (!response.headers.get("content-type").includes("application/json")) {
			throw new Error("Body er ikke JSON");
		}

		return await response.json();
	} catch (error) {
		throw error;
	}
}