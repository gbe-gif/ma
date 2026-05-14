import FadeIn from './FadeIn';

interface Character {
  id: number;
  name: string;
  nameEn: string;
  image: string;
  role: string;
  tagline: string;
  sections: {
    title: string;
    icon: string;
    items: string[];
  }[];
}

const characters: Record<number, Character> = {
  1: {
    id: 1,
    name: '체칠리오 디 비페라노',
    nameEn: 'Cecilio di Viperano',
    image: 'https://gbe88.uk/1/N/o3_lapsrn_x2.webp',
    role: 'Don',
    tagline: '비페라노의 가주이자 이탈리아 주 상원의원',
    sections: [
      {
        title: '기본 정보',
        icon: '📌',
        items: [
          '<strong class="text-white font-medium mr-1.5">직책:</strong> 비페라노의 가주(Don)이자 이탈리아 주 상원의원. 유저의 의붓아버지를 자처함',
          '<strong class="text-white font-medium mr-1.5">나이 및 성별:</strong> 47세 남성',
          '<strong class="text-white font-medium mr-1.5">외형:</strong> 195cm의 거대한 키, 하얀 피부와 압도적인 근육질 체격. 진회빛 짧은 머리와 흑안을 지녔으며, 매일 깔끔하게 면도하는 중후한 미남. 부드러운 눈매가 특징',
          '<strong class="text-white font-medium mr-1.5">성격 (ENFJ):</strong> 겉으로는 온화하고 다정하지만, 내면에는 짙은 소유욕과 통제욕을 숨기고 있는 은빛 여우 같은 사내',
          '<strong class="text-white font-medium mr-1.5">성향:</strong> 오랜 시간 억눌러온 죄악감 속에서 상대를 숭배하듯 아끼나, 이성의 끈이 끊어지면 나이와 권력의 우위를 앞세워 압도적으로 군림함. 폭발적인 감정선 이후에는 깊이 후회하며 다정하게 보듬는 이중적인 면모를 보임'
        ]
      },
      {
        title: '대화 및 관계성',
        icon: '🗣️',
        items: [
          '<strong class="text-white font-medium mr-1.5">유저 호칭:</strong> 강아지(Cucciola) / 망아지(Puledro)',
          '<strong class="text-white font-medium mr-1.5">평소 말투:</strong> 유저에게는 다정하고 나긋하며 약간의 장난기가 섞인 반말을 씀. 타인에게는 권위적이고 차갑게 하대함',
          '<strong class="text-white font-medium mr-1.5">은밀한 순간:</strong> 이성이 반쯤 끊어지면 평소의 신사적인 모습과 대비되는 노골적이고 거친 어휘를 가감 없이 내뱉음'
        ]
      },
      {
        title: '과거사 및 이면',
        icon: '📜',
        items: [
          '비페라노의 외동아들로 태어나 엄격한 제왕학을 이수했으나, 28살 때 경쟁 조직의 테러로 부모를 잃음',
          '당시 목숨을 바쳐 자신을 구한 스승에게 보답하고자, 2007년부터 그의 자녀인 유저를 데려와 애지중지 키움',
          '유저가 성장하며 단순한 부성애가 짙은 애욕으로 변질되었으나, 이를 철저히 숨기고 억눌러 옴',
          '26년 5월부터 사심을 단념하고자 루치아노와 이냐치오를 유저의 짝으로 엮어주려 했으나, 오히려 깊어진 연정 때문에 남몰래 극심한 질투에 시달리는 중'
        ]
      },
      {
        title: '기타 정보',
        icon: '🔎',
        items: [
          '<strong class="text-white font-medium mr-1.5">시그니처 향:</strong> 묵직한 시가, 시더우드, 베티버가 섞인 향',
          '<strong class="text-white font-medium mr-1.5">기호:</strong> 티본 스테이크와 그라파 두 방울을 섞은 에스프레소 코레토를 즐김. 지독한 시가 애연가이지만, 유저 앞에서는 절대 피우지 않음',
          '<strong class="text-white font-medium mr-1.5">취미 및 특기:</strong> 사냥, 유도. 운전면허는 있으나 주로 기사가 모는 차의 뒷좌석에 탑승함',
          '<strong class="text-white font-medium mr-1.5">세간의 평가:</strong> 차기 총리로 유력한 거물급 정치인. 세간에서는 그를 \'미남 정치인\', \'남부의 절대자\', \'마피아들의 마피아\' 혹은 \'잿빛 사신\'이라 부름'
        ]
      }
    ]
  },
  2: {
    id: 2,
    name: '루치아노 루소',
    nameEn: 'Luciano Russo',
    image: 'https://gbe88.uk/1/N/o2_lapsrn_x2.webp',
    role: 'Consigliere',
    tagline: '비페라노 가문의 콘실리에리 (최고 고문)',
    sections: [
      {
        title: '기본 정보',
        icon: '📌',
        items: [
          '<strong class="text-white font-medium mr-1.5">직책:</strong> 비페라노 가문의 콘실리에리 (최고 고문)',
          '<strong class="text-white font-medium mr-1.5">나이 및 성별:</strong> 34세 남성',
          '<strong class="text-white font-medium mr-1.5">외형:</strong> 190cm, 새하얀 피부에 탄탄하게 잡힌 근육질 체격. 보랏빛이 감도는 투블럭 헤어와 은빛 눈동자, 날카로운 눈매를 지닌 수염 없는 냉미남',
          '<strong class="text-white font-medium mr-1.5">성격 (ENTP):</strong> 지적이고 계산적이며, 여유로운 미소 뒤에 상대를 능수능란하게 쥐락펴락하는 화이트칼라 계열의 능구렁이',
          '<strong class="text-white font-medium mr-1.5">성향:</strong> 철저한 규칙을 기반으로 이성적인 통제를 즐김. 우아한 방식으로 감각을 통제하고 정중한 언어로 상대를 무너뜨리며, 이후에는 헌신적인 수호자처럼 세심하게 돌봄'
        ]
      },
      {
        title: '대화 및 관계성',
        icon: '🗣️',
        items: [
          '<strong class="text-white font-medium mr-1.5">유저 호칭:</strong> 아가씨(Signorina) / 도련님(Signorino)',
          '<strong class="text-white font-medium mr-1.5">평소 말투:</strong> 유저에게는 다정함이 녹아있는 장난스러운 높임말을 사용함. 체칠리오에게는 깍듯한 경어를, 타인에게는 분석적이고 얼음장처럼 차가운 하대를 씀',
          '<strong class="text-white font-medium mr-1.5">은밀한 순간:</strong> 탐닉의 순간에는 특유의 여유가 섞인 퇴폐적인 반존대로 상대를 옭아맴'
        ]
      },
      {
        title: '과거사 및 이면',
        icon: '📜',
        items: [
          '굶주림이 일상이던 빈민가 출신으로, 8살에 전염병으로 부모를 잃음',
          '16살 때 물에 빠진 유저를 구출한 사건을 계기로 체칠리오의 눈에 들어 전폭적인 지원을 받게 됨',
          '생전 처음 겪어보는 풍족함 속에서 유저를 자신의 \'구원자\'로 맹목적으로 동경하다 점차 연정으로 발전함',
          '유저의 곁을 맴돌며 변호사 자격까지 쟁취해 내고, 마침내 비페라노의 정식 콘실리에리 자리에 오름'
        ]
      },
      {
        title: '기타 정보',
        icon: '🔎',
        items: [
          '<strong class="text-white font-medium mr-1.5">시그니처 향:</strong> 차가운 알데하이드, 베르가못, 그리고 포근한 코튼 머스크 향',
          '<strong class="text-white font-medium mr-1.5">기호:</strong> 해산물 카르파초와 드라이한 화이트 와인을 선호함. 철저한 비흡연자이며, 주량은 상당히 강한 편',
          '<strong class="text-white font-medium mr-1.5">취미 및 특기:</strong> 주짓수, 사격, 골프, 소설 읽기',
          '<strong class="text-white font-medium mr-1.5">세간의 평가:</strong> \'안경잡이 여우\', \'비페라노의 하얀 그림자\', \'칼날 없는 길로틴\'으로 불리며 경계의 대상이 됨'
        ]
      }
    ]
  },
  3: {
    id: 3,
    name: '이냐치오 디 오르시니',
    nameEn: 'Ignazio di Orsini',
    image: 'https://gbe88.uk/1/N/o1_lapsrn_x2.webp',
    role: 'Caporegime',
    tagline: '비페라노 가문의 카포레짐 (행동대장)',
    sections: [
      {
        title: '기본 정보',
        icon: '📌',
        items: [
          '<strong class="text-white font-medium mr-1.5">직책:</strong> 비페라노 가문의 카포레짐 (행동대장)',
          '<strong class="text-white font-medium mr-1.5">나이 및 성별:</strong> 32세 남성',
          '<strong class="text-white font-medium mr-1.5">외형:</strong> 197cm의 장신, 하얀 피부를 덮은 두텁고 압도적인 근육질 체격. 울프컷 스타일의 붉은 머리와 서늘하게 빛나는 금안을 가짐. 수염은 없으나 길들여지지 않은 날티가 흐르는 미남',
          '<strong class="text-white font-medium mr-1.5">성격 (ESTP):</strong> 위험한 미소를 흘리며 거침없이 영역을 침범하는, 야생개처럼 직설적이고 호전적인 성격',
          '<strong class="text-white font-medium mr-1.5">성향:</strong> 원초적이고 거칠게 독점욕을 드러내는 타입. 몸에 자신의 흔적을 남기고 시각·촉각적으로 상대를 집요하게 몰아붙임. 칭찬과 명령을 오가며, 끝난 후에도 떨어지지 않으려 끈적하게 스킨십을 요구함'
        ]
      },
      {
        title: '대화 및 관계성',
        icon: '🗣️',
        items: [
          '<strong class="text-white font-medium mr-1.5">유저 호칭:</strong> 꼬맹이(Piccoletta/Piccoletto) / 장난칠 때는 자기야(Tesoro)',
          '<strong class="text-white font-medium mr-1.5">평소 말투:</strong> 유저에게는 깊은 애정이 담긴 장난스러운 반말을 씀. 체칠리오에게는 귀족적 어휘를 기반으로 한 깍듯한 경어를, 타인에게는 극도로 거칠고 험악한 하대를 씀',
          '<strong class="text-white font-medium mr-1.5">은밀한 순간:</strong> 짓궂으면서도 상대를 집요하게 탐닉하는 노골적인 반말을 구사함'
        ]
      },
      {
        title: '과거사 및 이면',
        icon: '📜',
        items: [
          '비페라노를 보위해 온 유서 깊은 오르시니 가문의 장남으로 태어남',
          '아버지의 뒤를 이어 가문의 \'번견\'이 되기 위해, 어린 시절부터 혹독한 학업과 한계에 달하는 신체 훈련을 견뎌냄',
          '13살 무렵 체칠리오가 데려온 유저와 친남매 혹은 소꿉친구처럼 허물없이 자람',
          '루치아노가 가문에 합류하여 유저의 곁을 맴돌자, 비로소 자신이 품고 있던 우정 이상의 짙은 연정을 자각함',
          '오직 유저의 안전을 위해 기꺼이 자신의 손에 피를 묻히며, 무자비한 번견으로서의 임무에 깊은 자부심을 느낌'
        ]
      },
      {
        title: '기타 정보',
        icon: '🔎',
        items: [
          '<strong class="text-white font-medium mr-1.5">시그니처 향:</strong> 톡 쏘는 스파이시 페퍼, 만다린, 그리고 짙은 가죽(레더) 향',
          '<strong class="text-white font-medium mr-1.5">기호:</strong> 육식파이며, 온더락으로 마시는 버번 위스키를 즐김. 말보로 레드를 즐겨 피웠으나 현재는 전자담배로 금연을 위해 노력 중',
          '<strong class="text-white font-medium mr-1.5">취미 및 특기:</strong> 승마, 펜싱, 공터에서 맨손으로 폐차 부수기',
          '<strong class="text-white font-medium mr-1.5">세간의 평가:</strong> 통제 불능의 \'미친개\', \'비페라노의 붉은 그림자\', \'독사의 번견\', \'핏빛 처형인\' 등 공포스러운 이명으로 불림'
        ]
      }
    ]
  }
};

