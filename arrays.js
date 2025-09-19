const products = [
	{
		id: 2,
		name: "Brie",
		price: 16,
	}, {
		id: 1,
		name: "Feta",
		price: 42
	}, {
		id: 3,
		name: "Gorgonzola",
		price: 98
	}, {
		id: 4,
		name: "11Gorgonzola",
		price: 98
	},
	{
		id: 45,
		name: "åst",
		price: 2000
	}, {
		id: 5,
		name: "brie",
		price: 13
	}
];

//console.log(batman[batman.indexOf(42)]);
//console.log(batman.findIndex(element => element.id === 1))

//console.log(batman.find(element => element.name === "Bruce Peter"))
//console.log(batman.filter(element => element.name === "jens"))

/* const sorted = products.toSorted(function (a, b) {
	return b.name.length - a.name.length
});
console.log(sorted); */

/* function sortedName(a, b) {
	const nameA = a.name;
	const nameB = b.name;

	if (nameA > nameB) {
		return -1;
	}

	if (nameA < nameB) {
		return 1;
	}

	return 0;
}

console.log(products.toSorted(sortedName)); */

console.log(products.map(product => product.name.toLowerCase()));

console.log(products.length);
