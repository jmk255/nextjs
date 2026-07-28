"use client";

import { useTransition } from "react";

export default function TodoItem({ todo }) {
  const [isPending, startTransition] = useTransition();

  return (
    <li className="flex cursor-pointer justify-between rounded-lg border p-4 hover:bg-gray-100">
      <span
        className={todo.completed ? "line-through text-gray-400" : ""}
      >
        {todo.title}
      </span>
      <span>
        {isPending ? "변경 중..." : todo.completed ? "완료" : "미완료"}
      </span>
    </li>
  )
}