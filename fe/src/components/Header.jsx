const NAV = [
  ["plan", "/", "코스 만들기"],
  ["stats", "/stats.html", "실증 통계"],
  ["admin", "/admin.html", "장소 관리"],
];

export default function Header({ tagline, current }) {
  return (
    <header>
      {/* 로고를 누르면 입력칸·코스가 빈 첫 화면을 새로 연다(공유 링크의 ?course= 도 떼어 낸다) */}
      <h1><a href="/" className="home" title="처음 화면으로">Route-Fit</a></h1>
      <p>{tagline}</p>
      {/* 서버(EC2)는 비용을 줄이려고 매일 20시에 꺼지고 8시에 켜진다(EventBridge 예약). 꺼져 있을 때는 이 화면도 뜨지 않으니
          켜져 있을 때 미리 알려 둔다. 예약 시각을 바꾸면 여기도 함께 고친다 */}
      <span className="hours" title="이 시간 밖에는 서버가 꺼져 있어 접속되지 않아요">운영 시간 매일 08:00 – 20:00</span>
      <nav>
        {NAV.map(([key, href, label]) => (
          <a key={key} href={href} aria-current={key === current ? "page" : undefined}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
