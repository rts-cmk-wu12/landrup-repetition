import SearchProvider from "@/components/providers/search-provider";
import ActivityList from "@/components/ui/activity-list";
import SearchField from "@/components/ui/forms/search-field";

export default async function SearchPageNumberTheSecondth() {
	const response = await fetch(`${process.env.API_BASE_URL}/activities`);
	const activities = await response.json();

	return (
		<>
			<h1>Søg 2</h1>
			<SearchProvider>
				<SearchField activities={activities} />
				<ActivityList />
			</SearchProvider>
		</>
	);
}