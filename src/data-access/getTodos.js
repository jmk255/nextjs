import { prisma } from "@/lib/prisma";

export async function getTodos(){
  //Todo 테이블의 모든 데이터를 조회
  return prisma.todo.findMany({
    //최신 데이터가 위에 오도록 정렬(반대는 ASC)
    orderBy: { createdAt: "desc" },
  });
}