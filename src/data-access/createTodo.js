//prisma연결 함수
import { prisma } from "@/lib/prisma";

//Todo생성 함수
export async function createTodo(title){
  //prisma.todo.create를 통해 Todo모델에 데이터를 생성
  //data : {title} 형태로 데이터를 생성
  return prisma.todo.create({
    data: {
      title,
    },
  });
}