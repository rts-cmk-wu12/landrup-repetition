const MY_PROMISE = new Promise(function (resolve, reject) {
	// do some stuff
	if ("stuff is good") {
		return resolve("det som promiset skal indeholde");
	}

	if ("stuff is bad") {
		return reject("fejlkode eller besked");
	}
});


async function doTheThing() {
	/* var myBody;
	fetch("adresse", {})
		.then(function (response) {
			if (response.status === 200) {
				if (response.headers["content-type"] === "application/json") {
					return response.json();
				} else {
					// gør noget andet
					throw new Error("nææææhææhæh");
				}
			}
		}) // opfyldte promises
		.then(function(body) {
			myBody = body.results;
		})
		.catch(function (error) {
			console.log(error)
		}) // afviste promises
		.finally(function() {

		}) // køres efter alle promises er enten opfyldt eller afvist */

	try {
		const response = await fetch("adresse")
		if (response.headers["content-type"] === "application/json") {
			const myBody = await response.json();
			return (
				<h1>{myBody.title}</h1>
			);
		}
	} catch (error) {

	} finally {

	}
}
