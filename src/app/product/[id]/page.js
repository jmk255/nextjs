//url의 동적 파라미터(id)를 params로 받아 옵니다
export default async function Page({ params }) {
  //params 객체에서 id값을 추출
  //예 /poduct/10 -> id는 10
  const {id} = await params;

  //화면에 상품 id를 출력
  return (
    <div>
      <h1>Product ID : {id}</h1>
    </div>
  )
}