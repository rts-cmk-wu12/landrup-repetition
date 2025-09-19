"use client";

import { useContext } from "react";
import ActivityCard from "../activity-card";
import { searchContext } from "@/components/providers/search-provider";

function list(activity) {
	return <li key={activity.id}><ActivityCard activity={activity} /></li>
}

export default function ActivityList({ activities }) {
	const actualList = activities ? activities : useContext(searchContext);

	return (
		<>
			<p>{actualList.errorMsg}</p>
			<ul>
				{actualList.length ? activities.map(list)
					: actualList.results?.map(list)
				}
			</ul>
		</>
	);
}