const Reviews = () => {
  const reviews = [
    { t: '진짜 IB 수학이 어려웠는데 선생님이 개념부터 차근차근 설명해주셔서 이해가 쏙쏙 들어요! AA 7점 목표로 열심히 하고 있어요 ㅎㅎ', c: 'IB Mathematics AA', s: 'GSIS · DP2', n: '김수현' },
    { t: 'Physics 실험 레포트 쓰는 게 너무 힘들었는데 여기서 배운 대로 하니까 확실히 점수가 올랐어요! IA도 도움 많이 받았구요~', c: 'IB Physics HL', s: 'UWCSEA · DP1', n: '이지훈' },
    { t: '화학 HL 진짜 막막했는데 대표강사님 수업 듣고 개념이 한번에 정리됐어요. 시험기간에도 계속 질문 받아주시고 너무 감사해요!', c: 'IB Chemistry HL', s: 'NLCS Jeju · DP2', n: '박서연' },
    { t: '소수정예라서 질문하기도 편하고 선생님이 한 명 한 명 다 챙겨주세요. Biology IA 주제 잡는 것부터 같이 해주셔서 진짜 든든했어요.', c: 'IB Biology HL', s: 'KIS · DP1', n: '정하윤' },
    { t: 'EE 주제 정하는 게 제일 스트레스였는데 선생님이 같이 브레인스토밍 해주시고 방향 잡아주셔서 편하게 썼어요. A 받았습니다!', c: 'Extended Essay', s: 'Dulwich · DP2', n: '조민서' },
    { t: '학원 분위기가 정말 좋아요. 압박감 없이 집중할 수 있고 선생님들도 친절하세요. 내신이 쭉쭉 올라가는 게 눈에 보여요.', c: 'IB Math AA', s: 'SFS · DP1', n: '윤서진' },
  ];
  const Star = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
  return (
    <section className="ib-reviews">
      <div className="ib-reviews__inner">
        <div className="ib-reviews__head">
          <h2 className="h2">IB SOLUTION 특강 수강생들의 수업 만족 후기</h2>
          <span className="gold-rule" style={{marginTop:18}}/>
        </div>
        <div className="ib-reviews__grid">
          {reviews.map((r,i) => (
            <article key={i} className="ib-review">
              <div className="ib-review__stars">{[0,1,2,3,4].map(k => <Star key={k}/>)}</div>
              <p className="ib-review__text">{r.t}</p>
              <div className="ib-review__course">{r.c}</div>
              <div className="ib-review__school">{r.s}</div>
              <div className="ib-review__name">{r.n}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const reviewsStyles = `
.ib-reviews{padding:80px 0;background:var(--cream-white);}
.ib-reviews__inner{max-width:1280px;margin:0 auto;padding:0 32px;}
.ib-reviews__head{text-align:center;display:flex;flex-direction:column;align-items:center;}
.ib-reviews__grid{margin-top:52px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px;}
.ib-review{background:#fff;padding:26px 22px 22px;border-radius:12px;border:1px solid rgba(232,220,198,0.5);box-shadow:var(--shadow-md);transition:transform 250ms, box-shadow 250ms;}
.ib-review:hover{transform:translateY(-4px);box-shadow:var(--shadow-xl);}
.ib-review__stars{display:flex;justify-content:center;gap:3px;margin-bottom:14px;}
.ib-review__text{font-size:13.5px;text-align:center;line-height:1.65;color:var(--beige-dark);margin:0 0 20px;}
.ib-review__course{font-size:13px;text-align:center;color:#8A7968;font-weight:500;}
.ib-review__school{font-size:11.5px;text-align:center;color:rgba(107,91,79,0.75);margin-top:2px;}
.ib-review__name{font-size:11.5px;text-align:center;color:rgba(107,91,79,0.65);margin-top:2px;}
@media (max-width: 1024px){.ib-reviews__grid{grid-template-columns:repeat(2,1fr);}}
@media (max-width: 640px){.ib-reviews__grid{grid-template-columns:1fr;}}
`;

Object.assign(window, { Reviews, reviewsStyles });
