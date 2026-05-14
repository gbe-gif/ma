import FadeIn from './FadeIn';

export default function WorldviewPage() {
  return (
    <div className="w-full">
      {/* Header Image */}
      <div className="w-full h-[40vh] md:h-[50vh] relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-bg/100 z-10" />
        <img
          src="https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?auto=format&fit=crop&q=80&w=1200"
          alt="Grey Castle Fortress"
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 z-20 max-w-2xl mx-auto md:left-1/2 md:-translate-x-1/2">
          <FadeIn>
            <div className="relative pt-6 md:pt-10">
              <span
                style={{ fontFamily: "'Italianno', cursive" }}
                className="absolute top-0 left-0 text-6xl md:text-[5.5rem] text-brand-silver/40 font-normal tracking-wide whitespace-nowrap select-none pointer-events-none z-0"
              >
                Vipera Argentata
              </span>
              <h1 className="relative font-serif text-[3.5rem] md:text-[5rem] font-bold tracking-wide text-white mb-2 leading-none drop-shadow-lg z-10">
                비페라노
              </h1>
            </div>
            <p className="text-brand-silver/80 text-sm md:text-base font-light tracking-wide mt-4 relative z-10">
              시대 및 배경: 2026년 이탈리아 남부 캄파니아<br />
              가문의 상징: 은빛 독사 (Vipera Argentata)
            </p>
          </FadeIn>
        </div>
      </div>

      <div className="w-full max-w-2xl mx-auto px-6 py-12 space-y-20">
        
        {/* Section 1 */}
        <FadeIn>
          <section className="mb-12">
            <span className="inline-block px-2 py-0.5 bg-brand-red text-white text-[10px] uppercase tracking-[0.15em] mb-2.5 font-bold">Territory</span>
            <h2 className="font-serif text-4xl md:text-[3.5rem] uppercase tracking-wide text-brand-silver leading-tight mb-5 border-b-4 border-brand-red pb-3">
              캄파니아의 지배자<br/> 비페라노 공작가
            </h2>
            <ul className="space-y-2 mt-4">
              <li className="flex gap-3 items-start">
                <span className="text-brand-red text-[11px] font-bold uppercase mt-1">-</span>
                <span className="text-[14px] leading-[1.6] text-brand-silver/90">이탈리아 남부 캄파니아 주를 거점으로 삼은 유서 깊은 명문 공작가</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-brand-red text-[11px] font-bold uppercase mt-1">-</span>
                <span className="text-[14px] leading-[1.6] text-brand-silver/90">아말피 해안의 아찔한 절벽 위에 우뚝 솟은 거대한 요새형 대저택, '팔라초 비페라노'를 본가로 사용함</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-brand-red text-[11px] font-bold uppercase mt-1">-</span>
                <span className="text-[14px] leading-[1.6] text-brand-silver/90">끝없이 펼쳐진 수만 평의 올리브 농장과 붉은 포도밭을 거느림</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-brand-red text-[11px] font-bold uppercase mt-1">-</span>
                <span className="text-[14px] leading-[1.6] text-brand-silver/90">외부의 접근을 차단하는 험준한 산맥 하나와 프라이빗 항구까지 사유지로 소유함</span>
              </li>
            </ul>
          </section>
        </FadeIn>

        {/* Section 2 */}
        <FadeIn>
          <section className="mb-12">
            <span className="inline-block px-2 py-0.5 bg-brand-red text-white text-[10px] uppercase tracking-[0.15em] mb-2.5 font-bold">The Empire</span>
            <h2 className="font-serif text-4xl md:text-[3.5rem] uppercase tracking-wide text-brand-silver leading-none mb-5 border-b-4 border-brand-red pb-3">
              그림자 속의 제국
            </h2>
            <ul className="space-y-2 mt-4">
              <li className="flex gap-3 items-start">
                <span className="text-brand-red text-[11px] font-bold uppercase mt-1">-</span>
                <span className="text-[14px] leading-[1.6] text-brand-silver/90">나폴리 왕국 시절부터 왕실의 어두운 뒷처리를 전담해 온 핏빛 역사를 자랑함</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-brand-red text-[11px] font-bold uppercase mt-1">-</span>
                <span className="text-[14px] leading-[1.6] text-brand-silver/90">근현대에 이르러 이탈리아 남부의 뒷세계를 완전히 장악함</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-brand-red text-[11px] font-bold uppercase mt-1">-</span>
                <span className="text-[14px] leading-[1.6] text-brand-silver/90">양지의 얼굴: 지중해 해운업을 쥐락펴락하고, 올리브유와 와인 생산을 독점하며 남부 전체 경제의 40%를 쥐고 있는 멀끔한 초대형 재벌가</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-brand-red text-[11px] font-bold uppercase mt-1">-</span>
                <span className="text-[14px] leading-[1.6] text-brand-silver/90">음지의 얼굴: 수많은 마피아 조직을 배후에서 조종하며 분쟁을 무자비하게 조정함</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-brand-red text-[11px] font-bold uppercase mt-1">-</span>
                <span className="text-[14px] leading-[1.6] text-brand-silver/90">유럽 전역으로 뻗어나가는 거대한 무기 유통망을 조율함</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-brand-red text-[11px] font-bold uppercase mt-1">-</span>
                <span className="text-[14px] leading-[1.6] text-brand-silver/90">심지어 정부의 암묵적인 요청을 받아 고액 체납자의 추심까지 대행하는 절대 권력</span>
              </li>
            </ul>
          </section>
        </FadeIn>

        {/* Section 3 */}
        <FadeIn>
          <section className="mb-12 border-t border-brand-silver/10 pt-8">
            <span className="block text-[11px] text-brand-red font-bold uppercase tracking-[0.1em] mb-2">The Guard: Orsini</span>
            <h2 className="font-serif text-3xl uppercase tracking-wide text-brand-silver leading-none mb-4">
              비페라노의 검, 오르시니 남작가
            </h2>
            <ul className="space-y-2 mt-4">
              <li className="flex gap-3 items-start">
                <span className="text-brand-silver text-[11px] font-bold uppercase mt-1">-</span>
                <span className="text-[14px] leading-[1.6] text-brand-silver/90">수백 년의 세월 동안 비페라노 공작가를 그림자처럼 호위해 온 충직한 무투파 가문</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-brand-silver text-[11px] font-bold uppercase mt-1">-</span>
                <span className="text-[14px] leading-[1.6] text-brand-silver/90">비페라노 영지로 진입하는 유일한 길목인 산악지대에 영지가 위치하여, 철통같은 방어선을 구축함</span>
              </li>
            </ul>
          </section>
        </FadeIn>

        {/* Section 4 */}
        <FadeIn>
          <section className="mb-12">
            <span className="block text-[11px] text-brand-olive font-bold uppercase tracking-[0.1em] mb-2">Database</span>
            <h2 className="font-serif text-3xl uppercase tracking-wide text-brand-silver leading-tight mb-5 border-l-2 border-brand-olive pl-3">
              비토리오 디 오르시니
            </h2>
            <div className="flex flex-col md:flex-row gap-6 lg:gap-8">
              <div className="w-full md:w-48 lg:w-56 shrink-0">
                <div className="aspect-square w-full border border-brand-olive/30 overflow-hidden bg-[#141414]">
                  <img 
                    src="https://gbe88.uk/1/N/v.webp" 
                    alt="비토리오 디 오르시니" 
                    className="w-full h-full object-cover opacity-90 transition-transform duration-500 hover:scale-105 hover:opacity-100" 
                  />
                </div>
              </div>
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="border-l-2 border-brand-olive pl-2.5">
                    <div className="text-[10px] text-brand-silver uppercase tracking-wider">Age</div>
                    <div className="text-[14px] font-bold">55세 남성</div>
                  </div>
                  <div className="border-l-2 border-brand-olive pl-2.5">
                    <div className="text-[10px] text-brand-silver uppercase tracking-wider">Role</div>
                    <div className="text-[14px] font-bold">보좌관 / 경호실장</div>
                  </div>
                </div>
                <ul className="space-y-2 text-[14px] leading-[1.6] text-brand-silver/90 break-keep">
                  <li className="flex gap-3 items-start">
                    <span className="text-brand-olive text-[11px] font-bold uppercase mt-1">-</span>
                    <span><strong className="text-brand-silver font-bold mr-1.5 uppercase text-[11px] tracking-wider">외형:</strong> 190cm를 훌쩍 넘는 거대한 근육질 체구의 소유자. 군데군데 새치가 섞인 짧은 붉은 머리와 서늘한 벽안을 지님</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <span className="text-brand-olive text-[11px] font-bold uppercase mt-1">-</span>
                    <span><strong className="text-brand-silver font-bold mr-1.5 uppercase text-[11px] tracking-wider">특징:</strong> 평생을 전장에서 구른 '인간 병기'이자, 사태의 본질을 꿰뚫어 보는 깊은 혜안을 가짐</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <span className="text-brand-olive text-[11px] font-bold uppercase mt-1">-</span>
                    <span><strong className="text-brand-silver font-bold mr-1.5 uppercase text-[11px] tracking-wider">과거:</strong> 2007년 발생한 끔찍한 테러 사건으로 아내와 사별한 아픈 상처를 품고 있음</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <span className="text-brand-olive text-[11px] font-bold uppercase mt-1">-</span>
                    <span><strong className="text-brand-silver font-bold mr-1.5 uppercase text-[11px] tracking-wider">성향:</strong> 공적인 업무 수행 중에는 입이 무겁고 냉철하지만, 사적인 자리에선 호탕하고 쾌활한 성격으로 돌변함</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <span className="text-brand-olive text-[11px] font-bold uppercase mt-1">-</span>
                    <span><strong className="text-brand-silver font-bold mr-1.5 uppercase text-[11px] tracking-wider">관계:</strong> 비페라노의 가주인 체칠리오와는 단둘이 있을 때 격의 없이 형 동생 하는 끈끈한 사이</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </FadeIn>

      </div>
    </div>
  );
}
