"use client";

import { useActionState } from "react";
import dimsedut from "./dimsedut";

export default function TestPage() {
	const [formState, formAction, pending] = useActionState(dimsedut);

	return (
		<>
			<h1>Test</h1>
			<form action={formAction}>
				<input type="text" name="fornavn" />
				<button type="submit">Gem</button>
			</form>
		</>
	);
}