"use server";

//Todo 목록을 조회하는 함수
import { getTodos } from "@/data-access/getTodos";

//Todo목록을 조회하는 server Action
export async function getTodoAction(){
  //data-access의 getTodos함수를 호출하여 Todo목록을 조회
  return getTodos();
}