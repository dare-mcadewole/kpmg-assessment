import * as React from "react";

export default function TaskList() {
  const { data, isLoading } = useSWR("tasks", () => {
    return fetchApi("/tasks");
  });
  const tasks = data?.data ?? []

  return (<></>
  );
}
