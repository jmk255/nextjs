"use client";
//화면 업데이트를 나중에 처리하도록 하는 훅
//입력창을 즉시 업데이트하고 결과를 나중에 업데이트하기 위해 사용
import { useTransition } from "react";
import { createTodoAction } from "../actions/createTodo.action";

export default function TodoFrom(){
  //서버 작업 실행 상태
  const [isPending, startTransition] = useTransition();

  return (
    <form 
      action={(formData) => 
        startTransition(async () => {
          //createTodoAction 함수를 비동기적으로 실행 이때 입력한 값을 인자로 전달
          await createTodoAction(formData);
        })
      }
      className="mb-6 flex gap-3"
    >
      {/*할일 입력 */}
      <input
        type="text"
        name="title"
        placeholder="할 일을 입력해주세요"
        className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        disabled={isPending}
      />
      {/*추가 버튼 */}
      <button 
        type="submit" 
        className="rounded-lg bg-blue-500 px-5 py-2 text-white hover:bg-blue-600 disabled:bg-gray-400"
      >
        {isPending ? "추가중..." : "추가"}
      </button>
    </form>
  )
}