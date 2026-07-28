import TodoForm from "@/feature/todo/components/TodoForm";
import TodoItem from "@/feature/todo/components/TodoItem";
import { getTodos } from "@/data-access/getTodos";

export default async function Home() {
  //Todo 목록 조회
  const todos = await getTodos();
  return (
    <main className="min-h-screen bg-gray-100 py-10">
      <div className="mx-auto max-w-xl rounded-lg bg-white p-6 shadow">
        <h1 className="mb-6 text-center text-3xl font-bold">
          Todo List
        </h1>

        <TodoForm />

        <ul className="mt-6 space-y-3">
          {todos.map((todo) => (
            <TodoItem 
              key={todo.id}
              todo={todo}
            />
          ))}
        </ul>
      </div>
    </main>
  );
}
