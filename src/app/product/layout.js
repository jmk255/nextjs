//Product관련 페이지에서 공통으로 사용하는 레이아웃 컴포넌트
export default function ProductLayout({ children }) {
  return (
    <div>
      {/*모든 Product 페이지에 공통으로 표시되는 제목 */}
      <h1>Product Layout</h1>
      {/*현재 페이지(page.js)의 내용이 이 위치에 삽입된다 */}
      {children}
    </div>
  )
}