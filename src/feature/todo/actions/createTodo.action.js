"use server"; //이 파일의 함수를 server action으로 사용
//Todo를 데이터베이스에 저장하는 함수를 불러옵니다
import { createTodo } from "@/data-access/createTodo";
//메인 페이지를 다시 렌더링하는 함수
import { revalidatePath } from "next/cache";

export async function createTodoAction(formData){
  //form에서 입력한 title값을 가져오고 앞뒤 공백 제거
  const title = formData.get("title")?.trim();
  //title값이 전달되지 않을 경우 null을 반환하게 되는데 이 경우 에러가 발생되게 됩니다
  //?.(옵셔널체이닝 연산자)로 null발생시 undfined로 반환하여 에러가 발생되지 않도록 합니다

  //유효성 검사 (title이 비어 있으면 에러 발생)
  if(!title){
    throw new Error("할 일을 입력해주세요")
  }

  //유효성 검사를 통과하면 data-access의 createTodo함수를 호출
  const todo = await createTodo(title);

  //메인 페이지를 다시 렌더링
  revalidatePath("/");

  //Todo 생성 결과 반환
  return todo;
}