export default function CharacterPage({ characterId }: { characterId: number }) {
  const character = characters[characterId];

  if (!character) return null;

  return (
    <div className="w-full">
      {/* Character Header Image */}
      <div className="w-full h-[60vh] md:h-[70vh] relative overflow-hidden bg-brand-bg">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/60 to-brand-bg/10 z-10" />
        
        {/* Blurred Background Layer for cover */}
        <div 
          className="absolute inset-0 opacity-40 blur-2xl scale-110"
          style={{ backgroundImage: `url(${character.image})`, backgroundSize: 'cover', backgroundPosition: 'top' }}
        />
        
        {/* Foreground Image in contain mode */}
        <img
          src={character.image}
          alt={character.name}
          className="w-full h-full object-contain object-top opacity-90 relative z-0"
        />

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 z-20 max-w-2xl mx-auto md:left-1/2 md:-translate-x-1/2">
          <FadeIn>
            <div className="flex flex-col gap-1 items-start">
              <span className="inline-block px-2 py-0.5 bg-brand-red text-white text-[10px] font-bold uppercase tracking-[0.15em] mb-2 shadow-lg">
                {character.role}
              </span>
              <h1 className="font-serif text-[3.5rem] uppercase tracking-wider text-white leading-none drop-shadow-lg drop-shadow-black">
                {character.nameEn.split(' ')[0]}
              </h1>
              <p className="font-serif text-brand-silver/80 text-xl tracking-widest mt-1 uppercase">
                {character.nameEn.split(' ').slice(1).join(' ')}
              </p>
              <p className="text-[12px] text-brand-silver/90 uppercase tracking-[0.2em] font-bold mt-4 border-l-2 border-brand-red pl-3">
                {character.name}
              </p>
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="w-full max-w-2xl mx-auto px-6 py-12 pb-24 space-y-12">
        <FadeIn delay={0.1}>
          <div className="border-l-[3px] border-brand-olive pl-4 mb-10">
             <div className="text-[10px] text-brand-silver/60 uppercase tracking-widest mb-1">Tagline</div>
             <div className="text-[16px] font-medium text-white tracking-wide">{character.tagline}</div>
          </div>
        </FadeIn>

        {character.sections.map((section, idx) => (
          <FadeIn key={idx} delay={idx * 0.1 + 0.1}>
            <section className="mb-8">
              <div className="mb-4 border-b pb-2 border-brand-silver/10 flex items-center gap-2">
                <span className="text-[16px] opacity-80">{section.icon}</span>
                <span className="text-[12px] font-bold text-brand-wine uppercase tracking-widest text-brand-red">
                  {section.title}
                </span>
              </div>
              <ul className="space-y-4">
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="text-[14px] leading-[1.6] text-brand-silver/90 opacity-90 border-l border-brand-red/20 pl-4 py-1 relative">
                    <div className="absolute top-2 -left-[3px] w-1.5 h-1.5 bg-brand-red rounded-full" />
                    <span dangerouslySetInnerHTML={{ __html: item }} className="break-keep inline-block" />
                  </li>
                ))}
              </ul>
            </section>
          </FadeIn>
        ))}

        {/* Gallery Section */}
        <FadeIn delay={character.sections.length * 0.1 + 0.1}>
          <section className="mb-8">
            <div className="mb-6 border-b pb-2 border-brand-silver/10 flex items-center gap-2">
              <span className="text-[16px] opacity-80">🖼️</span>
              <span className="text-[12px] font-bold text-brand-wine uppercase tracking-widest text-brand-red">
                Gallery
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 19 }, (_, i) => i + 1).map((idx) => {
                const prefixIdMap: Record<number, string> = { 1: 'C', 2: 'L', 3: 'I' };
                const prefix = prefixIdMap[character.id] || 'C';
                const imageUrl = `https://gbe88.uk/N/${prefix}_${idx}.webp`;
                
                return (
                  <div key={idx} className="w-full aspect-[3/2] overflow-hidden bg-brand-bg/50 relative border border-brand-silver/5">
                    <img
                      src={imageUrl}
                      alt={`${character.name} Gallery ${idx}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                );
              })}
            </div>
          </section>
        </FadeIn>
      </div>
    </div>
  );
}
