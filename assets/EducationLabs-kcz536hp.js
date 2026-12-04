import{n as e,s as t,t as n}from"./jsx-runtime-lc9lxckx.js";import{t as r}from"./createLucideIcon-b29y3kb3.js";import{t as i}from"./play-gbhg8g9c.js";import{i as a,t as o}from"./index-n8c75ojj.js";var s=r(`arrow-left`,[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]),c=r(`external-link`,[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]),l=r(`map`,[[`path`,{d:`M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`,key:`169xi5`}],[`path`,{d:`M15 5.764v15`,key:`1pn4in`}],[`path`,{d:`M9 3.236v15`,key:`1uimfh`}]]),u=t(e(),1),ee=[`전기안전`,`전력·계통`,`BESS·PCS`,`EPC·시장`],d=[`입문`,`중급`,`심화`],f={입문:0,중급:1,심화:2},p=[{value:`default`,label:`기본순`},{value:`difficulty-asc`,label:`입문 → 심화순`},{value:`difficulty-desc`,label:`심화 → 입문순`}];function te(e,t={}){let{category:n=`전체`,difficulty:r=`전체`,sort:i=`default`}=t,a=new Set(t.completed||[]),o=C(e,t.query||``).map((e,t)=>({lab:e,idx:t})).filter(({lab:e})=>!(n!==`전체`&&e.category!==n||r!==`전체`&&e.difficulty!==r||t.incompleteOnly&&a.has(e.slug)));return i===`difficulty-asc`?o.sort((e,t)=>f[e.lab.difficulty]-f[t.lab.difficulty]||e.idx-t.idx):i===`difficulty-desc`&&o.sort((e,t)=>f[t.lab.difficulty]-f[e.lab.difficulty]||e.idx-t.idx),o.map(({lab:e})=>e)}var m=`bess_labs_completed_v1`;function h(e){try{let t=JSON.parse(e||`[]`);if(!Array.isArray(t))return[];let n=new Set(_.map(e=>e.slug));return[...new Set(t.filter(e=>typeof e==`string`&&n.has(e)))]}catch{return[]}}function ne(e,t=`전체`){let n={전체:0,입문:0,중급:0,심화:0};for(let r of e)t!==`전체`&&r.category!==t||(n.전체+=1,n[r.difficulty]+=1);return n}var g={slug:`curriculum-roadmap-hub`,label:`전체 교육 코스 안내(로드맵)`,description:`102종을 10개 트랙·직무별 추천 경로와 스킬 트리로 한눈에 보고, 진도 체크와 종합 모의고사까지 할 수 있어요.`,href:`/labs/curriculum-roadmap-hub.html`},_=[{id:`electric-shock-intensity`,no:1,code:`B8`,slug:`electric-shock-intensity`,title:`[초급 8] 전압·전류 인체 감전 피해 강도 체험실`,subtitle:`옴의 법칙과 IEC 60479-1 기준으로 전압·인체 저항·통전 시간에 따른 감전 위험 구간을 직관적으로 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`⚡`,tags:[`IEC 60479-1`,`옴의 법칙`,`감전 위험`,`인체 저항`],href:`/labs/electric-shock-intensity.html`,search:`b8¦전압전류인체감전피해강도체험실¦감전강도¦옴의법칙과iec604791기준으로전압인체저항통전시간에따른감전위험구간을직관적으로체험합니다¦초급개념¦초급¦입문¦전기안전¦electricshockintensity¦iec604791¦옴의법칙¦감전위험¦인체저항¦감전¦인체¦누전¦전격¦아크¦전기안전¦안전¦iec604791¦옴의법칙¦감전위험¦인체저항`},{id:`grounding-shock-flow`,no:2,code:`B17`,slug:`grounding-shock-flow`,title:`[초급 17] 설비·사람·대지 전류 흐름 체험실 (접지와 감전 원리)`,subtitle:`절연 불량 시 설비 외함·인체·접지극·대지로 흐르는 누설 전류 경로와 접지 저항의 보호 원리를 애니메이션으로 학습합니다.`,category:`전기안전`,difficulty:`입문`,icon:`🛡️`,tags:[`접지 원리`,`누설 전류`,`감전 보호`,`대지 귀로`],href:`/labs/grounding-shock-flow.html`,search:`b17¦설비사람대지전류흐름체험실접지와감전원리¦접지와감전¦절연불량시설비외함인체접지극대지로흐르는누설전류경로와접지저항의보호원리를애니메이션으로학습합니다¦초급개념¦초급¦입문¦전기안전¦groundingshockflow¦접지원리¦누설전류¦감전보호¦대지귀로¦접지¦대지¦지락¦ieee80¦iec62305¦피뢰¦접지원리¦누설전류¦감전보호¦대지귀로`},{id:`ess-pcs-2level-vs-3level`,no:3,code:`E8`,slug:`ess-pcs-2level-vs-3level`,title:`[설비·안전 8] ESS PCS 동작 원리 통합 시뮬레이터 (2-Level vs 3-Level NPC)`,subtitle:`DC-AC 전력 변환, IGBT 스위칭 PWM 파형, 2-Level과 3-Level NPC 토폴로지의 고조파·효율 차이를 비교 시뮬레이션합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`🔌`,tags:[`PCS`,`2-Level`,`3-Level NPC`,`PWM·IGBT`],href:`/labs/ess-pcs-2level-vs-3level.html`,search:`e8¦esspcs동작원리통합시뮬레이터2levelvs3levelnpc¦pcs23레벨¦dcac전력변환igbt스위칭pwm파형2level과3levelnpc토폴로지의고조파효율차이를비교시뮬레이션합니다¦설비물리안전¦설비안전¦심화¦besspcs¦esspcs2levelvs3level¦pcs¦2level¦3levelnpc¦pwmigbt¦pcs¦인버터¦igbt¦npc¦2level¦3level¦pwm¦컨버터¦3levelnpc¦pwmigbt¦ess¦dcac`},{id:`ac-sine-single-three-phase`,no:4,code:`B7`,slug:`ac-sine-single-three-phase`,title:`[초급 7] 교류(AC) 사인파 · 단상 220V & 3상 380V 원리 체험실`,subtitle:`60Hz 교류 사인파, 위상차(120°), 단상 220V와 3상 380V 선간·상전압 관계를 실시간 파형으로 이해합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`〰️`,tags:[`교류(AC)`,`단상 220V`,`3상 380V`,`위상차 120°`],href:`/labs/ac-sine-single-three-phase.html`,search:`b7¦교류ac사인파단상220v3상380v원리체험실¦교류사인파¦60hz교류사인파위상차120°단상220v와3상380v선간상전압관계를실시간파형으로이해합니다¦초급개념¦초급¦입문¦전력계통¦acsinesinglethreephase¦교류ac¦단상220v¦3상380v¦위상차120°¦교류¦사인파¦단상¦3상¦위상¦주파수¦220v¦380v¦교류ac¦단상220v¦3상380v¦위상차120°¦ac`},{id:`bess-project-a-to-z`,no:5,code:`B19`,slug:`bess-project-a-to-z`,title:`[초급 19] BESS 프로젝트 A to Z 체험실 (계약·설계·토목/건축·EPC·턴키·SI)`,subtitle:`사업 개발·계약 구조부터 기본/상세설계, 토목·건축, EPC·턴키·SI 역할 분담까지 BESS 전 주기를 한눈에 탐색합니다.`,category:`EPC·시장`,difficulty:`입문`,icon:`🏗️`,tags:[`EPC`,`턴키`,`SI`,`프로젝트 전주기`],href:`/labs/bess-project-a-to-z.html`,search:`b19¦bess프로젝트atoz체험실계약설계토목건축epc턴키si¦프로젝트az¦사업개발계약구조부터기본상세설계토목건축epc턴키si역할분담까지bess전주기를한눈에탐색합니다¦초급개념¦초급¦입문¦epc시장¦bessprojectatoz¦epc¦턴키¦si¦프로젝트전주기¦epc¦턴키¦계약¦토목¦건축¦조달¦인허가¦시공¦프로젝트¦공정¦벤더¦si¦프로젝트전주기¦bess`},{id:`duck-curve-bess-solution`,no:6,code:`B18`,slug:`duck-curve-bess-solution`,title:`[초급 18] 전력 계통의 진화: 덕 커브(Duck Curve)와 BESS 해결 체험실`,subtitle:`태양광 비중 확대에 따른 순부하 급변(덕 커브)과 출력제어 문제를 BESS 충·방전으로 완화하는 과정을 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🦆`,tags:[`덕 커브`,`태양광 출력제어`,`피크 저감`,`계통 유연성`],href:`/labs/duck-curve-bess-solution.html`,search:`b18¦전력계통의진화덕커브duckcurve와bess해결체험실¦덕커브¦태양광비중확대에따른순부하급변덕커브과출력제어문제를bess충방전으로완화하는과정을체험합니다¦초급개념¦초급¦입문¦전력계통¦duckcurvebesssolution¦덕커브¦태양광출력제어¦피크저감¦계통유연성¦덕커브¦duckcurve¦태양광¦출력제어¦피크¦신재생¦냉각¦효율¦태양광출력제어¦피크저감¦계통유연성¦bess`},{id:`bess-grid-command-hierarchy`,no:7,code:`O1`,slug:`bess-grid-command-hierarchy`,title:`[계통·시운전 1] BESS 전력 지휘 체계 체험실 (전력거래소·어그리게이터·통합관제소·EMS·SCADA)`,subtitle:`전력거래소(KPX) 급전 지령부터 어그리게이터·통합관제소·EMS·SCADA·현장 PCS까지 이어지는 제어 계층을 체험합니다.`,category:`BESS·PCS`,difficulty:`중급`,icon:`🛰️`,tags:[`전력거래소`,`VPP·어그리게이터`,`EMS`,`SCADA`],href:`/labs/bess-grid-command-hierarchy.html`,search:`o1¦bess전력지휘체계체험실전력거래소어그리게이터통합관제소emsscada¦지휘체계¦전력거래소kpx급전지령부터어그리게이터통합관제소emsscada현장pcs까지이어지는제어계층을체험합니다¦계통사업시운전¦계통시운전¦중급¦besspcs¦bessgridcommandhierarchy¦전력거래소¦vpp어그리게이터¦ems¦scada¦전력거래소¦어그리게이터¦vpp¦통합관제¦ems¦scada¦iec61850¦네트워크보안¦지휘¦vpp어그리게이터¦bess¦kpx¦pcs`},{id:`global-5-grid-codes`,no:8,code:`O2`,slug:`global-5-grid-codes`,title:`[계통·시운전 2] 글로벌 5대국 Grid Code 체험실`,subtitle:`한국·미국·유럽·호주·일본 등 주요 5개국 계통연계 기준(FRT, 주파수·전압 제어, Grid-Forming)을 비교 체험합니다.`,category:`EPC·시장`,difficulty:`중급`,icon:`🌍`,tags:[`Grid Code`,`FRT·LVRT`,`5대국 비교`,`계통연계 기준`],href:`/labs/global-5-grid-codes.html`,search:`o2¦글로벌5대국gridcode체험실¦gridcode¦한국미국유럽호주일본등주요5개국계통연계기준frt주파수전압제어gridforming을비교체험합니다¦계통사업시운전¦계통시운전¦중급¦epc시장¦global5gridcodes¦gridcode¦frtlvrt¦5대국비교¦계통연계기준¦gridcode¦그리드코드¦규격¦표준¦vrt¦frt¦ffr¦ieee1547¦계통연계¦네덜란드¦인도¦일본¦유럽¦frtlvrt¦5대국비교¦계통연계기준`},{id:`transformer-oil-bund`,no:9,code:`E4`,slug:`transformer-oil-bund`,title:`[설비·안전 4] 변압기 오일 번드(Oil Bund) 고도화 통합 시뮬레이터`,subtitle:`변압기 절연유 누유 시 방유제·자갈층·집유조·유분리기 설계와 110% 용량 기준을 인터랙티브로 체험합니다.`,category:`전기안전`,difficulty:`심화`,icon:`🛢️`,tags:[`오일 번드`,`방유제·110%`,`유수분리기`,`NFPA 850·IEC 61936`],href:`/labs/transformer-oil-bund.html`,search:`e4¦변압기오일번드oilbund고도화통합시뮬레이터¦오일번드¦변압기절연유누유시방유제자갈층집유조유분리기설계와110용량기준을인터랙티브로체험합니다¦설비물리안전¦설비안전¦심화¦전기안전¦transformeroilbund¦오일번드¦방유제110¦유수분리기¦nfpa850iec61936¦오일번드¦oilbund¦방유제¦절연유¦집유조¦유분리기¦변압기¦nfpa850¦iec61936¦ieee980¦방유제110¦유수분리기¦nfpa850iec61936`},{id:`transformer-hysteresis-loss`,no:10,code:`E1`,slug:`transformer-hysteresis-loss`,title:`[설비·안전 1] 변압기 원리 · 히스테리시스 · 손실 복합 체험실`,subtitle:`변압기 전자기 유도 원리, B-H 히스테리시스 곡선, 철손(히스테리시스·와전류)·동손 및 효율 변화를 인터랙티브로 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`⚡`,tags:[`전자기 유도`,`B-H 히스테리시스`,`철손·동손`,`IEC 60076`],href:`/labs/transformer-hysteresis-loss.html`,search:`e1¦변압기원리히스테리시스손실복합체험실¦변압기손실¦변압기전자기유도원리bh히스테리시스곡선철손히스테리시스와전류동손및효율변화를인터랙티브로체험합니다¦설비물리안전¦설비안전¦중급¦전력계통¦transformerhysteresisloss¦전자기유도¦bh히스테리시스¦철손동손¦iec60076¦변압기¦히스테리시스¦bh곡선¦철손¦동손¦와전류¦무부하손실¦부하손실¦자속¦권선비¦코어손실¦iec60076¦전자기유도¦bh히스테리시스¦철손동손¦bh`},{id:`bess-thermal-runaway-suppression`,no:11,code:`E6`,slug:`bess-thermal-runaway-suppression`,title:`[설비·안전 6] BESS 열폭주 · 가스 검지 · 소화 설비 연동 체험실`,subtitle:`리튬이온 배터리 열폭주 전이 단계, 오프가스(H2·CO·VOC) 검지 및 주수·가스계 소화 설비 연동 시퀀스를 인터랙티브로 체험합니다.`,category:`전기안전`,difficulty:`심화`,icon:`🔥`,tags:[`열폭주`,`오프가스 검지`,`소화 설비 연동`,`NFPA 855·UL 9540A`],href:`/labs/bess-thermal-runaway-suppression.html`,search:`e6¦bess열폭주가스검지소화설비연동체험실¦열폭주¦리튬이온배터리열폭주전이단계오프가스h2covoc검지및주수가스계소화설비연동시퀀스를인터랙티브로체험합니다¦설비물리안전¦설비안전¦심화¦전기안전¦bessthermalrunawaysuppression¦열폭주¦오프가스검지¦소화설비연동¦nfpa855ul9540a¦열폭주¦thermalrunaway¦오프가스¦offgas¦가스검지¦소화¦화재¦nfpa855¦ul9540a¦스프링클러¦주수¦배연¦폭발¦오프가스검지¦소화설비연동¦nfpa855ul9540a¦bess¦h2¦co¦voc`},{id:`transformer-internal-protection`,no:12,code:`E3`,slug:`transformer-internal-protection`,title:`[설비·안전 3] 유입 변압기 내부 보호장치 체험실 (부흐홀츠 계전기 · 방압장치 · 콘서베이터)`,subtitle:`유입 변압기 내부 고장 시 부흐홀츠 계전기(96)·방압장치(PRD)·콘서베이터·흡습호흡기의 동작 원리와 트립 연동을 체험합니다.`,category:`전기안전`,difficulty:`중급`,icon:`🛡️`,tags:[`부흐홀츠 계전기`,`방압장치(PRD)`,`콘서베이터`,`흡습호흡기`],href:`/labs/transformer-internal-protection.html`,search:`e3¦유입변압기내부보호장치체험실부흐홀츠계전기방압장치콘서베이터¦변압기보호¦유입변압기내부고장시부흐홀츠계전기96방압장치prd콘서베이터흡습호흡기의동작원리와트립연동을체험합니다¦설비물리안전¦설비안전¦중급¦전기안전¦transformerinternalprotection¦부흐홀츠계전기¦방압장치prd¦콘서베이터¦흡습호흡기¦부흐홀츠¦buchholz¦방압장치¦방압변¦prd¦콘서베이터¦conservator¦유입변압기¦흡습호흡기¦변압기보호¦유온계¦권선온도계¦부흐홀츠계전기¦방압장치prd`},{id:`transformer-3phase-dyn11`,no:13,code:`E2`,slug:`transformer-3phase-dyn11`,title:`[설비·안전 2] 변압기 3상 결선 · 제3고조파 · 벡터군(Dyn11) 체험실`,subtitle:`Y-Y·Δ-Y·Dyn11 3상 결선 벡터군(30° 위상차), Δ권선 제3고조파 순환 억제 및 중성점 접지 원리를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🔺`,tags:[`Dyn11·벡터군`,`3상 결선`,`제3고조파(180Hz)`,`IEC 60076`],href:`/labs/transformer-3phase-dyn11.html`,search:`e2¦변압기3상결선제3고조파벡터군dyn11체험실¦3상결선¦yyδydyn113상결선벡터군30°위상차δ권선제3고조파순환억제및중성점접지원리를체험합니다¦설비물리안전¦설비안전¦심화¦전력계통¦transformer3phasedyn11¦dyn11벡터군¦3상결선¦제3고조파180hz¦iec60076¦dyn11¦ynd11¦벡터군¦vectorgroup¦3상결선¦제3고조파¦3고조파¦고조파¦δy¦델타결선¦와이결선¦위상차30¦dyn11벡터군¦제3고조파180hz¦iec60076¦yy`},{id:`substation-grounding-step-touch`,no:14,code:`E5`,slug:`substation-grounding-step-touch`,title:`[설비·안전 5] 변전소 접지망 & 보폭전압 · 접촉전압 · 감전자 긴급 구조 체험실`,subtitle:`지락 시 대지전위상승(GPR) 전위 깔때기, 보폭·접촉전압 인체 경로와 발 모아 끌기 탈출, 감전자 구조 순서(차단기 → 절연 구출봉)를 현장 실습으로 체험합니다. 접지망 설계 계산(Wenner·Sverak)은 [중급 8] 접지망 설계에서 다뤄요.`,category:`전기안전`,difficulty:`심화`,icon:`⚡`,tags:[`지락 GPR`,`보폭·접촉전압 탈출`,`감전자 긴급 구조`,`현장 실습`],href:`/labs/substation-grounding-step-touch.html`,search:`e5¦변전소접지망보폭전압접촉전압감전자긴급구조체험실¦gpr감전구조¦지락시대지전위상승gpr전위깔때기보폭접촉전압인체경로와발모아끌기탈출감전자구조순서차단기→절연구출봉를현장실습으로체험합니다접지망설계계산wennersverak은중급8접지망설계에서다뤄요¦설비물리안전¦설비안전¦심화¦전기안전¦substationgroundingsteptouch¦지락gpr¦보폭접촉전압탈출¦감전자긴급구조¦현장실습¦보폭전압¦접촉전압¦stepvoltage¦touchvoltage¦gpr¦대지전위상승¦전위깔때기¦감전자¦긴급구조¦감전구조¦절연구출봉¦발모아끌기¦쇄석층¦지락gpr¦보폭접촉전압탈출¦감전자긴급구조¦현장실습`},{id:`protection-coordination-tcc-ocr`,no:15,code:`P2`,slug:`protection-coordination-tcc-ocr`,title:`[보호·통신 2] 보호협조 & TCC(한시-전류 곡선) 체험실 (ANSI 50/51 OCR)`,subtitle:`과전류 계전기(50/51 OCR)의 반한시·순시 특성 곡선(TCC)과 상·하위 차단기 협조 시간차(CTI) 설계를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`📈`,tags:[`보호협조·TCC`,`ANSI 50/51 OCR`,`IEC 60255`,`CTI 협조여유`],href:`/labs/protection-coordination-tcc-ocr.html`,search:`p2¦보호협조tcc한시전류곡선체험실ansi5051ocr¦보호협조¦과전류계전기5051ocr의반한시순시특성곡선tcc과상하위차단기협조시간차cti설계를체험합니다¦보호통신판넬¦보호통신¦심화¦전력계통¦protectioncoordinationtccocr¦보호협조tcc¦ansi5051ocr¦iec60255¦cti협조여유¦보호협조¦tcc¦한시전류¦ocr¦과전류계전기¦ansi50¦ansi51¦5051¦반한시¦순시트립¦cti¦ieee242¦보호협조tcc¦ansi5051ocr¦iec60255¦cti협조여유¦ansi`},{id:`differential-relay-87t-87b`,no:16,code:`P1`,slug:`differential-relay-87t-87b`,title:`[보호·통신 1] 비율차동 계전기(87T / 87B) 동작 원리 체험실`,subtitle:`변압기(87T)·모선(87B) 내부/외부 고장 판별, 동작전류·억제전류 기울기(Slope) 및 제2고조파 돌입전류 억제를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🛡️`,tags:[`비율차동 87T/87B`,`Dual Slope`,`제2고조파 억제`,`Dyn11 위상보정`],href:`/labs/differential-relay-87t-87b.html`,search:`p1¦비율차동계전기87t87b동작원리체험실¦비율차동¦변압기87t모선87b내부외부고장판별동작전류억제전류기울기slope및제2고조파돌입전류억제를체험합니다¦보호통신판넬¦보호통신¦심화¦전력계통¦differentialrelay87t87b¦비율차동87t87b¦dualslope¦제2고조파억제¦dyn11위상보정¦비율차동¦차동계전기¦87t¦87b¦87t87b¦억제전류¦동작전류¦돌입전류¦제2고조파¦ct포화¦모선보호¦비율차동87t87b¦dualslope¦제2고조파억제¦dyn11위상보정`},{id:`iec61850-goose-sv-prp-hsr`,no:17,code:`P3`,slug:`iec61850-goose-sv-prp-hsr`,title:`[보호·통신 3] IEC 61850 디지털 변전소 (GOOSE · SV · MMS) & PRP/HSR 이중화 체험실`,subtitle:`IEC 61850 3계층(Station·Bay·Process Bus), GOOSE(<3ms)·SV·MMS 패킷 흐름 및 PRP/HSR 무중단 이중화를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🌐`,tags:[`IEC 61850`,`GOOSE·SV·MMS`,`PRP/HSR 이중화`,`Merging Unit·PTP`],href:`/labs/iec61850-goose-sv-prp-hsr.html`,search:`p3¦iec61850디지털변전소goosesvmmsprphsr이중화체험실¦iec61850¦iec618503계층stationbayprocessbusgoose3mssvmms패킷흐름및prphsr무중단이중화를체험합니다¦보호통신판넬¦보호통신¦심화¦전력계통¦iec61850goosesvprphsr¦iec61850¦goosesvmms¦prphsr이중화¦mergingunitptp¦iec61850¦goose¦sampledvalues¦sv¦mms¦prp¦hsr¦디지털변전소¦processbus¦stationbus¦ied¦mergingunit¦ptp¦goosesvmms¦prphsr이중화¦mergingunitptp¦prphsr`},{id:`transformer-switchgear-centralized-vs-distributed`,no:18,code:`P5`,slug:`transformer-switchgear-centralized-vs-distributed`,title:`[보호·통신 5] 변압기 전후 집중형 vs 분산형 스위치 판넬 & 보호계전기 연동`,subtitle:`변압기 전후 집중형·분산형 스위치기어 배치에 따른 CT 부담(Burden)·포화, ZSI 선택차단 및 50BF 차단기 실패 보호 연동을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🏛️`,tags:[`집중형 vs 분산형`,`스위치기어·배전반`,`CT 부담·50BF`,`ZSI 보호연동`],href:`/labs/transformer-switchgear-centralized-vs-distributed.html`,search:`p5¦변압기전후집중형vs분산형스위치판넬보호계전기연동¦스위치판넬¦변압기전후집중형분산형스위치기어배치에따른ct부담burden포화zsi선택차단및50bf차단기실패보호연동을체험합니다¦보호통신판넬¦보호통신¦심화¦전력계통¦transformerswitchgearcentralizedvsdistributed¦집중형vs분산형¦스위치기어배전반¦ct부담50bf¦zsi보호연동¦집중형¦분산형¦스위치판넬¦스위치기어¦배전반¦변압기전후¦보호계전기¦연동¦switchgear¦centralized¦distributed¦zsi¦50bf¦ctburden¦집중형vs분산형¦스위치기어배전반¦ct부담50bf¦zsi보호연동¦ct`},{id:`gis-ais-hv-switchgear-relay`,no:19,code:`P4`,slug:`gis-ais-hv-switchgear-relay`,title:`[보호·통신 4] GIS · AIS · 고압 배전반(Switchgear) & 보호계전기 연동`,subtitle:`가스절연(GIS)·공기절연(AIS)·고압 배전반 구조와 공간·절연 특성, 보호계전기(87B·50/51·67) 연동 시퀀스를 비교 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🏛️`,tags:[`GIS·AIS 비교`,`SF6·친환경 가스`,`고압 배전반`,`보호계전기 연동`],href:`/labs/gis-ais-hv-switchgear-relay.html`,search:`p4¦gisais고압배전반switchgear보호계전기연동¦gis배전반¦가스절연gis공기절연ais고압배전반구조와공간절연특성보호계전기87b505167연동시퀀스를비교체험합니다¦보호통신판넬¦보호통신¦심화¦전력계통¦gisaishvswitchgearrelay¦gisais비교¦sf6친환경가스¦고압배전반¦보호계전기연동¦gis¦ais¦고압배전반¦가스절연개폐장치¦공기절연개폐장치¦sf6¦sf6¦switchgear¦개폐장치¦변전소¦metalclad¦이중모선¦15cb¦gisais비교¦sf6친환경가스¦보호계전기연동`},{id:`circuit-breaker-arc-interlock-cb-ds-es`,no:20,code:`E7`,slug:`circuit-breaker-arc-interlock-cb-ds-es`,title:`[설비·안전 7] 차단기(VCB · GIS/SF₆) 아크 소호 원리 & 인터록(CB · DS · ES)`,subtitle:`진공차단기(VCB)와 SF₆ 차단기의 전류 영점 아크 소호·TRV 원리 및 CB·DS·ES 안전 인터록과 LOTO 절차를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`⚙️`,tags:[`VCB·SF6 차단기`,`아크 소호·TRV`,`CB·DS·ES 인터록`,`LOTO 안전절차`],href:`/labs/circuit-breaker-arc-interlock-cb-ds-es.html`,search:`e7¦차단기vcbgissf6아크소호원리인터록cbdses¦아크인터록¦진공차단기vcb와sf6차단기의전류영점아크소호trv원리및cbdses안전인터록과loto절차를체험합니다¦설비물리안전¦설비안전¦심화¦전력계통¦circuitbreakerarcinterlockcbdses¦vcbsf6차단기¦아크소호trv¦cbdses인터록¦loto안전절차¦차단기¦vcb¦sf6¦sf6¦아크¦소호¦인터록¦cb¦ds¦es¦단로기¦접지개폐기¦interlock¦trv¦currentzero¦vcbsf6차단기¦아크소호trv¦cbdses인터록¦loto안전절차¦gissf¦sf¦loto`},{id:`transformer-oltc-parallel-control`,no:21,code:`O3`,slug:`transformer-oltc-parallel-control`,title:`[계통·시운전 3] 변압기 OLTC 무정전 전압 제어 & 병렬운전 협조`,subtitle:`부하시 탭절환기(OLTC) 무정전 절환 시퀀스, AVR·LDC 전압 제어 및 병렬 변압기 순환전류 억제 협조 제어 원리를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🔄`,tags:[`OLTC 탭절환`,`AVR·LDC 전압제어`,`병렬운전 협조`,`순환전류 억제`],href:`/labs/transformer-oltc-parallel-control.html`,search:`o3¦변압기oltc무정전전압제어병렬운전협조¦oltc¦부하시탭절환기oltc무정전절환시퀀스avrldc전압제어및병렬변압기순환전류억제협조제어원리를체험합니다¦계통사업시운전¦계통시운전¦심화¦전력계통¦transformeroltcparallelcontrol¦oltc탭절환¦avrldc전압제어¦병렬운전협조¦순환전류억제¦oltc¦탭절환¦무정전¦전압제어¦병렬운전¦순환전류¦ldc¦avr¦변압기¦부하시탭¦oltc탭절환¦avrldc전압제어¦병렬운전협조¦순환전류억제`},{id:`microgrid-seamless-transfer-blackstart`,no:22,code:`O4`,slug:`microgrid-seamless-transfer-blackstart`,title:`[계통·시운전 4] 마이크로그리드 무순단 절체(Seamless Transfer) & 블랙스타트(Black Start)`,subtitle:`Grid-Forming(GFM) 기반 계통연계↔단독운전 무순단 절체, 5단계 블랙스타트 순차 기동 및 ANSI 25 동기검정 재병입을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`🌐`,tags:[`무순단 절체`,`블랙스타트`,`GFM·가상관성`,`ANSI 25 동기검정`],href:`/labs/microgrid-seamless-transfer-blackstart.html`,search:`o4¦마이크로그리드무순단절체seamlesstransfer블랙스타트blackstart¦마이크로그리드¦gridforminggfm기반계통연계↔단독운전무순단절체5단계블랙스타트순차기동및ansi25동기검정재병입을체험합니다¦계통사업시운전¦계통시운전¦심화¦besspcs¦microgridseamlesstransferblackstart¦무순단절체¦블랙스타트¦gfm가상관성¦ansi25동기검정¦마이크로그리드¦무순단¦절체¦seamlesstransfer¦블랙스타트¦blackstart¦단독운전¦gfm¦gfl¦gridforming¦microgrid¦ansi25¦동기검정¦무순단절체¦gfm가상관성¦ansi25동기검정¦ansi`},{id:`sat-composite-troubleshooting-mission`,no:23,code:`O5`,slug:`sat-composite-troubleshooting-mission`,title:`[계통·시운전 5] [복합 연계형] 현장 시운전(SAT) 복합 트러블슈팅 미션`,subtitle:`계통 위치별(MP-1~MP-4) 측정 포인트, 87T CT극성·Dyn11, Modbus/GOOSE, BESS 역송전, OLTC/APF 및 ANSI 25 복합 고장을 진단·조치합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🔧`,tags:[`SAT 시운전`,`복합 트러블슈팅`,`고장진단·MP-1~4`,`보호계전기·BESS`],href:`/labs/sat-composite-troubleshooting-mission.html`,search:`o5¦복합연계형현장시운전sat복합트러블슈팅미션¦sat미션¦계통위치별mp1mp4측정포인트87tct극성dyn11modbusgoosebess역송전oltcapf및ansi25복합고장을진단조치합니다¦계통사업시운전¦계통시운전¦심화¦전력계통¦satcompositetroubleshootingmission¦sat시운전¦복합트러블슈팅¦고장진단mp14¦보호계전기bess¦sat¦시운전¦트러블슈팅¦복합연계¦고장진단¦commissioning¦troubleshooting¦보호계전기¦변전소¦sat시운전¦복합트러블슈팅¦고장진단mp14¦보호계전기bess¦mp1¦mp4¦ct¦goose¦bess¦oltcapf¦ansi`},{id:`bess-substation-fat-sat-bart-gridcode`,no:24,code:`O6`,slug:`bess-substation-fat-sat-bart-gridcode`,title:`[계통·시운전 6] BESS · 변전소 계통 연계 시운전(FAT / SAT / BART) & 그리드 코드`,subtitle:`공장출하(FAT)→현장연동(SAT)→자율운전성능(BART) 단계별 시운전 검증과 LVRT/HVRT·주파수 드룹(PFCM/FFR) 그리드 코드 적합성을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`⚡`,tags:[`FAT·SAT·BART`,`그리드 코드`,`LVRT·HVRT·FRT`,`계통연계시험`],href:`/labs/bess-substation-fat-sat-bart-gridcode.html`,search:`o6¦bess변전소계통연계시운전fatsatbart그리드코드¦fatsatbart¦공장출하fat→현장연동sat→자율운전성능bart단계별시운전검증과lvrthvrt주파수드룹pfcmffr그리드코드적합성을체험합니다¦계통사업시운전¦계통시운전¦심화¦besspcs¦besssubstationfatsatbartgridcode¦fatsatbart¦그리드코드¦lvrthvrtfrt¦계통연계시험¦fat¦sat¦bart¦계통연계¦시운전¦그리드코드¦gridcode¦frt¦lvrt¦hvrt¦fatsatbart¦lvrthvrtfrt¦계통연계시험¦bess¦lvrthvrt¦pfcmffr`},{id:`basic-vir-power-pqs-pf`,no:25,code:`B1`,slug:`basic-vir-power-pqs-pf`,title:`[초급 1] 전기 3대 요소(V · I · R)와 전력(P · Q · S) · 역률 직관 체험실`,subtitle:`전압(V)·전류(I)·저항(R) 옴의 법칙과 유효전력(P)·무효전력(Q)·피상전력(S) 및 역률(Power Factor)을 직관적으로 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`📐`,tags:[`V·I·R 옴의 법칙`,`유효·무효·피상전력`,`역률(PF) 개선`,`초급 개념`],href:`/labs/basic-vir-power-pqs-pf.html`,search:`b1¦전기3대요소vir와전력pqs역률직관체험실¦vir전력¦전압v전류i저항r옴의법칙과유효전력p무효전력q피상전력s및역률powerfactor을직관적으로체험합니다¦초급개념¦초급¦입문¦전력계통¦basicvirpowerpqspf¦vir옴의법칙¦유효무효피상전력¦역률pf개선¦초급개념¦옴의법칙¦유효전력¦무효전력¦피상전력¦역률¦powerfactor¦전기3대요소¦전압전류저항¦vir¦pqs¦vir옴의법칙¦유효무효피상전력¦역률pf개선¦초급개념`},{id:`basic-substation-bess-sld-symbols`,no:26,code:`B2`,slug:`basic-substation-bess-sld-symbols`,title:`[초급 2] 변전소 · BESS 단선도(SLD) 기호 해독 & 전력 경로 길찾기 체험실`,subtitle:`변전소·BESS 단선도(SLD)의 차단기·변압기·단로기·CT·PT 기호를 해독하고 전력 경로를 따라가며 익힙니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🗺️`,tags:[`단선도(SLD)`,`차단기·변압기 기호`,`CT·PT·단로기`,`전력 경로 길찾기`],href:`/labs/basic-substation-bess-sld-symbols.html`,search:`b2¦변전소bess단선도sld기호해독전력경로길찾기체험실¦단선도기호¦변전소bess단선도sld의차단기변압기단로기ctpt기호를해독하고전력경로를따라가며익힙니다¦초급개념¦초급¦입문¦전력계통¦basicsubstationbesssldsymbols¦단선도sld¦차단기변압기기호¦ctpt단로기¦전력경로길찾기¦단선도¦sld¦singlelinediagram¦전력경로¦차단기기호¦변압기기호¦기호해독¦ctpt¦ptct¦단선도sld¦차단기변압기기호¦ctpt단로기¦전력경로길찾기¦bess¦ct¦pt`},{id:`basic-dc-ac-1ph-3ph-waveforms`,no:27,code:`B3`,slug:`basic-dc-ac-1ph-3ph-waveforms`,title:`[초급 3] 직류(DC) vs 교류(AC) · 1상 vs 3상 파형 & DC↔AC 변환 기초 실험실`,subtitle:`직류와 교류, 1상·3상 파형의 차이와 DC↔AC 변환(정류·인버터)의 기초를 파형으로 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🔌`,tags:[`직류·교류`,`1상·3상 파형`,`DC↔AC 변환`,`초급 개념`],href:`/labs/basic-dc-ac-1ph-3ph-waveforms.html`,search:`b3¦직류dcvs교류ac1상vs3상파형dc↔ac변환기초실험실¦dcac파형¦직류와교류1상3상파형의차이와dc↔ac변환정류인버터의기초를파형으로체험합니다¦초급개념¦초급¦입문¦전력계통¦basicdcac1ph3phwaveforms¦직류교류¦1상3상파형¦dc↔ac변환¦초급개념¦직류¦교류¦dc¦ac¦1상¦3상¦단상¦파형¦인버터¦정류¦직류교류¦1상3상파형¦dc↔ac변환¦초급개념`},{id:`basic-em-induction-transformer-turns`,no:28,code:`B4`,slug:`basic-em-induction-transformer-turns`,title:`[초급 4] 전자기 유도 · 변압기 권선비 & 옴의 법칙 기초 체험실`,subtitle:`전자기 유도로 생기는 전압과 변압기 권선비, 옴의 법칙에 따른 전류 관계를 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🧲`,tags:[`전자기 유도`,`변압기 권선비`,`옴의 법칙`,`초급 개념`],href:`/labs/basic-em-induction-transformer-turns.html`,search:`b4¦전자기유도변압기권선비옴의법칙기초체험실¦전자기유도¦전자기유도로생기는전압과변압기권선비옴의법칙에따른전류관계를체험합니다¦초급개념¦초급¦입문¦전력계통¦basiceminductiontransformerturns¦전자기유도¦변압기권선비¦옴의법칙¦초급개념¦전자기유도¦권선비¦페러데이¦변압기권선¦변압기권선비¦옴의법칙¦초급개념`},{id:`voltage-drop-fault-mva-cable`,no:29,code:`I1`,slug:`voltage-drop-fault-mva-cable`,title:`[중급 1] 전압강하(ΔV) · 단락용량(MVA/kA) & 케이블 규격 선정 실습실`,subtitle:`선로 전압강하(ΔV), 단락용량(MVA/kA), 허용전류에 맞는 케이블 규격 선정을 계산으로 실습합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`📉`,tags:[`전압강하 ΔV`,`단락용량 MVA/kA`,`케이블 규격`,`중급 심화`],href:`/labs/voltage-drop-fault-mva-cable.html`,search:`i1¦전압강하δv단락용량mvaka케이블규격선정실습실¦전압강하단락¦선로전압강하δv단락용량mvaka허용전류에맞는케이블규격선정을계산으로실습합니다¦중급심화¦중급¦중급¦전력계통¦voltagedropfaultmvacable¦전압강하δv¦단락용량mvaka¦케이블규격¦중급심화¦전압강하¦단락용량¦mva¦ka¦케이블규격¦허용전류¦전압강하δv¦단락용량mvaka¦중급심화`},{id:`overcurrent-relay-50-51-tcc`,no:30,code:`I2`,slug:`overcurrent-relay-50-51-tcc`,title:`[중급 2] 과전류 계전기(50/51 · 50N/51N) 시간-전류 곡선(TCC) & 순차 트립 협조 체험실`,subtitle:`과전류 계전기(50/51 · 50N/51N)의 시간-전류 곡선과 상·하위 차단기의 순차 트립 협조를 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`⏱️`,tags:[`과전류 계전기 50/51`,`50N/51N`,`시간-전류 곡선`,`순차 트립 협조`],href:`/labs/overcurrent-relay-50-51-tcc.html`,search:`i2¦과전류계전기505150n51n시간전류곡선tcc순차트립협조체험실¦과전류계전¦과전류계전기505150n51n의시간전류곡선과상하위차단기의순차트립협조를체험합니다¦중급심화¦중급¦중급¦전력계통¦overcurrentrelay5051tcc¦과전류계전기5051¦50n51n¦시간전류곡선¦순차트립협조¦50n¦51n¦순차트립¦지락과전류¦과전류계전기5051¦50n51n¦시간전류곡선¦순차트립협조¦tcc`},{id:`bess-cycle-crate-soc-soh-thermal`,no:31,code:`I3`,slug:`bess-cycle-crate-soc-soh-thermal`,title:`[중급 3] BESS 충·방전 사이클 · C-rate · SOC/SOH & 열관리 기초 체험실`,subtitle:`BESS 충·방전 사이클, C-rate, SOC/SOH와 열관리의 기초 관계를 체험합니다.`,category:`BESS·PCS`,difficulty:`중급`,icon:`🔋`,tags:[`충·방전 사이클`,`C-rate`,`SOC/SOH`,`열관리`],href:`/labs/bess-cycle-crate-soc-soh-thermal.html`,search:`i3¦bess충방전사이클cratesocsoh열관리기초체험실¦bess사이클¦bess충방전사이클cratesocsoh와열관리의기초관계를체험합니다¦중급심화¦중급¦중급¦besspcs¦besscyclecratesocsohthermal¦충방전사이클¦crate¦socsoh¦열관리¦crate¦soc¦soh¦충방전¦방전사이클¦충방전사이클¦socsoh¦열관리¦bess`},{id:`grounding-tt-tn-it-rcd-arc`,no:32,code:`I4`,slug:`grounding-tt-tn-it-rcd-arc`,title:`[중급 4] 접지(TT · TN · IT) · 누전차단기(RCD/GFCI) & 감전·아크 안전 기초 체험실`,subtitle:`TT·TN·IT 접지 방식, 누전차단기(RCD/GFCI), 감전·아크 안전의 기초를 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`🚨`,tags:[`TT·TN·IT 접지`,`누전차단기 RCD/GFCI`,`감전·아크 안전`,`중급 심화`],href:`/labs/grounding-tt-tn-it-rcd-arc.html`,search:`i4¦접지tttnit누전차단기rcdgfci감전아크안전기초체험실¦접지누전차단¦tttnit접지방식누전차단기rcdgfci감전아크안전의기초를체험합니다¦중급심화¦중급¦중급¦전력계통¦groundingtttnitrcdarc¦tttnit접지¦누전차단기rcdgfci¦감전아크안전¦중급심화¦누전차단기¦rcd¦gfci¦tttn¦tns¦it계통¦tttnit접지¦누전차단기rcdgfci¦감전아크안전¦중급심화¦tt¦tn¦it¦rcdgfci`},{id:`grid-inertia-scr-syncon-vs-gfm-bess`,no:33,code:`A1`,slug:`grid-inertia-scr-syncon-vs-gfm-bess`,title:`[고급 1] 계통 관성(Inertia) · 단락비(SCR) & 동기조상기 vs GFM BESS 비교 체험실`,subtitle:`계통 관성(H)·RoCoF와 단락비(SCR)가 약계통 안정도에 주는 영향을 보고, 동기조상기와 GFM BESS를 비교합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`⚡`,tags:[`계통 관성·RoCoF`,`단락비 SCR`,`동기조상기`,`GFM BESS`],href:`/labs/grid-inertia-scr-syncon-vs-gfm-bess.html`,search:`a1¦계통관성inertia단락비scr동기조상기vsgfmbess비교체험실¦관성scr¦계통관성hrocof와단락비scr가약계통안정도에주는영향을보고동기조상기와gfmbess를비교합니다¦고급심화¦고급¦심화¦전력계통¦gridinertiascrsynconvsgfmbess¦계통관성rocof¦단락비scr¦동기조상기¦gfmbess¦계통관성¦inertia¦rocof¦단락비¦scr¦동기조상기¦약계통¦weakgrid¦계통관성rocof¦단락비scr¦gfmbess¦gfm¦bess`},{id:`ct-saturation-inrush-2nd-harmonic-87t`,no:34,code:`A2`,slug:`ct-saturation-inrush-2nd-harmonic-87t`,title:`[고급 2] CT 포화(Saturation) · 변압기 여자돌입전류(Inrush) & 2고조파 억제(87T) 실험실`,subtitle:`변압기 여자돌입전류와 CT 철심 포화가 87T 비율차동에 주는 영향, 2고조파 억제와 CT 정격 선정을 실험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🧲`,tags:[`CT 포화`,`여자돌입전류 Inrush`,`2고조파 억제`,`87T`],href:`/labs/ct-saturation-inrush-2nd-harmonic-87t.html`,search:`a2¦ct포화saturation변압기여자돌입전류inrush2고조파억제87t실험실¦ct포화¦변압기여자돌입전류와ct철심포화가87t비율차동에주는영향2고조파억제와ct정격선정을실험합니다¦고급심화¦고급¦심화¦전력계통¦ctsaturationinrush2ndharmonic87t¦ct포화¦여자돌입전류inrush¦2고조파억제¦87t¦여자돌입¦inrush¦2고조파억제¦harmonicrestraint¦철심포화¦saturation¦5p20¦ct포화¦여자돌입전류inrush¦87t¦ct`},{id:`surge-arrester-insulation-coordination-bil`,no:35,code:`A3`,slug:`surge-arrester-insulation-coordination-bil`,title:`[고급 3] 뇌·개폐 서지(Surge) 전파 · 피뢰기(LA) & 절연협조(BIL) 체험실`,subtitle:`뇌·개폐 서지 진행파의 반사·투과, ZnO 피뢰기(LA) 제한전압과 이격거리, 변압기 BIL 절연여유를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🌩️`,tags:[`뇌·개폐 서지`,`피뢰기 LA`,`절연협조 BIL`,`진행파`],href:`/labs/surge-arrester-insulation-coordination-bil.html`,search:`a3¦뇌개폐서지surge전파피뢰기la절연협조bil체험실¦서지bil¦뇌개폐서지진행파의반사투과zno피뢰기la제한전압과이격거리변압기bil절연여유를체험합니다¦고급심화¦고급¦심화¦전력계통¦surgearresterinsulationcoordinationbil¦뇌개폐서지¦피뢰기la¦절연협조bil¦진행파¦서지¦surge¦피뢰기¦bil¦절연협조¦진행파¦zno¦tov¦뇌개폐서지¦피뢰기la¦절연협조bil¦la`},{id:`pv-bess-hybrid-dc-ac-coupled-curtailment`,no:36,code:`A4`,slug:`pv-bess-hybrid-dc-ac-coupled-curtailment`,title:`[고급 4] PV + BESS 하이브리드(DC-Coupled vs AC-Coupled) & 출력제어 최적화 체험실`,subtitle:`DC·AC 연계 PV+BESS의 효율과 클리핑 회수, 램프레이트 평활화, 출력제어(Curtailment) 흡수를 비교합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`☀️`,tags:[`DC-Coupled vs AC-Coupled`,`클리핑 회수`,`램프레이트`,`출력제어`],href:`/labs/pv-bess-hybrid-dc-ac-coupled-curtailment.html`,search:`a4¦pvbess하이브리드dccoupledvsaccoupled출력제어최적화체험실¦pvbess¦dcac연계pvbess의효율과클리핑회수램프레이트평활화출력제어curtailment흡수를비교합니다¦고급심화¦고급¦심화¦besspcs¦pvbesshybriddcaccoupledcurtailment¦dccoupledvsaccoupled¦클리핑회수¦램프레이트¦출력제어¦dccoupled¦accoupled¦하이브리드¦클리핑¦clipping¦램프레이트¦ramprate¦curtailment¦dccoupledvsaccoupled¦클리핑회수¦출력제어¦pv¦bess¦dc¦ac`},{id:`seismic-analysis-regional-notation-measurement`,no:37,code:`C1`,slug:`seismic-analysis-regional-notation-measurement`,title:`[EPC 실무 1] 지진 해석 · 국가별/지역별 표기 방식 & 지진 측정 이해 체험실`,subtitle:`P파·S파 계측과 PGA·gal 환산, 변전소·BESS 응답스펙트럼·전도 검토, 국가별 진도 표기(MMI·JMA·EMS-98) 변환을 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🌍`,tags:[`규모 vs 진도`,`PGA·gal 환산`,`응답스펙트럼·IEEE 693`,`MMI·JMA·EMS-98`],href:`/labs/seismic-analysis-regional-notation-measurement.html`,search:`c1¦지진해석국가별지역별표기방식지진측정이해체험실¦지진해석¦p파s파계측과pgagal환산변전소bess응답스펙트럼전도검토국가별진도표기mmijmaems98변환을체험합니다¦epc실무¦epc실무¦심화¦epc시장¦seismicanalysisregionalnotationmeasurement¦규모vs진도¦pgagal환산¦응답스펙트럼ieee693¦mmijmaems98¦지진¦내진¦seismic¦pga¦응답스펙트럼¦ieee693¦mmi¦jma¦ems98¦규모vs진도¦pgagal환산¦응답스펙트럼ieee693¦mmijmaems98¦bess`},{id:`bess-bizdev-economics-npv-irr-dscr-rtb-due-diligence`,no:38,code:`D1`,slug:`bess-bizdev-economics-npv-irr-dscr-rtb-due-diligence`,title:`[BD 심화 1] BESS 사업개발 경제성 검토(NPV · IRR · DSCR) & RTB 사업권 인수 실사(Due Diligence) 체험실`,subtitle:`15년 현금흐름으로 NPV·IRR·DSCR을 계산하고, 민감도·수익 적층 중복 방지와 RTB 사업권 인수 실사(6대 영역 Red Flag·SPA 방어 조항)를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`💼`,tags:[`NPV·IRR·DSCR`,`민감도·토네이도`,`수익 적층`,`RTB 실사·Red Flag`],href:`/labs/bess-bizdev-economics-npv-irr-dscr-rtb-due-diligence.html`,search:`d1¦bess사업개발경제성검토npvirrdscrrtb사업권인수실사duediligence체험실¦경제성실사¦15년현금흐름으로npvirrdscr을계산하고민감도수익적층중복방지와rtb사업권인수실사6대영역redflagspa방어조항를체험합니다¦사업개발bd심화¦bd심화¦심화¦epc시장¦bessbizdeveconomicsnpvirrdscrrtbduediligence¦npvirrdscr¦민감도토네이도¦수익적층¦rtb실사redflag¦경제성¦사업성¦npv¦irr¦dscr¦rtb¦duediligence¦인수실사¦redflag¦수익적층¦revenuestacking¦augmentation¦npvirrdscr¦민감도토네이도¦rtb실사redflag¦bess¦spa`},{id:`bess-site-fire-protection-water-hydrant-access-policy`,no:39,code:`A5`,slug:`bess-site-fire-protection-water-hydrant-access-policy`,title:`[고급 5] BESS 사이트 소방 설계 · 소화수조/소화전 · 소방차 진입로 & 국가별 정책 체험실`,subtitle:`풍향별 풍상 게이트 진입과 소화전 전개, 소화수조·오염 소화수 저류조 용량 계산, 5개 지역 소방 정책과 소방 당국(AHJ) 협의 4단계를 체험합니다.`,category:`전기안전`,difficulty:`심화`,icon:`🚒`,tags:[`풍상 2중 게이트`,`소화수조·소화전`,`오염수 저류조`,`국가별 소방 정책`],href:`/labs/bess-site-fire-protection-water-hydrant-access-policy.html`,search:`a5¦bess사이트소방설계소화수조소화전소방차진입로국가별정책체험실¦소방설계¦풍향별풍상게이트진입과소화전전개소화수조오염소화수저류조용량계산5개지역소방정책과소방당국ahj협의4단계를체험합니다¦고급심화¦고급¦심화¦전기안전¦besssitefireprotectionwaterhydrantaccesspolicy¦풍상2중게이트¦소화수조소화전¦오염수저류조¦국가별소방정책¦소방설계¦소화수조¦소화전¦hydrant¦소방차¦진입로¦풍상¦upwind¦저류조¦nfpa855¦nfcc¦knoxbox¦ahj¦풍상2중게이트¦소화수조소화전¦오염수저류조¦국가별소방정책¦bess`},{id:`bess-substation-noise-db-octave-barrier-maekawa`,no:40,code:`C2`,slug:`bess-substation-noise-db-octave-barrier-maekawa`,title:`[EPC 실무 2] BESS · 변전소 소음 해석(dB) · 주파수 특성 & 방음벽 설계 체험실`,subtitle:`변압기·PCS·HVAC 소음의 dB 합성과 거리 감쇠, Maekawa 방음벽 회절 감쇠·옥타브 밴드 스펙트럼, 저소음 대책과 5개국 소음 기준을 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🔇`,tags:[`dB 합성·거리 감쇠`,`Maekawa 방음벽`,`옥타브 밴드·저주파`,`국가별 소음 기준`],href:`/labs/bess-substation-noise-db-octave-barrier-maekawa.html`,search:`c2¦bess변전소소음해석db주파수특성방음벽설계체험실¦소음해석¦변압기pcshvac소음의db합성과거리감쇠maekawa방음벽회절감쇠옥타브밴드스펙트럼저소음대책과5개국소음기준을체험합니다¦epc실무¦epc실무¦심화¦epc시장¦besssubstationnoisedboctavebarriermaekawa¦db합성거리감쇠¦maekawa방음벽¦옥타브밴드저주파¦국가별소음기준¦소음¦방음벽¦흡음¦maekawa¦프레넬¦옥타브¦데시벨¦dba¦bs4142¦npfi¦저주파험음¦청력보호구¦db합성거리감쇠¦maekawa방음벽¦옥타브밴드저주파¦국가별소음기준¦bess¦pcs¦hvac`},{id:`substation-aux-power-dc-ats-ups`,no:41,code:`A6`,slug:`substation-aux-power-dc-ats-ups`,title:`[고급 6] 변전소 소내전원(Aux Power) · 110V/125V DC 제어전원 & 이중화(ATS/UPS) 체험실`,subtitle:`ATS·UPS 이중화와 DC 축전지·트립코일·비접지 지락을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🔋`,tags:[`소내전원`,`ATS`,`UPS`],href:`/labs/substation-aux-power-dc-ats-ups.html`,search:`a6¦변전소소내전원auxpower110v125vdc제어전원이중화atsups체험실¦소내전원¦atsups이중화와dc축전지트립코일비접지지락을체험합니다¦고급심화¦고급¦심화¦전력계통¦substationauxpowerdcatsups¦소내전원¦ats¦ups¦소내전원¦ats¦ups¦tcs¦ieee485¦dc¦atsups`},{id:`mv-hv-cable-sheath-bonding-derating`,no:42,code:`A7`,slug:`mv-hv-cable-sheath-bonding-derating`,title:`[고급 7] MV/HV 지중 케이블 시스(Sheath) 접지 · 순환전류 & 포설 저감계수 체험실`,subtitle:`시스 접지 방식별 순환전류와 포설 조건별 허용전류를 비교합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🔌`,tags:[`시스`,`Sheath`,`크로스본딩`],href:`/labs/mv-hv-cable-sheath-bonding-derating.html`,search:`a7¦mvhv지중케이블시스sheath접지순환전류포설저감계수체험실¦케이블시스¦시스접지방식별순환전류와포설조건별허용전류를비교합니다¦고급심화¦고급¦심화¦전력계통¦mvhvcablesheathbondingderating¦시스¦sheath¦크로스본딩¦시스¦sheath¦크로스본딩¦포설¦저감계수¦mvhv`},{id:`bess-heavy-lift-crane-wind-ground`,no:43,code:`C3`,slug:`bess-heavy-lift-crane-wind-ground`,title:`[EPC 실무 3] BESS 컨테이너 · 변압기 중량물 양중(크레인 선정) · 풍속 제한 & 지반 지지력 체험실`,subtitle:`크레인 선정과 슬링 장력·풍속·지반 지지력을 교육용 모델로 비교합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🏗️`,tags:[`중량물`,`양중`,`크레인`],href:`/labs/bess-heavy-lift-crane-wind-ground.html`,search:`c3¦bess컨테이너변압기중량물양중크레인선정풍속제한지반지지력체험실¦중량물양중¦크레인선정과슬링장력풍속지반지지력을교육용모델로비교합니다¦epc실무¦epc실무¦심화¦epc시장¦bessheavyliftcranewindground¦중량물¦양중¦크레인¦중량물¦양중¦크레인¦아웃트리거¦슬링¦bess`},{id:`bess-performance-capacity-rte-augmentation`,no:44,code:`A8`,slug:`bess-performance-capacity-rte-augmentation`,title:`[고급 8] BESS 성능시험(Capacity · RTE Test) · 가용률(Availability) & 용량보강(Augmentation) 전략 체험실`,subtitle:`측정 경계별 용량·RTE와 가용률·용량보강 전략을 비교합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`📊`,tags:[`성능시험`,`RTE`,`Augmentation`],href:`/labs/bess-performance-capacity-rte-augmentation.html`,search:`a8¦bess성능시험capacityrtetest가용률availability용량보강augmentation전략체험실¦성능시험¦측정경계별용량rte와가용률용량보강전략을비교합니다¦고급심화¦고급¦심화¦besspcs¦bessperformancecapacityrteaugmentation¦성능시험¦rte¦augmentation¦성능시험¦rte¦augmentation¦용량보강¦가용률¦bess`},{id:`grid-volt-var-droop-pq-statcom`,no:45,code:`A9`,slug:`grid-volt-var-droop-pq-statcom`,title:`[고급 9] 계통 무효전력(Q) 제어 · Volt-Var/Droop · PCS P-Q 우선순위 & STATCOM 모드 체험실`,subtitle:`Volt-Var 드룹과 PCS P-Q 우선순위·STATCOM 운전을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`⚡`,tags:[`Volt-Var`,`STATCOM`,`무효전력`],href:`/labs/grid-volt-var-droop-pq-statcom.html`,search:`a9¦계통무효전력q제어voltvardrooppcspq우선순위statcom모드체험실¦무효전력¦voltvar드룹과pcspq우선순위statcom운전을체험합니다¦고급심화¦고급¦심화¦전력계통¦gridvoltvardrooppqstatcom¦voltvar¦statcom¦무효전력¦voltvar¦statcom¦무효전력¦pq¦드룹¦pcs`},{id:`epc-bop-si-dor-interface-risk`,no:46,code:`C4`,slug:`epc-bop-si-dor-interface-risk`,title:`[EPC 실무 4] EPC · BOP · SI 책임분계(DOR) & 인터페이스 리스크 관리 체험실`,subtitle:`EPC·BOP·SI 책임 공백·중복과 경계면 사고·합동 가압 절차를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`📋`,tags:[`책임분계`,`인터페이스`],href:`/labs/epc-bop-si-dor-interface-risk.html`,search:`c4¦epcbopsi책임분계dor인터페이스리스크관리체험실¦책임분계¦epcbopsi책임공백중복과경계면사고합동가압절차를체험합니다¦epc실무¦epc실무¦심화¦epc시장¦epcbopsidorinterfacerisk¦책임분계¦인터페이스¦책임분계¦dor¦인터페이스¦icd¦bop¦epc¦si`},{id:`grid-harmonic-resonance-filter-ieee519-g55`,no:47,code:`A10`,slug:`grid-harmonic-resonance-filter-ieee519-g55`,title:`[고급 10] 계통 고조파 공진(Harmonic Resonance) · 필터 설계 & IEEE 519 / G5/5 적합성 체험실`,subtitle:`케이블 공진과 Detuned·C-Type 필터 및 고조파 평가 절차를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🌊`,tags:[`고조파`,`필터`,`공진`],href:`/labs/grid-harmonic-resonance-filter-ieee519-g55.html`,search:`a10¦계통고조파공진harmonicresonance필터설계ieee519g55적합성체험실¦고조파공진¦케이블공진과detunedctype필터및고조파평가절차를체험합니다¦고급심화¦고급¦심화¦전력계통¦gridharmonicresonancefilterieee519g55¦고조파¦필터¦공진¦고조파¦공진¦detuned¦ctype¦g55¦ieee519¦필터`},{id:`basic-electrical-meters-multimeter-clamp-megger-safety`,no:48,code:`B5`,slug:`basic-electrical-meters-multimeter-clamp-megger-safety`,title:`[초급 5] 전기 계측기(멀티미터 · 클램프미터 · 절연저항계 메거) 올바른 사용법 & 오결선 안전 체험실`,subtitle:`멀티미터·클램프미터·메거의 결선과 잔류전하·계측기 정격 안전을 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`🔧`,tags:[`멀티미터`,`클램프미터`,`메거`],href:`/labs/basic-electrical-meters-multimeter-clamp-megger-safety.html`,search:`b5¦전기계측기멀티미터클램프미터절연저항계메거올바른사용법오결선안전체험실¦계측기¦멀티미터클램프미터메거의결선과잔류전하계측기정격안전을체험합니다¦초급개념¦초급¦입문¦전기안전¦basicelectricalmetersmultimeterclampmeggersafety¦멀티미터¦클램프미터¦메거¦멀티미터¦클램프미터¦메거¦megger¦계측기¦catiiiiv`},{id:`basic-circuit-breakers-mccb-elb-acb-vcb-ratings`,no:49,code:`B6`,slug:`basic-circuit-breakers-mccb-elb-acb-vcb-ratings`,title:`[초급 6] 차단기(MCCB · ELB · ACB · VCB) 종류별 원리 & 정격(AF · AT · Icu) 해독 체험실`,subtitle:`MCCB·ELB·ACB·VCB의 원리와 AF·AT·차단용량 명판 및 인출 안전을 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`🔌`,tags:[`차단기`,`AF·AT`,`Icu·Ics`],href:`/labs/basic-circuit-breakers-mccb-elb-acb-vcb-ratings.html`,search:`b6¦차단기mccbelbacbvcb종류별원리정격afaticu해독체험실¦차단기종류¦mccbelbacbvcb의원리와afat차단용량명판및인출안전을체험합니다¦초급개념¦초급¦입문¦전기안전¦basiccircuitbreakersmccbelbacbvcbratings¦차단기¦afat¦icuics¦차단기종류¦명판¦afat¦icu¦ics¦mccb¦elb¦차단기¦icuics¦acb¦vcb¦af¦at`},{id:`transformer-cooling-onan-onaf-ofwf-aging-dga`,no:50,code:`I5`,slug:`transformer-cooling-onan-onaf-ofwf-aging-dga`,title:`[중급 5] 변압기 냉각 방식(ONAN/ONAF/OFWF) · 부하율별 수명(열화) & DGA(유중가스분석) 입문 체험실`,subtitle:`냉각 방식별 열평형, 부하율에 따른 절연지 수명 열화, 듀발 삼각형 DGA 진단의 기초를 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`🔥`,tags:[`ONAN·ONAF·OFWF`,`Hot-Spot·수명 열화`,`DGA 듀발 삼각형`],href:`/labs/transformer-cooling-onan-onaf-ofwf-aging-dga.html`,search:`i5¦변압기냉각방식onanonafofwf부하율별수명열화dga유중가스분석입문체험실¦냉각수명dga¦냉각방식별열평형부하율에따른절연지수명열화듀발삼각형dga진단의기초를체험합니다¦중급심화¦중급¦중급¦전력계통¦transformercoolingonanonafofwfagingdga¦onanonafofwf¦hotspot수명열화¦dga듀발삼각형¦냉각방식¦onan¦onaf¦ofaf¦ofwf¦유중가스¦dga¦듀발¦duval¦절연지¦수명열화¦hotspot¦onanonafofwf¦hotspot수명열화¦dga듀발삼각형`},{id:`three-phase-unbalance-neutral-3rd-harmonic-open-phase-46`,no:51,code:`I6`,slug:`three-phase-unbalance-neutral-3rd-harmonic-open-phase-46`,title:`[중급 6] 3상 불평형(Unbalance) · 중성선 과전류(3고조파) & 결상(Open Phase) 보호 체험실`,subtitle:`3상 불평형과 3고조파에 의한 중성선 과전류, 중성선 단선 과전압, 결상과 역상 과전류(ANSI 46) 보호의 기초를 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`⚖️`,tags:[`3상 불평형`,`중성선 3고조파`,`결상·ANSI 46`],href:`/labs/three-phase-unbalance-neutral-3rd-harmonic-open-phase-46.html`,search:`i6¦3상불평형unbalance중성선과전류3고조파결상openphase보호체험실¦불평형결상¦3상불평형과3고조파에의한중성선과전류중성선단선과전압결상과역상과전류ansi46보호의기초를체험합니다¦중급심화¦중급¦중급¦전력계통¦threephaseunbalanceneutral3rdharmonicopenphase46¦3상불평형¦중성선3고조파¦결상ansi46¦불평형¦중성선과전류¦3고조파¦결상¦openphase¦openneutral¦역상과전류¦ansi46¦nemamg1¦3상불평형¦중성선3고조파¦결상ansi46¦ansi`},{id:`grid-dynamic-modeling-rms-emt-r0-r1-r2-validation`,no:52,code:`A11`,slug:`grid-dynamic-modeling-rms-emt-r0-r1-r2-validation`,title:`[고급 11] 계통 연계 동적 모델링(RMS PSS®E vs EMT PSCAD) & R0/R1/R2 모델 검증 체험실`,subtitle:`약계통에서 RMS(PSS®E)와 EMT(PSCAD) 해석이 갈리는 이유와, 호주 AEMO 의 R1·R2 모델 제출·현장 실측 Overlay 검증 흐름을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🖥️`,tags:[`RMS vs EMT`,`약계통 SCR·PLL`,`R1·R2 모델 검증`],href:`/labs/grid-dynamic-modeling-rms-emt-r0-r1-r2-validation.html`,search:`a11¦계통연계동적모델링rmspss®evsemtpscadr0r1r2모델검증체험실¦rmsemt모델¦약계통에서rmspss®e와emtpscad해석이갈리는이유와호주aemo의r1r2모델제출현장실측overlay검증흐름을체험합니다¦고급심화¦고급¦심화¦전력계통¦griddynamicmodelingrmsemtr0r1r2validation¦rmsvsemt¦약계통scrpll¦r1r2모델검증¦동적모델¦rms¦emt¦pss®e¦pscad¦r0r1¦r2모델¦dmat¦차동기¦sso¦모델검증¦hil¦rmsvsemt¦약계통scrpll¦r1r2모델검증¦pss¦r0r1r2¦aemo¦r1¦r2`},{id:`bess-daily-scheduling-market-bidding-aging-optimization`,no:53,code:`A12`,slug:`bess-daily-scheduling-market-bidding-aging-optimization`,title:`[고급 12] BESS 일간 충·방전 스케줄링 · 시장 입찰 & 배터리 열화(Aging) 최적화 체험실`,subtitle:`24시간 가격 곡선에서 왕복효율과 열화 비용을 뺀 일간 순수익을 계산하고, Cycle·Calendar 열화와 수익 적층(차익거래 + 주파수 예비력 + 용량시장)의 SOC 여유를 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`📈`,tags:[`차익거래·손익분기`,`Cycle·Calendar 열화`,`수익 적층·SOC 여유`],href:`/labs/bess-daily-scheduling-market-bidding-aging-optimization.html`,search:`a12¦bess일간충방전스케줄링시장입찰배터리열화aging최적화체험실¦스케줄열화¦24시간가격곡선에서왕복효율과열화비용을뺀일간순수익을계산하고cyclecalendar열화와수익적층차익거래주파수예비력용량시장의soc여유를체험합니다¦고급심화¦고급¦심화¦besspcs¦bessdailyschedulingmarketbiddingagingoptimization¦차익거래손익분기¦cyclecalendar열화¦수익적층soc여유¦스케줄링¦차익거래¦arbitrage¦smp¦시장입찰¦열화비용¦calendaraging¦cycleaging¦손익분기¦ffr¦fcas¦headroom¦차익거래손익분기¦cyclecalendar열화¦수익적층soc여유¦bess¦soc`},{id:`sf6-free-gis-bess-eol-recycling-dismantling-safety`,no:54,code:`A13`,slug:`sf6-free-gis-bess-eol-recycling-dismantling-safety`,title:`[고급 13] 친환경 SF₆-Free GIS 전환 · BESS 폐기/재활용(EoL) & 해체 안전 체험실`,subtitle:`SF₆ 대체 절연매체(Clean Air·C4-FN·C5-FK)의 GWP와 저온 액화를 비교하고, BESS 수명 종료 때의 0V 심층방전·전압 반발, 재활용 경제성과 해체·운송 안전 절차를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`♻️`,tags:[`SF₆-Free GIS·GWP`,`EU F-Gas 규정`,`BESS EoL·재활용`,`해체·운송 안전`],href:`/labs/sf6-free-gis-bess-eol-recycling-dismantling-safety.html`,search:`a13¦친환경sf6freegis전환bess폐기재활용eol해체안전체험실¦sf6freeeol¦sf6대체절연매체cleanairc4fnc5fk의gwp와저온액화를비교하고bess수명종료때의0v심층방전전압반발재활용경제성과해체운송안전절차를체험합니다¦고급심화¦고급¦심화¦epc시장¦sf6freegisbesseolrecyclingdismantlingsafety¦sf6freegisgwp¦eufgas규정¦besseol재활용¦해체운송안전¦sf6free¦친환경gis¦fgas¦gwp¦c4fn¦cleanair¦폐배터리¦재활용¦eol¦심층방전¦전압반발¦블랙매스¦un3480¦배터리여권¦해체¦sf6freegisgwp¦eufgas규정¦besseol재활용¦해체운송안전¦sf¦gis¦bess¦c5fk`},{id:`arc-flash-shock-ppe-loto-basics`,no:55,code:`B9`,slug:`arc-flash-shock-ppe-loto-basics`,title:`[초급 9] 감전 · 아크플래시(Arc Flash) 기초 & PPE · LOTO 안전 체험실`,subtitle:`인체 통전전류(IEC 60479-1), 아크플래시 사고에너지·경계거리와 PPE 범주(NFPA 70E), LOTO 6단계(OSHA 1910.147)의 기초를 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`⚡`,tags:[`아크플래시`,`PPE 범주`,`LOTO`],href:`/labs/arc-flash-shock-ppe-loto-basics.html`,search:`b9¦감전아크플래시arcflash기초ppeloto안전체험실¦아크플래시loto¦인체통전전류iec604791아크플래시사고에너지경계거리와ppe범주nfpa70eloto6단계osha1910147의기초를체험합니다¦초급개념¦초급¦입문¦전기안전¦arcflashshockppelotobasics¦아크플래시¦ppe범주¦loto¦아크플래시¦arcflash¦calcm¦ppe범주¦loto¦lockout¦1910147¦nfpa70e¦ppe¦nfpa¦osha`},{id:`sequence-control-relay-timer-self-holding-interlock`,no:56,code:`B10`,slug:`sequence-control-relay-timer-self-holding-interlock`,title:`[초급 10] 시퀀스 제어(릴레이 · 타이머 · 자기유지 · 인터록) 도면 해독 체험실`,subtitle:`a/b 접점과 자기유지, On/Off-Delay 타이머와 순차 기동, 정·역회전·ATS 인터록을 래더 도면으로 해독합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🎛️`,tags:[`자기유지`,`타이머`,`인터록`],href:`/labs/sequence-control-relay-timer-self-holding-interlock.html`,search:`b10¦시퀀스제어릴레이타이머자기유지인터록도면해독체험실¦시퀀스제어¦ab접점과자기유지onoffdelay타이머와순차기동정역회전ats인터록을래더도면으로해독합니다¦초급개념¦초급¦입문¦전력계통¦sequencecontrolrelaytimerselfholdinginterlock¦자기유지¦타이머¦인터록¦시퀀스제어¦자기유지¦selfholding¦래더도면¦ondelay¦offdelay¦정역회전¦인터록b접점¦타이머¦인터록¦ats`},{id:`wire-size-sq-awg-crimp-torque-contact-resistance-thermography`,no:57,code:`B11`,slug:`wire-size-sq-awg-crimp-torque-contact-resistance-thermography`,title:`[초급 11] 전선 규격(SQ/AWG) · 압착 단자 체결 토크 & 접촉저항 발열(열화상) 체험실`,subtitle:`SQ↔AWG 환산과 허용전류·전압강하, 단자 체결 토크와 접촉저항 발열(I²R), 열화상 ΔT 판정(NETA)을 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`🔩`,tags:[`SQ·AWG`,`체결 토크`,`열화상 ΔT`],href:`/labs/wire-size-sq-awg-crimp-torque-contact-resistance-thermography.html`,search:`b11¦전선규격sqawg압착단자체결토크접촉저항발열열화상체험실¦전선토크열화상¦sq↔awg환산과허용전류전압강하단자체결토크와접촉저항발열i2r열화상δt판정neta을체험합니다¦초급개념¦초급¦입문¦전기안전¦wiresizesqawgcrimptorquecontactresistancethermography¦sqawg¦체결토크¦열화상δt¦awg¦kcmil¦압착단자¦체결토크¦토크마킹¦접촉저항¦열화상¦thermograph¦방사율¦neta¦sqawg¦열화상δt¦sq`},{id:`dc-1500v-arc-bess-rack-fault-fuse-coordination`,no:58,code:`I14`,slug:`dc-1500v-arc-bess-rack-fault-fuse-coordination`,title:`[중급 14] DC 1500V 아크 특성 · BESS 랙 단락전류 & 초속단 퓨즈 협조 체험실`,subtitle:`영점 없는 DC 1500V 아크 소호, 병렬 랙과 PCS 커패시터의 단락전류(L/R), aR/gR 퓨즈·Pyrofuse·컨택터·DC MCCB 협조를 체험합니다.`,category:`BESS·PCS`,difficulty:`중급`,icon:`🔋`,tags:[`DC 1500V 아크`,`랙 단락전류`,`aR/gR 퓨즈`],href:`/labs/dc-1500v-arc-bess-rack-fault-fuse-coordination.html`,search:`i14¦dc1500v아크특성bess랙단락전류초속단퓨즈협조체험실¦dc아크퓨즈협조¦영점없는dc1500v아크소호병렬랙과pcs커패시터의단락전류lrargr퓨즈pyrofuse컨택터dcmccb협조를체험합니다¦중급심화¦중급¦중급¦besspcs¦dc1500varcbessrackfaultfusecoordination¦dc1500v아크¦랙단락전류¦argr퓨즈¦dc1500v¦직류아크¦아크슈트¦랙단락¦ar퓨즈¦gr퓨즈¦pyrofuse¦컨택터용착¦iec602697¦dc1500v아크¦랙단락전류¦argr퓨즈¦dc¦bess¦pcs¦lr¦mccb`},{id:`substation-grounding-ieee80-wenner-step-touch`,no:59,code:`I7`,slug:`substation-grounding-ieee80-wenner-step-touch`,title:`[중급 7] 변전소 접지망(IEEE 80) · 대지저항률 측정 & 보폭/접촉전압 체험실`,subtitle:`Wenner 4전극 대지저항률과 2층 토양, IEEE Std 80 메쉬 접지망(Sverak R_g·Km·Ks·Ki), 쇄석 Cs 와 허용 접촉·보폭전압, 전위전이를 체험합니다.`,category:`전기안전`,difficulty:`중급`,icon:`🌍`,tags:[`Wenner 4전극`,`IEEE 80 메쉬`,`전위전이`],href:`/labs/substation-grounding-ieee80-wenner-step-touch.html`,search:`i7¦변전소접지망ieee80대지저항률측정보폭접촉전압체험실¦접지망설계¦wenner4전극대지저항률과2층토양ieeestd80메쉬접지망sverakrgkmkski쇄석cs와허용접촉보폭전압전위전이를체험합니다¦중급심화¦중급¦중급¦전기안전¦substationgroundingieee80wennersteptouch¦wenner4전극¦ieee80메쉬¦전위전이¦wenner¦대지저항률¦겉보기저항률¦ieeestd80¦sverak¦메쉬전압¦전위전이¦transferredpotential¦wenner4전극¦ieee80메쉬`},{id:`lightning-protection-rolling-sphere-bonding-spd-coordination`,no:60,code:`I8`,slug:`lightning-protection-rolling-sphere-bonding-spd-coordination`,title:`[중급 8] 외부 피뢰설비(회전구체법) · 등전위 본딩 & 내부 SPD(Class I~III) 협조 체험실`,subtitle:`IEC 62305 회전구체법 보호높이와 이격거리, SPD Type 1·2·3 에너지 협조와 리드선 유도전압, 등전위 본딩을 체험합니다.`,category:`전기안전`,difficulty:`중급`,icon:`🌩️`,tags:[`회전구체법`,`SPD Type 1·2·3`,`등전위 본딩`],href:`/labs/lightning-protection-rolling-sphere-bonding-spd-coordination.html`,search:`i8¦외부피뢰설비회전구체법등전위본딩내부spdclassiiii협조체험실¦피뢰spd협조¦iec62305회전구체법보호높이와이격거리spdtype123에너지협조와리드선유도전압등전위본딩을체험합니다¦중급심화¦중급¦중급¦전기안전¦lightningprotectionrollingspherebondingspdcoordination¦회전구체법¦spdtype123¦등전위본딩¦피뢰설비¦회전구체¦rollingsphere¦iec62305¦spd¦서지보호장치¦등전위본딩¦이격거리¦측면섬락¦lpl¦회전구체법¦spdtype123¦iii`},{id:`induction-motor-starting-dol-star-delta-vfd-protection-49-66`,no:61,code:`I9`,slug:`induction-motor-starting-dol-star-delta-vfd-protection-49-66`,title:`[중급 9] 유도전동기 기동 방식(직입 · Y-Δ · 소프트스타터 · VFD) & 보호(49/66) 체험실`,subtitle:`직입·Y-Δ·소프트스타터·VFD 기동의 돌입전류·전압강하·토크와 열과부하(49)·구속·빈번 기동 제한(66) 보호를 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`⚙️`,tags:[`기동 방식`,`ANSI 49·66`,`VFD`],href:`/labs/induction-motor-starting-dol-star-delta-vfd-protection-49-66.html`,search:`i9¦유도전동기기동방식직입yδ소프트스타터vfd보호4966체험실¦전동기기동보호¦직입yδ소프트스타터vfd기동의돌입전류전압강하토크와열과부하49구속빈번기동제한66보호를체험합니다¦중급심화¦중급¦중급¦전력계통¦inductionmotorstartingdolstardeltavfdprotection4966¦기동방식¦ansi4966¦vfd¦유도전동기¦직입기동¦dol¦yδ¦stardelta¦소프트스타터¦softstarter¦vfd¦인버터기동¦ansi49¦구속보호¦lockedrotor¦기동방식¦ansi4966`},{id:`substation-bus-configurations-breaker-and-a-half-ring-87b`,no:62,code:`A14`,slug:`substation-bus-configurations-breaker-and-a-half-ring-87b`,title:`[고급 14] 변전소 모선 구성(단모선 · 복모선 · 1.5CB · 환상모선) & 모선보호(87B) 체험실`,subtitle:`단모선·복모선·1.5차단기·환상모선의 정전 범위와 무정전 정비, 저·고임피던스 모선보호(87BL/87BH)와 CT 포화 대책, DS 인터록을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🏛️`,tags:[`모선 구성`,`87BL·87BH`,`DS 인터록`],href:`/labs/substation-bus-configurations-breaker-and-a-half-ring-87b.html`,search:`a14¦변전소모선구성단모선복모선15cb환상모선모선보호87b체험실¦모선구성87b¦단모선복모선15차단기환상모선의정전범위와무정전정비저고임피던스모선보호87bl87bh와ct포화대책ds인터록을체험합니다¦고급심화¦고급¦심화¦전력계통¦substationbusconfigurationsbreakerandahalfring87b¦모선구성¦87bl87bh¦ds인터록¦모선구성¦단모선¦복모선¦15cb¦breakerandahalf¦환상모선¦ringbus¦87bl¦모선보호¦87bl87bh¦ds인터록¦ct¦ds`},{id:`transmission-line-distance-relay-21-mho-quad-power-swing-68-87l`,no:63,code:`A15`,slug:`transmission-line-distance-relay-21-mho-quad-power-swing-68-87l`,title:`[고급 15] 송전선로 거리계전기(ANSI 21 Mho/사변형) · Power Swing(68) & 87L 체험실`,subtitle:`R-X 평면에서 Mho·사변형 거리계전기 Zone 1~3, 원격 유입·고장저항 부족도달, 계통 동요 블록(68)·탈조 트립(78), 광통신 선로차동(87L)과 통신연계(POTT/PUTT/DCB)를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`📡`,tags:[`거리계전기 21`,`Power Swing 68`,`87L`],href:`/labs/transmission-line-distance-relay-21-mho-quad-power-swing-68-87l.html`,search:`a15¦송전선로거리계전기ansi21mho사변형powerswing6887l체험실¦거리계전6887l¦rx평면에서mho사변형거리계전기zone13원격유입고장저항부족도달계통동요블록68탈조트립78광통신선로차동87l과통신연계pottputtdcb를체험합니다¦고급심화¦고급¦심화¦전력계통¦transmissionlinedistancerelay21mhoquadpowerswing6887l¦거리계전기21¦powerswing68¦87l¦거리계전¦ansi21¦mho¦사변형특성¦quadrilateral¦powerswing¦계통동요¦탈조¦psb¦pott¦putt¦87l¦선로차동¦거리계전기21¦powerswing68¦ansi¦rx¦pottputtdcb`},{id:`liquid-cooling-bess-thermal-fluid-dew-point-chiller-control`,no:64,code:`A16`,slug:`liquid-cooling-bess-thermal-fluid-dew-point-chiller-control`,title:`[고급 16] 대용량 액체냉각(Liquid Cooling) BESS 열유체 · 결로(Dew Point) & 칠러 제어 체험실`,subtitle:`칠러·콜드플레이트·글리콜 루프의 셀 온도 편차와 유량 불균형, 이슬점(Magnus) 결로 여유와 추종 제어, 누수·IMD 인터록을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`❄️`,tags:[`액체냉각`,`이슬점 결로`,`누수 인터록`],href:`/labs/liquid-cooling-bess-thermal-fluid-dew-point-chiller-control.html`,search:`a16¦대용량액체냉각liquidcoolingbess열유체결로dewpoint칠러제어체험실¦액체냉각결로¦칠러콜드플레이트글리콜루프의셀온도편차와유량불균형이슬점magnus결로여유와추종제어누수imd인터록을체험합니다¦고급심화¦고급¦심화¦besspcs¦liquidcoolingbessthermalfluiddewpointchillercontrol¦액체냉각¦이슬점결로¦누수인터록¦액체냉각¦수냉식¦liquidcooling¦콜드플레이트¦coldplate¦칠러¦글리콜¦이슬점¦dewpoint¦결로¦imd¦침지냉각¦이슬점결로¦누수인터록¦bess`},{id:`hv-partial-discharge-prpd-online-diagnosis-cbm`,no:65,code:`E9`,slug:`hv-partial-discharge-prpd-online-diagnosis-cbm`,title:`[설비·안전 9] 고압 설비 부분방전(PD) 온라인 진단 · PRPD 패턴 해석 & 예지보전(CBM) 체험실`,subtitle:`GIS·변압기·케이블·배전반의 PRPD 패턴으로 결함을 판별하고, UHF·HFCT·TEV·AE 센서와 도달 시간차(ToF) 위치 표정, P-F 곡선 기반 예지보전을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🔬`,tags:[`PRPD 패턴`,`UHF·HFCT·TEV`,`CBM`],href:`/labs/hv-partial-discharge-prpd-online-diagnosis-cbm.html`,search:`e9¦고압설비부분방전pd온라인진단prpd패턴해석예지보전cbm체험실¦부분방전cbm¦gis변압기케이블배전반의prpd패턴으로결함을판별하고uhfhfcttevae센서와도달시간차tof위치표정pf곡선기반예지보전을체험합니다¦설비물리안전¦설비안전¦심화¦전력계통¦hvpartialdischargeprpdonlinediagnosiscbm¦prpd패턴¦uhfhfcttev¦cbm¦부분방전¦partialdischarge¦prpd¦uhf센서¦hfct¦tev¦iec60270¦iects62478¦예지보전¦cbm¦pf곡선¦prpd패턴¦uhfhfcttev¦pd¦gis¦uhf¦ae¦pf`},{id:`aidc-bess-power-quality-vpp-integrated-control`,no:66,code:`A22`,slug:`aidc-bess-power-quality-vpp-integrated-control`,title:`[고급 22] AI 데이터센터(AIDC) + BESS 전력품질 안정화 & VPP(가상발전소) 통합 제어 체험실`,subtitle:`GPU 클러스터의 급변 부하(램프)를 BESS 고속 추종으로 흡수해 주파수·플리커를 안정화하고, PV·풍력·BESS·AIDC 수요반응을 VPP 로 묶어 급전 지령과 출력제어에 대응합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`🤖`,tags:[`AIDC 부하 램프`,`플리커 Pst`,`VPP`],href:`/labs/aidc-bess-power-quality-vpp-integrated-control.html`,search:`a22¦ai데이터센터aidcbess전력품질안정화vpp가상발전소통합제어체험실¦aidcvpp¦gpu클러스터의급변부하램프를bess고속추종으로흡수해주파수플리커를안정화하고pv풍력bessaidc수요반응을vpp로묶어급전지령과출력제어에대응합니다¦고급심화¦고급¦심화¦besspcs¦aidcbesspowerqualityvppintegratedcontrol¦aidc부하램프¦플리커pst¦vpp¦aidc¦ai데이터센터¦gpu부하¦allreduce¦플리커¦flicker¦pst¦itic¦cbema¦vpp¦가상발전소¦통합발전소¦openadr¦ieee20305¦ferc2222¦aidc부하램프¦플리커pst¦ai¦bess¦gpu¦pv`},{id:`gas-generator-synchronous-condenser-bess-tri-hybrid-stability`,no:67,code:`A23`,slug:`gas-generator-synchronous-condenser-bess-tri-hybrid-stability`,title:`[고급 23] 가스발전기(GT/GE) + 동기조상기(SC) + BESS 3원 하이브리드(Tri-Hybrid) 계통 안정화 체험실`,subtitle:`가스발전기·동기조상기·BESS 의 역할 분담(관성·단락전류·고속 응답·장시간 공급)으로 급변 부하와 단락 사고 때 주파수·RoCoF·단락비·보호 감지를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🌀`,tags:[`3원 하이브리드`,`동기조상기 단락전류`,`RoCoF·관성`],href:`/labs/gas-generator-synchronous-condenser-bess-tri-hybrid-stability.html`,search:`a23¦가스발전기gtge동기조상기scbess3원하이브리드trihybrid계통안정화체험실¦3원하이브리드¦가스발전기동기조상기bess의역할분담관성단락전류고속응답장시간공급으로급변부하와단락사고때주파수rocof단락비보호감지를체험합니다¦고급심화¦고급¦심화¦전력계통¦gasgeneratorsynchronouscondenserbesstrihybridstability¦3원하이브리드¦동기조상기단락전류¦rocof관성¦3원하이브리드¦trihybrid¦가스발전기¦가스엔진¦gtge¦동기조상기¦synchronouscondenser¦플라이휠¦rocof¦ansi25¦동기조상기단락전류¦rocof관성¦sc¦bess`},{id:`bd-site-origination-grid-queue-permitting-screening`,no:68,code:`D2`,slug:`bd-site-origination-grid-queue-permitting-screening`,title:`[BD 심화 2] 부지 발굴(Site Origination) · 계통 접속 대기열(Queue) & 인허가 스크리닝 체험실`,subtitle:`후보지 5축 평가와 연계선로 비용, 변전소 잔여용량·접속 대기열·보강비가 IRR 에 주는 영향, 인허가 크리티컬 패스와 지연 리스크를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🗺️`,tags:[`부지 발굴`,`계통 접속 대기열`,`인허가 스크리닝`],href:`/labs/bd-site-origination-grid-queue-permitting-screening.html`,search:`d2¦부지발굴siteorigination계통접속대기열queue인허가스크리닝체험실¦부지대기열인허가¦후보지5축평가와연계선로비용변전소잔여용량접속대기열보강비가irr에주는영향인허가크리티컬패스와지연리스크를체험합니다¦사업개발bd심화¦bd심화¦심화¦epc시장¦bdsiteoriginationgridqueuepermittingscreening¦부지발굴¦계통접속대기열¦인허가스크리닝¦부지발굴¦siteorigination¦접속대기열¦대기열¦queue¦hostingcapacity¦잔여용량¦보강비¦fercorder2023¦인허가스크리닝¦개발행위허가¦계통접속대기열¦bd¦irr`},{id:`bd-route-to-market-tolling-floor-merchant-hedging`,no:69,code:`D3`,slug:`bd-route-to-market-tolling-floor-merchant-hedging`,title:`[BD 심화 3] 수익 구조화(Route-to-Market) · 전력계약(Tolling · Floor · Merchant) & 헷징 체험실`,subtitle:`Tolling·Floor·Merchant 비중에 따른 P90~P10 매출과 DSCR 부채 사이징·LTV·Equity IRR, 계약 리스크(신용·가용률 LD·사이클 보증)를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`💼`,tags:[`Route-to-Market`,`Tolling·Floor`,`DSCR 부채 사이징`],href:`/labs/bd-route-to-market-tolling-floor-merchant-hedging.html`,search:`d3¦수익구조화routetomarket전력계약tollingfloormerchant헷징체험실¦수익구조화헷징¦tollingfloormerchant비중에따른p90p10매출과dscr부채사이징ltvequityirr계약리스크신용가용률ld사이클보증를체험합니다¦사업개발bd심화¦bd심화¦심화¦epc시장¦bdroutetomarkettollingfloormerchanthedging¦routetomarket¦tollingfloor¦dscr부채사이징¦routetomarket¦수익구조화¦tolling¦floor계약¦merchant¦헷징¦hedg¦오프테이커¦offtaker¦optimizer¦부채사이징¦debtsizing¦ltv¦tollingfloor¦dscr부채사이징¦bd¦p90¦p10¦dscr¦irr¦ld`},{id:`bd-project-finance-bankability-risk-allocation`,no:70,code:`D4`,slug:`bd-project-finance-bankability-risk-allocation`,title:`[BD 심화 4] 프로젝트 파이낸싱(PF) · 은행 적격성(Bankability) & 리스크 배분 체험실`,subtitle:`Non-Recourse SPV 와 Bankability 점수·가산금리·LTV, 8대 리스크 배분 매트릭스, 현금흐름 폭포와 배당 Lock-up(DSCR·LLCR·PLCR), LTA 실사·보험·적도원칙 선행조건을 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🏦`,tags:[`프로젝트 파이낸싱`,`Bankability`,`Cash Waterfall`],href:`/labs/bd-project-finance-bankability-risk-allocation.html`,search:`d4¦프로젝트파이낸싱pf은행적격성bankability리스크배분체험실¦pf적격성¦nonrecoursespv와bankability점수가산금리ltv8대리스크배분매트릭스현금흐름폭포와배당lockupdscrllcrplcrlta실사보험적도원칙선행조건을체험합니다¦사업개발bd심화¦bd심화¦심화¦epc시장¦bdprojectfinancebankabilityriskallocation¦프로젝트파이낸싱¦bankability¦cashwaterfall¦프로젝트파이낸싱¦projectfinance¦pf금융¦bankab¦은행적격성¦nonrecourse¦비소구¦리스크배분¦cashwaterfall¦현금흐름폭포¦lockup¦llcr¦plcr¦dsra¦stepin¦적도원칙¦equatorprinciples¦금융종결¦bankability¦bd¦pf¦spv¦ltv¦dscr¦lta`},{id:`bd-central-contract-market-rfp-tender-cost-modeling-bid-strategy`,no:71,code:`D5`,slug:`bd-central-contract-market-rfp-tender-cost-modeling-bid-strategy`,title:`[BD 심화 5] 중앙계약시장 · 글로벌 입찰(RFP/Tender) 원가 모델링 & 투찰 전략 체험실`,subtitle:`CapEx·OpEx·LCOS 원가 모델로 손익분기·목표 IRR 투찰가를 구하고, 가격·비가격 평가와 낙찰 확률·기대 NPV 로 승자의 저주를 피하는 투찰 전략과 입찰 거버넌스를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🎯`,tags:[`중앙계약시장`,`LCOS·투찰가`,`승자의 저주`],href:`/labs/bd-central-contract-market-rfp-tender-cost-modeling-bid-strategy.html`,search:`d5¦중앙계약시장글로벌입찰rfptender원가모델링투찰전략체험실¦입찰원가투찰¦capexopexlcos원가모델로손익분기목표irr투찰가를구하고가격비가격평가와낙찰확률기대npv로승자의저주를피하는투찰전략과입찰거버넌스를체험합니다¦사업개발bd심화¦bd심화¦심화¦epc시장¦bdcentralcontractmarketrfptendercostmodelingbidstrategy¦중앙계약시장¦lcos투찰가¦승자의저주¦중앙계약시장¦저탄소중앙계약¦rfp¦tender¦입찰원가¦투찰¦lcos¦균등화저장원가¦승자의저주¦winnerscurse¦capacitymarket¦cis입찰¦bidbond¦lcos투찰가¦bd¦irr¦npv`},{id:`si-bess-equipment-interface-power-control-comm-flow`,no:72,code:`S1`,slug:`si-bess-equipment-interface-power-control-comm-flow`,title:`[시스템 통합(SI) 1] 주요 기자재 간 연계 구조 · 전력/제어/통신 흐름 & SI 인터페이스 통합 체험실`,subtitle:`EMS·PPC·PCS·BMS·변압기·VCB/IED·POI·소방·열관리·소내전원 사이의 전력·하드와이어드·통신 3계층 흐름과 End-to-End 응답지연, 부호 규약·시각 동기·Fail-Safe 결선 결함, 인터페이스 매트릭스를 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`🧩`,tags:[`SI 인터페이스`,`End-to-End 응답지연`,`Hardwired vs 통신`],href:`/labs/si-bess-equipment-interface-power-control-comm-flow.html`,search:`s1¦주요기자재간연계구조전력제어통신흐름si인터페이스통합체험실¦si인터페이스¦emsppcpcsbms변압기vcbiedpoi소방열관리소내전원사이의전력하드와이어드통신3계층흐름과endtoend응답지연부호규약시각동기failsafe결선결함인터페이스매트릭스를체험합니다¦시스템통합si¦시스템통합si¦심화¦besspcs¦sibessequipmentinterfacepowercontrolcommflow¦si인터페이스¦endtoend응답지연¦hardwiredvs통신¦시스템통합¦systemintegrat¦ppc¦발전소제어기¦powerplantcontroller¦endtoend지연¦응답지연¦latency¦부호규약¦signconvention¦하드와이어드¦hardwired¦soe¦heartbeat¦워치독¦ifat¦dnp3¦iec608705104¦ieee1588¦ieee203021¦si인터페이스¦endtoend응답지연¦hardwiredvs통신¦si¦ems¦pcs¦bms¦vcbied¦poi`},{id:`basic-active-reactive-apparent-power-pf-beer-mug`,no:73,code:`B12`,slug:`basic-active-reactive-apparent-power-pf-beer-mug`,title:`[초급 12] 유효·무효·피상전력(P · Q · S) & 역률(Power Factor) 직관 체험실`,subtitle:`맥주잔 비유와 전력 삼각형, 전압·전류 위상차 파형·순시전력·페이저(ELI/ICE), 콘덴서 역률 개선 용량 계산과 한전 역률요금 할인·할증, 콘덴서 점검 LOTO 를 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🍺`,tags:[`P·Q·S 전력 삼각형`,`역률 개선 콘덴서`,`한전 역률요금`],href:`/labs/basic-active-reactive-apparent-power-pf-beer-mug.html`,search:`b12¦유효무효피상전력pqs역률powerfactor직관체험실¦pqs역률심화¦맥주잔비유와전력삼각형전압전류위상차파형순시전력페이저eliice콘덴서역률개선용량계산과한전역률요금할인할증콘덴서점검loto를체험합니다¦초급개념¦초급¦입문¦전력계통¦basicactivereactiveapparentpowerpfbeermug¦pqs전력삼각형¦역률개선콘덴서¦한전역률요금¦맥주잔¦역률요금¦역률할증¦진상콘덴서¦콘덴서뱅크¦과보상¦apfc¦자동역률¦eli¦ice¦페이저¦phasor¦순시전력¦ieee1459¦tanφ¦pqs전력삼각형¦역률개선콘덴서¦한전역률요금¦eliice¦loto`},{id:`basic-battery-lfp-ncm-series-parallel-cell-balancing`,no:74,code:`B13`,slug:`basic-battery-lfp-ncm-series-parallel-cell-balancing`,title:`[초급 13] 배터리 기초(LFP vs NCM) · 직병렬 결선(S/P) & 셀 밸런싱 체험실`,subtitle:`LFP·NCM 셀 화학과 SOC-OCV 곡선, C-rate 와 내부저항 발열, 셀→모듈→랙 직병렬(416S·1500 V) 스케일업, 나무통 효과와 패시브·액티브 셀 밸런싱, MSD·절연공구·LOTO 를 체험합니다.`,category:`BESS·PCS`,difficulty:`입문`,icon:`🔋`,tags:[`LFP vs NCM`,`직병렬 S/P`,`셀 밸런싱`],href:`/labs/basic-battery-lfp-ncm-series-parallel-cell-balancing.html`,search:`b13¦배터리기초lfpvsncm직병렬결선sp셀밸런싱체험실¦배터리기초밸런싱¦lfpncm셀화학과sococv곡선crate와내부저항발열셀→모듈→랙직병렬416s1500v스케일업나무통효과와패시브액티브셀밸런싱msd절연공구loto를체험합니다¦초급개념¦초급¦입문¦besspcs¦basicbatterylfpncmseriesparallelcellbalancing¦lfpvsncm¦직병렬sp¦셀밸런싱¦lfp¦ncm¦lifepo¦리튬인산철¦삼원계¦직병렬¦sp¦셀밸런싱¦cellbalanc¦패시브밸런싱¦액티브밸런싱¦나무통효과¦ocv¦msd¦수동서비스분리¦lfpvsncm¦직병렬sp¦sococv¦loto`},{id:`basic-single-three-phase-kw-kwh-peak-demand-charge`,no:75,code:`B14`,slug:`basic-single-three-phase-kw-kwh-peak-demand-charge`,title:`[초급 14] 단상 220V vs 3상 380V(Y/Δ) & 전력(kW) vs 전력량(kWh)·피크요금 체험실`,subtitle:`상전압 220 V × √3 = 선간전압 380 V, 같은 부하의 단상·3상 전류·전선 굵기·전압강하, kW 와 kWh 의 차이, 15분 최대수요전력과 요금적용전력·BESS 피크컷, 중성선 단선·역상 드릴을 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🏠`,tags:[`단상 vs 3상`,`kW vs kWh`,`15분 최대수요전력`],href:`/labs/basic-single-three-phase-kw-kwh-peak-demand-charge.html`,search:`b14¦단상220vvs3상380vyδ전력kwvs전력량kwh피크요금체험실¦단상3상피크요금¦상전압220v×√3선간전압380v같은부하의단상3상전류전선굵기전압강하kw와kwh의차이15분최대수요전력과요금적용전력bess피크컷중성선단선역상드릴을체험합니다¦초급개념¦초급¦입문¦전력계통¦basicsinglethreephasekwkwhpeakdemandcharge¦단상vs3상¦kwvskwh¦15분최대수요전력¦단상220¦3상380¦선간전압¦상전압¦최대수요전력¦15분피크¦요금적용전력¦기본요금¦피크컷¦peakcut¦kwh¦전력량¦중성선단선¦상순¦역상오결선¦단상vs3상¦kwvskwh¦15분최대수요전력¦bess`},{id:`ct-pt-polarity-p1s1-open-delta-miswiring-troubleshooting`,no:76,code:`I10`,slug:`ct-pt-polarity-p1s1-open-delta-miswiring-troubleshooting`,title:`[중급 10] CT·PT 극성(P1/S1), 결선(Y/Open-Δ) & 오결선 트러블슈팅 체험실`,subtitle:`CT 극성(P1/S1 감극성) 반전·상 교차·부담 초과가 전력량계와 방향계전기(67)를 어떻게 속이는지, PT Y-Y·V결선·GPT Open-Δ 의 1선 지락 3V₀ 와 64G, CT 2차 개방 vs PT 2차 단락·2점 접지 안전 드릴을 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`🎯`,tags:[`CT·PT 극성`,`GPT Open-Δ 3V₀`,`CT 개방 vs PT 단락`],href:`/labs/ct-pt-polarity-p1s1-open-delta-miswiring-troubleshooting.html`,search:`i10¦ctpt극성p1s1결선yopenδ오결선트러블슈팅체험실¦ctpt극성결선¦ct극성p1s1감극성반전상교차부담초과가전력량계와방향계전기67를어떻게속이는지ptyyv결선gptopenδ의1선지락3v0와64gct2차개방vspt2차단락2점접지안전드릴을체험합니다¦중급심화¦중급¦중급¦전력계통¦ctptpolarityp1s1opendeltamiswiringtroubleshooting¦ctpt극성¦gptopenδ3v0¦ct개방vspt단락¦ctpt극성¦ct극성¦pt결선¦극성시험¦감극성¦p1s1¦s1↔s2¦ct오결선¦상교차¦openδ¦오픈델타¦gpt¦3v0¦영상전압¦잔류전압¦ovgr¦64g¦ctt¦ptt¦ct2차개방¦pt2차단락¦2점접지¦변류기¦계기용변압기¦iec61869¦ieeec5713¦철공진¦clr¦lop¦gptopenδ3v0¦ct개방vspt단락¦ct¦pt¦yy`},{id:`capacitor-bank-series-reactor-6-13-inrush-discharge`,no:77,code:`I11`,slug:`capacitor-bank-series-reactor-6-13-inrush-discharge`,title:`[중급 11] 전력용 커패시터(진상 콘덴서) · 직렬리액터(6%/13%) & 돌입전류 체험실`,subtitle:`진상 콘덴서 용량 산정, 직렬리액터 6%·7%·13% 의 동조 차수와 단자전압 상승, 계통과의 병렬 공진·고조파 과전류(1.30 pu), 다단 Back-to-Back 돌입전류와 방전코일 방전 곡선, 캔 팽창·접점 용착·잔류전하 감전 드릴을 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`⚡`,tags:[`직렬리액터 6%·13%`,`Back-to-Back 돌입전류`,`방전코일·잔류전하`],href:`/labs/capacitor-bank-series-reactor-6-13-inrush-discharge.html`,search:`i11¦전력용커패시터진상콘덴서직렬리액터613돌입전류체험실¦콘덴서직렬리액터¦진상콘덴서용량산정직렬리액터6713의동조차수와단자전압상승계통과의병렬공진고조파과전류130pu다단backtoback돌입전류와방전코일방전곡선캔팽창접점용착잔류전하감전드릴을체험합니다¦중급심화¦중급¦중급¦전력계통¦capacitorbankseriesreactor613inrushdischarge¦직렬리액터613¦backtoback돌입전류¦방전코일잔류전하¦직렬리액터¦seriesreactor¦sr6¦동조차수¦backtoback¦다단뱅크¦콘덴서돌입¦단자전압상승¦방전코일¦잔류전하¦전력용커패시터¦iec60831¦iec60871¦ieee1036¦ieee18¦직렬리액터613¦backtoback돌입전류¦방전코일잔류전하`},{id:`industrial-pid-tuning-plc-ladder-scan-cycle`,no:78,code:`I12`,slug:`industrial-pid-tuning-plc-ladder-scan-cycle`,title:`[중급 12] 산업용 PID 제어(Kp · Ki · Kd 튜닝) & PLC 래더(Ladder) 로직 기초 체험실`,subtitle:`PCS·칠러·냉각펌프 플랜트를 Kp·Ki·Kd 로 실시간 튜닝하며 오버슈트·정정시간·적분 포화(Anti-Windup)를 보고, PLC 4단계 스캔 사이클과 IEC 61131-3 래더(자기유지·TON/TOF·CTU·CMP), 고속 펄스 누락, 4-20 mA 단선·Watchdog·Hardwired E-Stop 드릴을 체험합니다.`,category:`BESS·PCS`,difficulty:`중급`,icon:`🎛️`,tags:[`PID 튜닝·Anti-Windup`,`PLC 스캔 사이클`,`4-20 mA Live-Zero`],href:`/labs/industrial-pid-tuning-plc-ladder-scan-cycle.html`,search:`i12¦산업용pid제어kpkikd튜닝plc래더ladder로직기초체험실¦pidplc래더¦pcs칠러냉각펌프플랜트를kpkikd로실시간튜닝하며오버슈트정정시간적분포화antiwindup를보고plc4단계스캔사이클과iec611313래더자기유지tontofctucmp고속펄스누락420ma단선watchdoghardwiredestop드릴을체험합니다¦중급심화¦중급¦중급¦besspcs¦industrialpidtuningplcladderscancycle¦pid튜닝antiwindup¦plc스캔사이클¦420malivezero¦pid¦kp¦kd¦비례적분¦적분포화¦antiwindup¦windup¦ziegler¦지글러¦bumpless¦무충격절체¦plc¦스캔타임¦scantime¦iec61131¦래더로직¦ladderlogic¦ton¦ctu¦420ma¦livezero¦namur¦ne43¦forceio¦pid튜닝antiwindup¦plc스캔사이클¦420malivezero¦pcs¦tontof¦cmp`},{id:`hvdc-lcc-vs-vsc-mmc-offshore-wind-dc-grid-protection`,no:79,code:`A17`,slug:`hvdc-lcc-vs-vsc-mmc-offshore-wind-dc-grid-protection`,title:`[고급 17] HVDC(LCC vs VSC-MMC) · 해상풍력 연계 & DC 그리드 보호 체험실`,subtitle:`해저케이블 충전전류로 생기는 HVAC 임계거리와 HVDC, LCC 와 VSC-MMC 의 계통강도(SCR)·무효전력·블랙스타트 차이, LCC 전류전환실패(소호각 γ) vs VSC-MMC FRT·DC Chopper·MMC 레벨별 THD, Hybrid DCCB 2 ms 차단·MOV 에너지와 해저케이블 잔류전하 안전을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🌊`,tags:[`LCC vs VSC-MMC`,`해저케이블 충전전류`,`Hybrid DCCB`],href:`/labs/hvdc-lcc-vs-vsc-mmc-offshore-wind-dc-grid-protection.html`,search:`a17¦hvdclccvsvscmmc해상풍력연계dc그리드보호체험실¦hvdcdc보호¦해저케이블충전전류로생기는hvac임계거리와hvdclcc와vscmmc의계통강도scr무효전력블랙스타트차이lcc전류전환실패소호각γvsvscmmcfrtdcchoppermmc레벨별thdhybriddccb2ms차단mov에너지와해저케이블잔류전하안전을체험합니다¦고급심화¦고급¦심화¦전력계통¦hvdclccvsvscmmcoffshorewinddcgridprotection¦lccvsvscmmc¦해저케이블충전전류¦hybriddccb¦hvdc¦lcc¦vscmmc¦mmc¦모듈형멀티레벨¦서브모듈¦전류전환실패¦commutationfailure¦소호각¦dccb¦dc차단기¦hybriddccb¦dc그리드¦dcchopper¦해상풍력¦offshorewind¦해저케이블¦충전전류¦iec62747¦iec60633¦cigretb¦ieeestd1204¦lccvsvscmmc¦해저케이블충전전류¦dc¦hvac¦scr¦frt¦thd¦mov`},{id:`black-start-gfm-bess-dead-grid-soft-energization-restoration`,no:80,code:`A18`,slug:`black-start-gfm-bess-dead-grid-soft-energization-restoration`,title:`[고급 18] 블랙스타트(Black Start) · GFM BESS 무전압 자체기동 & 계통 복구 체험실`,subtitle:`GFM BESS 로 무전압(Dead Grid) 변압기를 가압할 때 잔류자속·자속 적분에 따른 돌입전류와 제2고조파, Hard vs Soft-Energization, 냉부하 투입(CLPU) 피더 순차 투입과 주파수(UFLS) 방어, ANSI 25 동기검정 재병입, 4대 블랙스타트 전원 비교와 NERC·ENTSO-E 계통 복구 기준을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`🌑`,tags:[`Soft-Energization`,`냉부하 투입(CLPU)`,`계통 복구 절차`],href:`/labs/black-start-gfm-bess-dead-grid-soft-energization-restoration.html`,search:`a18¦블랙스타트blackstartgfmbess무전압자체기동계통복구체험실¦블랙스타트계통복구¦gfmbess로무전압deadgrid변압기를가압할때잔류자속자속적분에따른돌입전류와제2고조파hardvssoftenergization냉부하투입clpu피더순차투입과주파수ufls방어ansi25동기검정재병입4대블랙스타트전원비교와nercentsoe계통복구기준을체험합니다¦고급심화¦고급¦심화¦besspcs¦blackstartgfmbessdeadgridsoftenergizationrestoration¦softenergization¦냉부하투입clpu¦계통복구절차¦softenergi¦소프트에너자이징¦hardenergi¦무전압자체기동¦자체기동¦deadgrid¦냉부하¦coldload¦clpu¦잔류자속¦계통복구¦systemrestoration¦eop005¦ncer¦sras¦시송전¦softenergization¦냉부하투입clpu¦계통복구절차¦gfm¦bess¦ufls¦ansi¦nerc¦entsoe`},{id:`ldes-pumped-hydro-vrfb-thermal-green-hydrogen-electrolysis`,no:81,code:`A19`,slug:`ldes-pumped-hydro-vrfb-thermal-green-hydrogen-electrolysis`,title:`[고급 19] 장주기 저장(LDES: 양수·VRFB·열저장) & 그린수소(수전해) 계통 연계 체험실`,subtitle:`Li-ion·VRFB·양수·열저장·수소 5대 저장기술의 출력·에너지 분리와 지속시간별 LCOS 교차, ALK·PEM·SOEC 수전해의 재생에너지 추종·최소부하·H₂-in-O₂ 크로스오버, 6/12-Pulse·IGBT AFE 정류기 고조파(IEEE 519), N₂ 퍼지·방폭·황산 방유제 안전을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`⏳`,tags:[`LDES LCOS 교차점`,`수전해 ALK·PEM·SOEC`,`H₂-in-O₂ 크로스오버`],href:`/labs/ldes-pumped-hydro-vrfb-thermal-green-hydrogen-electrolysis.html`,search:`a19¦장주기저장ldes양수vrfb열저장그린수소수전해계통연계체험실¦ldes그린수소¦liionvrfb양수열저장수소5대저장기술의출력에너지분리와지속시간별lcos교차alkpemsoec수전해의재생에너지추종최소부하h2ino2크로스오버612pulseigbtafe정류기고조파ieee519n2퍼지방폭황산방유제안전을체험합니다¦고급심화¦고급¦심화¦besspcs¦ldespumpedhydrovrfbthermalgreenhydrogenelectrolysis¦ldeslcos교차점¦수전해alkpemsoec¦h2ino2크로스오버¦ldes¦장주기저장¦양수발전¦phes¦vrfb¦바나듐¦흐름전지¦flowbatter¦열저장¦carnotbatter¦그린수소¦수전해¦electroly¦pem¦soec¦p2g¦powertogas¦h2ino2¦크로스오버¦dunkelflaute¦iso22734¦nfpa2¦iec62932¦ldeslcos교차점¦수전해alkpemsoec¦h2ino2크로스오버¦lcos¦alk¦igbt¦afe`},{id:`bess-augmentation-overbuild-dc-ac-ltsa-asset-management`,no:82,code:`A20`,slug:`bess-augmentation-overbuild-dc-ac-ltsa-asset-management`,title:`[고급 20] BESS 용량 보강(Augmentation: Overbuild vs DC/AC 증설) & LTSA 자산관리 체험실`,subtitle:`20년 달력+사이클 열화와 Knee-Point, Day-1 Overbuild·DC 증설·AC 증설의 할인 TCO(초기·보강·O&M·LD) 비교, 신·구 랙 DC 병렬 순환전류와 전류 쏠림·Pre-charge·DC-DC 분리, LTSA 가용률·RTE LD와 보증 운전범위, 활선 증설 SIMOPS 안전을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`📈`,tags:[`Overbuild vs DC/AC 증설 TCO`,`신·구 랙 순환전류`,`LTSA 보증·SIMOPS`],href:`/labs/bess-augmentation-overbuild-dc-ac-ltsa-asset-management.html`,search:`a20¦bess용량보강augmentationoverbuildvsdcac증설ltsa자산관리체험실¦용량보강ltsa¦20년달력사이클열화와kneepointday1overbuilddc증설ac증설의할인tco초기보강omld비교신구랙dc병렬순환전류와전류쏠림prechargedcdc분리ltsa가용률rteld와보증운전범위활선증설simops안전을체험합니다¦고급심화¦고급¦심화¦besspcs¦bessaugmentationoverbuilddcacltsaassetmanagement¦overbuildvsdcac증설tco¦신구랙순환전류¦ltsa보증simops¦ltsa¦장기정비계약¦overbuild¦과설계¦dc증설¦신구랙¦랙병렬¦simops¦동시작업¦warrantyvoid¦보증거절¦operatingenvelope¦kneepoint¦mra¦tco¦overbuildvsdcac증설tco¦신구랙순환전류¦ltsa보증simops¦bess¦dcac¦dc¦ac¦ld¦dcdc¦rte`},{id:`epc-schedule-wbs-cpm-scurve-evm-long-lead-risk`,no:83,code:`C5`,slug:`epc-schedule-wbs-cpm-scurve-evm-long-lead-risk`,title:`[EPC 실무 5] EPC 공정관리(WBS · Critical Path · S-Curve/EVM) & 장납기 리스크 체험실`,subtitle:`100 MW BESS + 154 kV 변전소 EPC 의 WBS 7개 작업으로 CPM 전진·후진 계산(ES·EF·LS·LF·여유공기)과 주공정·지체상금(LD)을, S-Curve·EVM(SPI·CPI·EAC·TCPI)과 Crashing·Fast-Tracking 만회 손익을, 공기 압박 속 Hold Point·작업중지권 병행 안전을 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`📅`,tags:[`CPM 주공정·여유공기`,`S-Curve·EVM`,`장납기·만회공정`],href:`/labs/epc-schedule-wbs-cpm-scurve-evm-long-lead-risk.html`,search:`c5¦epc공정관리wbscriticalpathscurveevm장납기리스크체험실¦epc공정관리¦100mwbess154kv변전소epc의wbs7개작업으로cpm전진후진계산eseflslf여유공기과주공정지체상금ld을scurveevmspicpieactcpi과crashingfasttracking만회손익을공기압박속holdpoint작업중지권병행안전을체험합니다¦epc실무¦epc실무¦심화¦epc시장¦epcschedulewbscpmscurveevmlongleadrisk¦cpm주공정여유공기¦scurveevm¦장납기만회공정¦wbs¦criticalpath¦주공정¦cpm¦scurve¦s커브¦evm¦earnedvalue¦기성관리¦spi¦cpi¦eac¦tcpi¦장납기¦longlead¦crashing¦fasttracking¦만회공정¦돌관¦여유공기¦totalfloat¦lntp¦cpm주공정여유공기¦scurveevm¦장납기만회공정¦epc¦mw¦bess¦es¦ef¦ls¦lf¦ld`},{id:`epc-roc-alarm-flood-isa18-2-soe-first-out-rca`,no:84,code:`C7`,slug:`epc-roc-alarm-flood-isa18-2-soe-first-out-rca`,title:`[EPC 실무 7] 통합관제(ROC) 경보 홍수(Alarm Flood) 대응 & 근본원인분석(RCA) 체험실`,subtitle:`154 kV 전압강하·냉각 펌프 정지·OT 네트워크 루프·DC 지락 4가지 사고의 경보 홍수를 ISA-18.2(IEC 62682) 기준(10분당 10건 초과)으로 판정하고 우선순위·채터링·파생 억제·Shelving 합리화로 줄이며, 1 ms SOE 를 PTP 와 NTP 로 바꿔 First-Out(최초 유발점)을 찾고 5 Whys·CAPA 로 근본 원인을 정리하고, 원격 일괄 재투입 금지·Local/Remote 키·LOTO 병행 안전을 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🔍`,tags:[`ISA-18.2 경보 홍수·합리화`,`1 ms SOE First-Out`,`5 Whys RCA·CAPA`],href:`/labs/epc-roc-alarm-flood-isa18-2-soe-first-out-rca.html`,search:`c7¦통합관제roc경보홍수alarmflood대응근본원인분석rca체험실¦경보홍수rca¦154kv전압강하냉각펌프정지ot네트워크루프dc지락4가지사고의경보홍수를isa182iec62682기준10분당10건초과으로판정하고우선순위채터링파생억제shelving합리화로줄이며1mssoe를ptp와ntp로바꿔firstout최초유발점을찾고5whyscapa로근본원인을정리하고원격일괄재투입금지localremote키loto병행안전을체험합니다¦epc실무¦epc실무¦심화¦epc시장¦epcrocalarmfloodisa182soefirstoutrca¦isa182경보홍수합리화¦1mssoefirstout¦5whysrcacapa¦isa182¦iec62682¦eemua¦경보홍수¦alarmflood¦경보합리화¦alarmrationali¦firstout¦최초유발¦5whys¦근본원인분석¦rca¦capa¦채터링¦chattering¦shelving¦fishbone¦피시본¦특성요인도¦결함수분석¦isa182경보홍수합리화¦1mssoefirstout¦5whysrcacapa¦epc¦roc¦ot¦dc¦soe¦ptp¦ntp¦loto`},{id:`basic-insulation-megger-pi-dar-earth-resistance-3-pole-fall-of-potential`,no:85,code:`B15`,slug:`basic-insulation-megger-pi-dar-earth-resistance-3-pole-fall-of-potential`,title:`[초급 15] 절연저항(Megger) · 접지저항(3극법) 측정 & PI/DAR 판정 체험실`,subtitle:`메거 가압 중 충전·흡수·누설 전류(I_C·I_A·I_G)가 R(t) 곡선을 만드는 원리와 Guard 단자의 표면 누설 우회, DAR(60 s/30 s)·PI(10분/1분)·20 °C 온도 환산 판정, KEC 저압 절연저항 기준표, 접지저항 3극 전위강하법의 약 62 % 지점과 52·62·72 % 평탄부 3점 검증, 활선 오접속·잔류전하 미방전·전자기판 미분리 사고를 막는 LOTO→검전→분리→측정→방전 절차를 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`🔌`,tags:[`PI·DAR 절연 판정`,`3극법 62 % 평탄부`,`시험 후 완전 방전`],href:`/labs/basic-insulation-megger-pi-dar-earth-resistance-3-pole-fall-of-potential.html`,search:`b15¦절연저항megger접지저항3극법측정pidar판정체험실¦절연접지저항측정¦메거가압중충전흡수누설전류iciaig가rt곡선을만드는원리와guard단자의표면누설우회dar60s30spi10분1분20°c온도환산판정kec저압절연저항기준표접지저항3극전위강하법의약62지점과526272평탄부3점검증활선오접속잔류전하미방전전자기판미분리사고를막는loto→검전→분리→측정→방전절차를체험합니다¦초급개념¦초급¦입문¦전기안전¦basicinsulationmeggerpidarearthresistance3polefallofpotential¦pidar절연판정¦3극법62평탄부¦시험후완전방전¦dar¦성극지수¦polarizationindex¦흡수비¦ieeestd43¦ieeestd81¦전위강하법¦fallofpotential¦3극법¦618법칙¦접지저항측정¦guard단자¦가드단자¦pidar절연판정¦3극법62평탄부¦시험후완전방전¦pidar¦pi¦kec¦loto`},{id:`basic-substation-hardware-busbar-insulator-gland-ip-ik-iso12944`,no:86,code:`B16`,slug:`basic-substation-hardware-busbar-insulator-gland-ip-ik-iso12944`,title:`[초급 16] 변전소·BESS 필수 기구(부스바·애자·글랜드) & 외함 방호등급(IP/IK/C5) 체험실`,subtitle:`외함 방호등급 IP(분진·물)·IK(충격 E = m·g·h)와 ISO 12944 부식등급(C1~CX)·도막두께, 구리·알루미늄 부스바의 단면·무게와 Cu-Al 직결 갈바닉 부식·바이메탈 와셔, 애자 연면거리(L = Um × 비연면거리)와 오염등급, 단심 대전류 케이블 철제 글랜드 판의 와전류 과열과 비자성 판, 외함 개방 전 LOTO·검전·IP2X 를 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`🏭`,tags:[`IP·IK·C5 외함 선정`,`Cu/Al 부스바·갈바닉`,`애자 연면거리·비자성 글랜드`],href:`/labs/basic-substation-hardware-busbar-insulator-gland-ip-ik-iso12944.html`,search:`b16¦변전소bess필수기구부스바애자글랜드외함방호등급ipikc5체험실¦기구외함방호등급¦외함방호등급ip분진물ik충격emgh와iso12944부식등급c1cx도막두께구리알루미늄부스바의단면무게와cual직결갈바닉부식바이메탈와셔애자연면거리lum×비연면거리와오염등급단심대전류케이블철제글랜드판의와전류과열과비자성판외함개방전loto검전ip2x를체험합니다¦초급개념¦초급¦입문¦전기안전¦basicsubstationhardwarebusbarinsulatorglandipikiso12944¦ipikc5외함선정¦cual부스바갈바닉¦애자연면거리비자성글랜드¦iec60529¦ip00¦iec62262¦ik¦방호등급¦iso12944¦부식등급¦c5염해¦도막두께¦dft¦부스바¦busbar¦iacs¦애자¦연면거리¦creepage¦iec60815¦uscd¦글랜드¦gland¦비자성¦iec62444¦ipikc5외함선정¦cual부스바갈바닉¦애자연면거리비자성글랜드¦bess¦ipikc5¦ip¦c1¦cx¦loto¦ip2x`},{id:`short-circuit-percent-impedance-base-mva-iec60909-breaker-rating`,no:87,code:`I13`,slug:`short-circuit-percent-impedance-base-mva-iec60909-breaker-rating`,title:`[중급 13] 단락전류(Short-Circuit) & %임피던스(%Z) 손계산 기초 체험실`,subtitle:`계통·변압기·케이블 %Z 를 기준용량(Base MVA)으로 환산해 벡터로 더하고 3상 단락용량·대칭 단락전류(I_s)·비대칭 첨두전류(I_p = √2·κ·I_s)를 손으로 구하며, 차단기 I_cu·I_cs·I_cm·I_cw 정격 검증, 변압기 병렬 운전의 %Z 불일치 부하 편중과 Bus-Tie 투입 시 단락전류 약 2배 증가, 한류리액터·모선 분리·아크플래시 PPE 병행 안전을 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`⚡`,tags:[`%Z 기준용량 환산`,`I_s·I_p(IEC 60909)`,`차단기 I_cu·I_cm·병렬 %Z`],href:`/labs/short-circuit-percent-impedance-base-mva-iec60909-breaker-rating.html`,search:`i13¦단락전류shortcircuit임피던스z손계산기초체험실¦단락전류z손계산¦계통변압기케이블z를기준용량basemva으로환산해벡터로더하고3상단락용량대칭단락전류is비대칭첨두전류ip√2κis를손으로구하며차단기icuicsicmicw정격검증변압기병렬운전의z불일치부하편중과bustie투입시단락전류약2배증가한류리액터모선분리아크플래시ppe병행안전을체험합니다¦중급심화¦중급¦중급¦전력계통¦shortcircuitpercentimpedancebasemvaiec60909breakerrating¦z기준용량환산¦isipiec60909¦차단기icuicm병렬z¦임피던스¦퍼센트임피던스¦z¦기준용량¦basemva¦iec60909¦비대칭첨두¦icm¦ics¦icw¦투입용량¦bustie¦모선연락¦한류리액터¦clr¦ieee551¦violetbook¦z기준용량환산¦isipiec60909¦차단기icuicm병렬z¦mva¦ppe`},{id:`emergency-generator-edg-ats-transition-ups-vfi-peukert`,no:88,code:`I15`,slug:`emergency-generator-edg-ats-transition-ups-vfi-peukert`,title:`[중급 15] 비상발전기(EDG) · ATS(자동절체) & UPS 무순단 전원 구성 체험실`,subtitle:`한전 정전 때 비상발전기 기동(NFPA 110 Type 10)과 ATS 의 Open·Delayed·Closed(CTTS) 절체 순단·모터 잔류전압, 연료 가동 시간, UPS 의 VFD·VI·VFI(IEC 62040-3) 순단과 ITIC, Static Bypass·수동 바이패스(MBS), Peukert·노화계수 배터리 백업 시간, 동기검정(25)·역전력(32) 인터록과 한전·EDG·UPS 3중 전원 LOTO 를 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`🔄`,tags:[`ATS Open·Delayed·Closed 절체`,`UPS VFI·VI·VFD·ITIC`,`Peukert 백업·3중 전원 LOTO`],href:`/labs/emergency-generator-edg-ats-transition-ups-vfi-peukert.html`,search:`i15¦비상발전기edgats자동절체ups무순단전원구성체험실¦edgatsups¦한전정전때비상발전기기동nfpa110type10과ats의opendelayedclosedctts절체순단모터잔류전압연료가동시간ups의vfdvivfiiec620403순단과iticstaticbypass수동바이패스mbspeukert노화계수배터리백업시간동기검정25역전력32인터록과한전edgups3중전원loto를체험합니다¦중급심화¦중급¦중급¦전력계통¦emergencygeneratoredgatstransitionupsvfipeukert¦atsopendelayedclosed절체¦upsvfivivfditic¦peukert백업3중전원loto¦비상발전기¦edg¦nfpa110¦nfpa111¦type10¦자동절체¦opentransition¦closedtransition¦delayedtransition¦ctts¦iec62040¦vfi¦vfdvi¦이중변환¦peukert¦포이케르트¦staticbypass¦mbs¦ul1008¦iso8528¦atsopendelayedclosed절체¦upsvfivivfditic¦peukert백업3중전원loto¦ats¦ups¦nfpa¦vfd¦vi¦itic¦loto`},{id:`air-cooled-bess-hvac-heat-load-cmh-hot-cold-aisle`,no:89,code:`I16`,slug:`air-cooled-bess-hvac-heat-load-cmh-hot-cold-aisle`,title:`[중급 16] 공랭식(Air-Cooled) BESS HVAC · 열부하 계산 & Hot/Cold Aisle 기류 체험실`,subtitle:`공랭식 BESS 컨테이너의 열수지(배터리 손실·벽체·일사·보조부하)로 냉방 열부하(kW·RT)와 필요 풍량(CMH = Q·3,600/(ρ·c_p·ΔT))을 손으로 구하고, 폭염 냉방능력 감소·N+1, Hot/Cold Aisle 차폐와 열기 재순환·필터 막힘 송풍기 운전점·말단 랙 과열, 급기 이슬점 마진, 화재 시 HVAC·댐퍼 차단과 오프가스 시 배기 환기의 구분, 팬 LOTO 를 체험합니다.`,category:`BESS·PCS`,difficulty:`중급`,icon:`🌡️`,tags:[`열부하 kW·RT·CMH`,`Hot/Cold Aisle·필터 막힘`,`화재 차단 vs 오프가스 배기`],href:`/labs/air-cooled-bess-hvac-heat-load-cmh-hot-cold-aisle.html`,search:`i16¦공랭식aircooledbesshvac열부하계산hotcoldaisle기류체험실¦공랭hvac열부하¦공랭식bess컨테이너의열수지배터리손실벽체일사보조부하로냉방열부하kwrt와필요풍량cmhq3600ρcpδt을손으로구하고폭염냉방능력감소n1hotcoldaisle차폐와열기재순환필터막힘송풍기운전점말단랙과열급기이슬점마진화재시hvac댐퍼차단과오프가스시배기환기의구분팬loto를체험합니다¦중급심화¦중급¦중급¦besspcs¦aircooledbesshvacheatloadcmhhotcoldaisle¦열부하kwrtcmh¦hotcoldaisle필터막힘¦화재차단vs오프가스배기¦공랭¦aircooled¦열부하¦heatload¦cmh¦cfm¦송풍량¦냉동톤¦hotcoldaisle¦hotaisle¦coldaisle¦열기재순환¦blankingpanel¦에어필터¦fancurve¦송풍기곡선¦ashrae¦tc99¦열부하kwrtcmh¦hotcoldaisle필터막힘¦화재차단vs오프가스배기¦bess¦hvac¦rt¦loto`},{id:`weak-grid-pll-instability-ssci-impedance-nyquist-stability`,no:90,code:`A21`,slug:`weak-grid-pll-instability-ssci-impedance-nyquist-stability`,title:`[고급 21] 약계통(Weak Grid) PLL 불안정 · 차동기 공진(SSCI) & 임피던스 안정도 체험실`,subtitle:`단락비(SCR)가 낮은 약계통에서 GFL 인버터의 PLL 위상 추종이 흔들리다 발산하는 과정과 GFM(VSM) 안정화, Q-V 전압지지, 직렬보상 선로의 전기적 공진(f_er = f₀·√k_c)과 인버터 차동기 음저항이 만드는 SSCI, Bode·Nyquist 임피던스 안정도와 가상저항 능동 댐핑, N-1 SCR 급락·다중 단지 상호간섭 드릴과 직렬커패시터 잔류전하·이중 LOTO 를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🌀`,tags:[`SCR·WSCR 약계통 PLL`,`SSCI 직렬보상 공진`,`Nyquist 임피던스 안정도`],href:`/labs/weak-grid-pll-instability-ssci-impedance-nyquist-stability.html`,search:`a21¦약계통weakgridpll불안정차동기공진ssci임피던스안정도체험실¦약계통pllssci¦단락비scr가낮은약계통에서gfl인버터의pll위상추종이흔들리다발산하는과정과gfmvsm안정화qv전압지지직렬보상선로의전기적공진ferf0√kc과인버터차동기음저항이만드는sscibodenyquist임피던스안정도와가상저항능동댐핑n1scr급락다중단지상호간섭드릴과직렬커패시터잔류전하이중loto를체험합니다¦고급심화¦고급¦심화¦전력계통¦weakgridpllinstabilityssciimpedancenyquiststability¦scrwscr약계통pll¦ssci직렬보상공진¦nyquist임피던스안정도¦약계통pll¦weakgrid¦pll¦차동기공진¦ssci¦ssti¦wscr¦임피던스기반안정도¦nyquist¦나이퀴스트¦직렬보상¦가상저항¦ieee2800¦scrwscr약계통pll¦ssci직렬보상공진¦nyquist임피던스안정도¦scr¦gfl¦gfm¦vsm¦qv¦n1¦loto`},{id:`next-gen-bess-topology-string-vs-central-pcs-2000v-dc-multi-gfm`,no:91,code:`A24`,slug:`next-gen-bess-topology-string-vs-central-pcs-2000v-dc-multi-gfm`,title:`[고급 24] 차세대 BESS 토폴로지: String vs Central PCS · 2000V DC & 멀티 GFM 병렬 체험실`,subtitle:`랙별 독립 제어(String PCS)와 공통 DC 모선(Central PCS)의 배럴 효과·N-1 가용률·순환전류·MTTR 을 비교하고, 직류 1,500 V → 2,000 V 승압의 전류 −25 %·I²R −43.75 %와 저압 상한(직류 1,500 V) 밖 절연·고도 보정·BOS, 멀티 GFM 병렬의 가상임피던스 무효전력 분담, 2,000 V 이중 LOTO·Class 1 절연장갑 핫스왑을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`🔋`,tags:[`String vs Central 배럴 효과`,`DC 2000V I²R −43.75 %`,`멀티 GFM 가상임피던스`],href:`/labs/next-gen-bess-topology-string-vs-central-pcs-2000v-dc-multi-gfm.html`,search:`a24¦차세대bess토폴로지stringvscentralpcs2000vdc멀티gfm병렬체험실¦string2000v¦랙별독립제어stringpcs와공통dc모선centralpcs의배럴효과n1가용률순환전류mttr을비교하고직류1500v→2000v승압의전류−25i2r−4375와저압상한직류1500v밖절연고도보정bos멀티gfm병렬의가상임피던스무효전력분담2000v이중lotoclass1절연장갑핫스왑을체험합니다¦고급심화¦고급¦심화¦besspcs¦nextgenbesstopologystringvscentralpcs2000vdcmultigfm¦stringvscentral배럴효과¦dc2000vi2r−4375¦멀티gfm가상임피던스¦stringpcs¦centralpcs¦스트링pcs¦중앙집중형pcs¦배럴효과¦barreleffect¦2000vdc¦dc2000v¦멀티gfm¦다중gfm¦가상임피던스¦sicmosfet¦핫스왑¦hotswap¦iec60664¦stringvscentral배럴효과¦dc2000vi2r−4375¦멀티gfm가상임피던스¦bess¦pcs¦dc¦gfm¦n1¦mttr¦bos¦loto`},{id:`ferroresonance-breaker-trv-rrrv-restrike-neutral-grounding-ngr`,no:92,code:`A25`,slug:`ferroresonance-breaker-trv-rrrv-restrike-neutral-grounding-ngr`,title:`[고급 25] 철공진(Ferroresonance) · 차단기 과도회복전압(TRV) & 중성점 접지(NGR) 심화 체험실`,subtitle:`단상 퓨즈 용단·2상 개방 때 무부하 변압기 철심 포화와 케이블 대지정전용량이 만드는 철공진(기본파·혼돈, Jump)과 오픈델타 감쇠 저항·3상 연동 차단, 차단기 과도회복전압(TRV u_c·RRRV, IEC 62271-100)과 근거리 고장·용량성 재점호·VCB 전류재단·RC 스너버, 직접·저저항·고저항(HRG)·소호리액터·비접지 중성점 접지의 지락전류·건전상 전위상승·간헐아크를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`⚡`,tags:[`철공진·오픈델타 감쇠`,`TRV·RRRV·재점호`,`NGR·HRG 중성점 접지`],href:`/labs/ferroresonance-breaker-trv-rrrv-restrike-neutral-grounding-ngr.html`,search:`a25¦철공진ferroresonance차단기과도회복전압trv중성점접지ngr심화체험실¦철공진trvngr¦단상퓨즈용단2상개방때무부하변압기철심포화와케이블대지정전용량이만드는철공진기본파혼돈jump과오픈델타감쇠저항3상연동차단차단기과도회복전압trvucrrrviec62271100과근거리고장용량성재점호vcb전류재단rc스너버직접저저항고저항hrg소호리액터비접지중성점접지의지락전류건전상전위상승간헐아크를체험합니다¦고급심화¦고급¦심화¦전력계통¦ferroresonancebreakertrvrrrvrestrikeneutralgroundingngr¦철공진오픈델타감쇠¦trvrrrv재점호¦ngrhrg중성점접지¦철공진¦ferroresonance¦과도회복전압¦rrrv¦재점호¦재발호¦restrike¦전류재단¦currentchopping¦ngr¦hrg¦고저항접지¦저저항접지¦소호리액터¦petersen¦간헐아크¦iec62271100¦ieeec37011¦ieeec6292¦ieee142¦철공진오픈델타감쇠¦trvrrrv재점호¦ngrhrg중성점접지¦trv¦vcb¦rc`},{id:`si-time-sync-gps-ptp-irig-b-holdover-prp-hsr`,no:93,code:`S2`,slug:`si-time-sync-gps-ptp-irig-b-holdover-prp-hsr`,title:`[시스템 통합(SI) 2] 고정밀 시각동기(GPS · IEEE 1588 PTP · IRIG-B) & 무순단 이중화(PRP/HSR) 체험실`,subtitle:`GNSS 그랜드마스터·PTP(투명·경계 클록, 경로 비대칭)·IRIG-B·NTP 의 시각 오차를 IEC 61850-5 T1~T5 등급과 60 Hz 위상오차(1 µs = 0.0216°)로 판정하고, GNSS 단선 홀드오버 드리프트(TCXO·OCXO·루비듐)·BMCA 그랜드마스터 절체·스푸핑에 따른 87L 오동작, PRP·HSR 0 ms 무손실 전환과 RSTP 비교, LAN A/B 교차 결선·비 PTP 스위치 혼입 드릴과 광케이블 정비 LOTO 를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🕒`,tags:[`PTP·IRIG-B·T1~T5 등급`,`Holdover·BMCA·스푸핑`,`PRP/HSR 0 ms 이중화`],href:`/labs/si-time-sync-gps-ptp-irig-b-holdover-prp-hsr.html`,search:`s2¦고정밀시각동기gpsieee1588ptpirigb무순단이중화prphsr체험실¦시각동기prphsr¦gnss그랜드마스터ptp투명경계클록경로비대칭irigbntp의시각오차를iec618505t1t5등급과60hz위상오차1μs00216°로판정하고gnss단선홀드오버드리프트tcxoocxo루비듐bmca그랜드마스터절체스푸핑에따른87l오동작prphsr0ms무손실전환과rstp비교lanab교차결선비ptp스위치혼입드릴과광케이블정비loto를체험합니다¦시스템통합si¦시스템통합si¦심화¦전력계통¦sitimesyncgpsptpirigbholdoverprphsr¦ptpirigbt1t5등급¦holdoverbmca스푸핑¦prphsr0ms이중화¦timesync¦ieee1588¦irigb¦grandmaster¦그랜드마스터¦bmca¦holdover¦홀드오버¦transparentclock¦boundaryclock¦iec6185093¦ieeec37238¦smpsynch¦gnss스푸핑¦iec62439¦ptpirigbt1t5등급¦holdoverbmca스푸핑¦prphsr0ms이중화¦si¦gps¦ptp¦prphsr¦gnss¦ntp¦t1¦t5¦tcxo¦ocxo¦prp¦hsr¦rstp¦lan¦ab¦loto`},{id:`epc-commissioning-fat-ifat-sat-punch-list-pesr-energization`,no:94,code:`C6`,slug:`epc-commissioning-fat-ifat-sat-punch-list-pesr-energization`,title:`[EPC 실무 6] FAT · iFAT · SAT 시운전 전주기 시험 절차 & Punch List · PESR 관리 체험실`,subtitle:`FAT·iFAT·SAT·Cold/Hot Commissioning 게이트별 결함 검출과 늦게 찾을수록 커지는 수정비(1-10-100 경험칙)·공기 지연·지체상금, Punch List Cat A(가압 불가)·B(COD 전)·C(경미) 관리와 가압 전 안전검토(PESR) 서명·최초 가압 인터록, 임시접지 미철거·Cat A 강행 가압·iFAT 생략 드릴과 PTW·LOTO 해제 절차를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`📋`,tags:[`FAT·iFAT·SAT 게이트·비용 배수`,`Punch List Cat A/B/C`,`PESR·최초 가압 인터록`],href:`/labs/epc-commissioning-fat-ifat-sat-punch-list-pesr-energization.html`,search:`c6¦fatifatsat시운전전주기시험절차punchlistpesr관리체험실¦시운전punch¦fatifatsatcoldhotcommissioning게이트별결함검출과늦게찾을수록커지는수정비110100경험칙공기지연지체상금punchlistcata가압불가bcod전c경미관리와가압전안전검토pesr서명최초가압인터록임시접지미철거cata강행가압ifat생략드릴과ptwloto해제절차를체험합니다¦epc실무¦epc실무¦심화¦epc시장¦epccommissioningfatifatsatpunchlistpesrenergization¦fatifatsat게이트비용배수¦punchlistcatabc¦pesr최초가압인터록¦ifat¦punchlist¦펀치리스트¦pesr¦pssr¦가압전안전검토¦최초가압¦firstenergisation¦coldcommissioning¦hotcommissioning¦임시접지¦temporaryearth¦ptw¦작업허가서¦mechanicalcompletion¦netaats¦iec62381¦fatifatsat게이트비용배수¦punchlistcatabc¦pesr최초가압인터록¦epc¦fat¦sat¦cod¦loto`},{id:`epc-eol-battery-second-life-recycling-eu-battery-passport`,no:95,code:`C8`,slug:`epc-eol-battery-second-life-recycling-eu-battery-passport`,title:`[EPC 실무 8] 사용후 배터리(EoL) 2nd Life · 리사이클링 & EU 배터리 여권(Passport) 체험실`,subtitle:`퇴역 BESS 의 SOH·DCIR·셀 편차로 2nd Life 재사용과 습식제련 재활용의 순가치를 비교하고(UL 1974·IEC 63330), EU 배터리 규정 2023/1542 의 디지털 여권(2027년 2월)·QR 열람 권한·탄소발자국·재생원료 의무(2031·2036년 코발트·리튬·니켈 비율), 회생·저항·염수 방전과 수소·염소가스, 손상 배터리 UN P911 운송과 이중 LOTO 를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`♻️`,tags:[`2nd Life vs 재활용 순가치`,`EU 2023/1542 여권·재생원료`,`완전방전·UN P911`],href:`/labs/epc-eol-battery-second-life-recycling-eu-battery-passport.html`,search:`c8¦사용후배터리eol2ndlife리사이클링eu배터리여권passport체험실¦2ndlife여권¦퇴역bess의sohdcir셀편차로2ndlife재사용과습식제련재활용의순가치를비교하고ul1974iec63330eu배터리규정20231542의디지털여권2027년2월qr열람권한탄소발자국재생원료의무20312036년코발트리튬니켈비율회생저항염수방전과수소염소가스손상배터리unp911운송과이중loto를체험합니다¦epc실무¦epc실무¦심화¦epc시장¦epceolbatterysecondliferecyclingeubatterypassport¦2ndlifevs재활용순가치¦eu20231542여권재생원료¦완전방전unp911¦2ndlife¦세컨드라이프¦재사용배터리¦ul1974¦iec63330¦20231542¦디지털배터리여권¦batterypassport¦재생원료¦recycledcontent¦탄소발자국¦carbonfootprint¦dcir¦p911¦2ndlifevs재활용순가치¦eu20231542여권재생원료¦완전방전unp911¦epc¦eu¦bess¦soh¦qr¦un¦loto`},{id:`bd-overseas-epc-fidic-silver-yellow-incoterms-2020-car-ear-dsu`,no:96,code:`D6`,slug:`bd-overseas-epc-fidic-silver-yellow-incoterms-2020-car-ear-dsu`,title:`[BD 심화 6] 해외 EPC 계약(FIDIC Silver/Yellow) · Incoterms 2020 & 건설보험(CAR/EAR/DSU) 체험실`,subtitle:`FIDIC 2017 Silver(EPC/Turnkey)·Yellow·Red 의 설계·불가예측 지반 위험 배분과 공기연장(EOT)·지체상금(LD)·상한, 28일 클레임 통지(Sub-Clause 20.2) 실권, Incoterms 2020 의 위험·비용 이전 지점(CIF 분리·DAP·DDP 관세)과 물류 사고 책임, 해상적하·EAR·DSU(ALOP) 보험 보상과 LEG1~3 결함 면책을 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🌍`,tags:[`FIDIC Silver/Yellow·EOT·LD`,`Incoterms 2020 위험·비용 이전`,`EAR·DSU·LEG 보험`],href:`/labs/bd-overseas-epc-fidic-silver-yellow-incoterms-2020-car-ear-dsu.html`,search:`d6¦해외epc계약fidicsilveryellowincoterms2020건설보험careardsu체험실¦fidic보험¦fidic2017silverepcturnkeyyellowred의설계불가예측지반위험배분과공기연장eot지체상금ld상한28일클레임통지subclause202실권incoterms2020의위험비용이전지점cif분리dapddp관세과물류사고책임해상적하eardsualop보험보상과leg13결함면책을체험합니다¦사업개발bd심화¦bd심화¦심화¦epc시장¦bdoverseasepcfidicsilveryellowincoterms2020careardsu¦fidicsilveryelloweotld¦incoterms2020위험비용이전¦eardsuleg보험¦fidic¦silverbook¦yellowbook¦redbook¦epcturnkey¦턴키계약¦eot¦공기연장¦지체상금¦delaydamages¦ldcap¦timebar¦subclause202¦클레임통지¦employersrepresentative¦engineer¦exceptionalevents¦불가항력¦incoterms2020¦exw¦fca¦fob¦cif¦dap¦dpu¦ddp¦선하증권¦적하보험¦marinecargo¦car¦ear¦dsu¦alop¦leg1¦leg2¦leg3¦면책금¦deductible¦timeexcess¦건설보험¦해외epc`},{id:`epc-poi-bess-sizing-loss-chain-reactive-pq-harmonic-filter`,no:97,code:`C9`,slug:`epc-poi-bess-sizing-loss-chain-reactive-pq-harmonic-filter`,title:`[EPC 실무 9] POI 기준 BESS 용량 역산(P·Q·MWh) · BoL/EoL 설계 · 손실 체인 & 무효전력·고조파 필터 체험실`,subtitle:`POI 10~300 MW·1~8 h 장주기 보장 P·MWh 에서 HV 선로·MPT·MV 집전·MVT·PCS·DC 케이블 손실과 AUX 자가소비, DoD 70~100 % 를 거슬러 올라가 배터리 DC 명판을 역산하고, BoL 기준(COD 보장·증설로 보충)과 EoL 기준(÷ SOH 과설계·수명말 보장)을 15년 수명 곡선과 컨테이너 수로 비교하며, 케이블 충전용량 Q_C·변압기 무효 소비 Q_X 를 반영한 PCS MVA·분로리액터·STATCOM 선정과 154 kV IEEE 519 한계를 맞추는 C-Type·LCL·APF 필터 설계, 8 h AUX 누락·공진 과전압 드릴과 모범 EPC 설계를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`📐`,tags:[`POI → 명판 용량 역산(손실·AUX·DoD)`,`BoL vs EoL 설계·15년 수명 곡선`,`P-Q Capability·Q_C/Q_X·PCS MVA`,`고조파 필터·IEEE 519(154 kV)`],href:`/labs/epc-poi-bess-sizing-loss-chain-reactive-pq-harmonic-filter.html`,search:`c9¦poi기준bess용량역산pqmwhboleol설계손실체인무효전력고조파필터체험실¦poi용량역산¦poi10300mw18h장주기보장pmwh에서hv선로mptmv집전mvtpcsdc케이블손실과aux자가소비dod70100를거슬러올라가배터리dc명판을역산하고bol기준cod보장증설로보충과eol기준÷soh과설계수명말보장을15년수명곡선과컨테이너수로비교하며케이블충전용량qc변압기무효소비qx를반영한pcsmva분로리액터statcom선정과154kvieee519한계를맞추는ctypelclapf필터설계8haux누락공진과전압드릴과모범epc설계를체험합니다¦epc실무¦epc실무¦심화¦epc시장¦epcpoibesssizinglosschainreactivepqharmonicfilter¦poi→명판용량역산손실auxdod¦bolvseol설계15년수명곡선¦pqcapabilityqcqxpcsmva¦고조파필터ieee519154kv¦poi¦수전점¦용량역산¦용량산정¦sizing¦손실체인¦losschain¦bol¦eol¦bol기준¦eol기준¦boleol설계¦수명말보장¦용량보증¦열화곡선¦augmentation¦증설¦컨테이너수¦명판용량¦nameplate¦overbuild¦dod¦soh¦aux¦소내부하¦자가소비¦hvac¦rte¦왕복효율¦mpt¦주변압기¦mvt¦승압변압기¦pcs효율¦dc케이블¦무효전력¦pqcapability¦pq곡선¦역률¦powerfactor¦ieee2800¦충전용량¦충전전류¦qc¦ql¦분로리액터¦shuntreactor¦msc¦statcom¦mva여유¦derating¦감발¦고조파필터¦ctype¦apf¦lcl¦ieee519¦thd¦tdd¦병렬공진¦지중케이블¦xlpe¦epc설계¦장주기¦8시간방전¦aux누락¦모범설계`},{id:`intro-birth-of-electricity-atoms-electrons-current`,no:98,code:`F1`,slug:`intro-birth-of-electricity-atoms-electrons-current`,title:`[입문 1] 전기의 탄생: 원자 · 자유전자 · 전류(+→-) vs 전자(-→+) & 생활 현상 체험실`,subtitle:`원자·자유전자, 관습적 전류(+→-)와 전자 이동(-→+)의 반대 방향을 주차장 빈자리·수학·150년 역사 비유로 익히고 옴의 법칙과 생활 현상을 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`⚛️`,tags:[`전기의 탄생`,`원자`,`자유전자`,`전류`,`정전기`],href:`/labs/intro-birth-of-electricity-atoms-electrons-current.html`,search:`f1¦전기의탄생원자자유전자전류→vs전자→생활현상체험실¦전기의탄생¦원자자유전자관습적전류→와전자이동→의반대방향을주차장빈자리수학150년역사비유로익히고옴의법칙과생활현상을체험합니다¦입문¦입문¦입문¦전력계통¦introbirthofelectricityatomselectronscurrent¦전기의탄생¦원자¦자유전자¦전류¦정전기¦전기의탄생¦원자¦자유전자¦전류¦정전기¦도체¦부도체¦반도체¦전자흐름¦생활현상¦입문¦atom¦freeelectron¦electriccurrent¦전류방향¦전자이동¦관습적전류¦conventionalcurrent¦electronflow`},{id:`intro-power-energy-scale-20mw-experience`,no:99,code:`F2`,slug:`intro-power-energy-scale-20mw-experience`,title:`[입문 2] 전력(W·kW·MW)과 에너지(Wh·kWh·MWh) 스케일 & 20 MW 출력 체감 체험실`,subtitle:`20 MW를 생활 부하와 비교하고 수도꼭지·물탱크 비유로 MW와 MWh, 대형마트 24시간 부하와 BESS 피크컷을 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`⚡`,tags:[`전력`,`에너지`,`20 MW`,`MW·MWh`,`출력·전력량`],href:`/labs/intro-power-energy-scale-20mw-experience.html`,search:`f2¦전력wkwmw과에너지whkwhmwh스케일20mw출력체감체험실¦전력에너지스케일¦20mw를생활부하와비교하고수도꼭지물탱크비유로mw와mwh대형마트24시간부하와bess피크컷을체험합니다¦입문¦입문¦입문¦전력계통¦intropowerenergyscale20mwexperience¦전력¦에너지¦20mw¦mwmwh¦출력전력량¦전력¦에너지¦w¦kw¦mw¦wh¦kwh¦mwh¦20mw¦20mw¦출력¦전력량¦스케일¦입문¦power¦energy¦watt`},{id:`intro-generator-rotor-magnetic-induction-ac`,no:100,code:`F3`,slug:`intro-generator-rotor-magnetic-induction-ac`,title:`[입문 3] 발전기 내부 로터 자력 회전 & 전자기 유도(교류 전기 탄생) 체험실`,subtitle:`로터·고정자와 패러데이 전자기 유도, 교류 정현파·3상 120°·극수와 RPM에 따른 60 Hz 생성 및 발전기 이상 현상과 안전을 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🧲`,tags:[`발전기`,`로터`,`전자기 유도`,`교류`,`60 Hz`],href:`/labs/intro-generator-rotor-magnetic-induction-ac.html`,search:`f3¦발전기내부로터자력회전전자기유도교류전기탄생체험실¦로터전자기유도¦로터고정자와패러데이전자기유도교류정현파3상120°극수와rpm에따른60hz생성및발전기이상현상과안전을체험합니다¦입문¦입문¦입문¦전력계통¦introgeneratorrotormagneticinductionac¦발전기¦로터¦전자기유도¦교류¦60hz¦발전기¦로터¦회전자¦고정자¦자력¦회전¦전자기유도¦패러데이¦faraday¦교류¦ac¦정현파¦동기발전기¦입문¦generator¦rotor¦stator¦induction`},{id:`synchronous-condenser-v-curve-inertia-scr`,no:101,code:`A26`,slug:`synchronous-condenser-v-curve-inertia-scr`,title:`[고급 26] [전력계통 핵심] 동기조상기(Synchronous Condenser): 원리 · 무효전력(V-Curve) · 관성(Inertia) & 약계통(SCR) 보강 체험실`,subtitle:`계자전류(If)와 V-Curve 무효전력(과여자·부족여자), 플라이휠 물리 관성(H)·약계통 단락비(SCR) 보강, SFC 기동 시퀀스와 비상 드릴을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`⚙️`,tags:[`동기조상기`,`V-Curve`,`무효전력`,`관성(H)`,`약계통 SCR`],href:`/labs/synchronous-condenser-v-curve-inertia-scr.html`,search:`a26¦전력계통핵심동기조상기synchronouscondenser원리무효전력vcurve관성inertia약계통scr보강체험실¦동기조상기관성scr¦계자전류if와vcurve무효전력과여자부족여자플라이휠물리관성h약계통단락비scr보강sfc기동시퀀스와비상드릴을체험합니다¦고급심화¦고급¦심화¦전력계통¦synchronouscondenservcurveinertiascr¦동기조상기¦vcurve¦무효전력¦관성h¦약계통scr¦동기조상기¦synchronouscondenser¦syncon¦vcurve¦무효전력¦계자전류¦과여자¦부족여자¦관성¦inertia¦약계통¦scr¦단락용량¦플라이휠`},{id:`global-power-industry-structure-tso-dso-market-regulator`,no:102,code:`O7`,slug:`global-power-industry-structure-tso-dso-market-regulator`,title:`[계통·시운전 7] [전력산업 구조 · 글로벌 BD/EPC] 대표 국가별 발전 · 송전 · 배전 · 전력거래소 · 규제기관 총정리 & 해석 체험실`,subtitle:`한국·미국·영국·독일·일본·호주·칠레 7개국의 발전·송전(TSO)·배전(DSO)·전력거래소(ISO/RTO)·규제기관 구조와 1:1 개방도·BESS 수익·계통연계 로드맵을 비교 체험합니다.`,category:`EPC·시장`,difficulty:`중급`,icon:`🌍`,tags:[`전력산업 구조`,`TSO·DSO`,`ISO·RTO`,`규제기관`,`글로벌 BD·EPC`],href:`/labs/global-power-industry-structure-tso-dso-market-regulator.html`,search:`o7¦전력산업구조글로벌bdepc대표국가별발전송전배전전력거래소규제기관총정리해석체험실¦글로벌전력산업구조¦한국미국영국독일일본호주칠레7개국의발전송전tso배전dso전력거래소isorto규제기관구조와11개방도bess수익계통연계로드맵을비교체험합니다¦계통사업시운전¦계통시운전¦중급¦epc시장¦globalpowerindustrystructuretsodsomarketregulator¦전력산업구조¦tsodso¦isorto¦규제기관¦글로벌bdepc¦전력산업구조¦발전¦송전¦배전¦전력거래소¦규제기관¦tso¦dso¦iso¦rto¦kepco¦kpx¦aemo¦ercot¦neso¦eirgrid¦글로벌¦bd¦epc`}],v=RegExp(`[\\s·・‧•∙\\-–—_/\\\\.,:;()\\[\\]{}'"\`~!?&+*%#@|<>=]+`,`g`),y={F1:0,F2:1,F3:2,B1:3,B2:4,B3:5,B4:6,B5:7,B6:8,B7:9,B8:10,B9:11,B10:12,B11:13,B12:14,B13:15,B14:16,B15:17,B16:18,B17:19,B18:20,B19:21,I1:22,I2:23,I3:24,I4:25,I5:26,I6:27,I7:28,I8:29,I9:30,I10:31,I11:32,I12:33,I13:34,I14:35,I15:36,I16:37,E1:38,E2:39,E3:40,E4:41,E5:42,E6:43,E7:44,E8:45,E9:46,P1:47,P2:48,P3:49,P4:50,P5:51,O1:52,O2:53,O3:54,O4:55,O5:56,O6:57,O7:58,A1:59,A2:60,A3:61,A4:62,A5:63,A6:64,A7:65,A8:66,A9:67,A10:68,A11:69,A12:70,A13:71,A14:72,A15:73,A16:74,A17:75,A18:76,A19:77,A20:78,A21:79,A22:80,A23:81,A24:82,A25:83,A26:84,D1:85,D2:86,D3:87,D4:88,D5:89,D6:90,S1:91,S2:92,C1:93,C2:94,C3:95,C4:96,C5:97,C6:98,C7:99,C8:100,C9:101};function b(e){return String(e??``).normalize(`NFKC`).toLowerCase().replace(v,``)}function x(e,t){if(/^\d{1,3}$/.test(t)&&e.no===Number(t)||e.code&&e.code.toLowerCase()===t)return 0;let n=e.search.split(`¦`);return(n[1]||``).includes(t)||(n[2]||``).includes(t)?1:(n[3]||``).includes(t)?2:e.search.includes(t)?3:4}function S(e,t){let n=b(t);if(!n)return e.slice();let r=2**53-1;return e.map((e,t)=>({e,i:t,t:x(e,n),o:y[e.code]??r})).sort((e,t)=>e.t-t.t||e.o-t.o||e.i-t.i).map(e=>e.e)}function C(e,t){let n=b(t);if(!n)return e.slice();let r;return r=/^\d{1,3}$/.test(n)?e.filter(e=>e.no===Number(n)):/^[a-z]\d{1,2}$/.test(n)&&e.some(e=>e.code.toLowerCase()===n)?e.filter(e=>e.code.toLowerCase()===n):e.filter(e=>e.search.indexOf(n)!==-1),S(r,t)}function w(e,t){let n=b(t);if(!n||/^\d{1,3}$/.test(n))return[{text:e,hit:!1}];let r=``,i=[];for(let t=0;t<e.length;t++){let n=b(e[t]);for(let e=0;e<n.length;e++)r+=n[e],i.push(t)}let a=r.indexOf(n);if(a<0)return[{text:e,hit:!1}];let o=i[a],s=i[a+n.length-1]+1;return[{text:e.slice(0,o),hit:!1},{text:e.slice(o,s),hit:!0},{text:e.slice(s),hit:!1}].filter(e=>e.text)}var T=n(),E={입문:{bg:`rgba(16, 185, 129, 0.16)`,border:`rgba(52, 211, 153, 0.45)`,text:`#6EE7B7`},중급:{bg:`rgba(14, 165, 233, 0.16)`,border:`rgba(56, 189, 248, 0.45)`,text:`#7DD3FC`},심화:{bg:`rgba(249, 115, 22, 0.16)`,border:`rgba(251, 146, 60, 0.45)`,text:`#FDBA74`}},D={전기안전:{bg:`rgba(239, 68, 68, 0.14)`,border:`rgba(239, 68, 68, 0.35)`,text:`#FCA5A5`},전력·계통:{bg:`rgba(59, 130, 246, 0.14)`,border:`rgba(59, 130, 246, 0.35)`,text:`#93C5FD`},BESS·PCS:{bg:`rgba(16, 185, 129, 0.14)`,border:`rgba(16, 185, 129, 0.35)`,text:`#6EE7B7`},EPC·시장:{bg:`rgba(245, 158, 11, 0.14)`,border:`rgba(245, 158, 11, 0.35)`,text:`#FCD34D`}},re=a.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  height: 100%;
  overflow-y: auto;
  overflow-x: clip;
  padding: 28px 32px 40px;
  box-sizing: border-box;
  background: ${o.colors.bgPrimary};

  @media (max-width: 768px) {
    height: auto;
    overflow-y: visible;
    overflow-x: clip;
    padding: 14px 12px 28px;
  }
`,ie=a.header`
  margin-bottom: 24px;

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`,ae=a.h1`
  font-size: 24px;
  font-weight: 800;
  color: ${o.colors.textPrimary};
  margin: 0 0 8px;
  letter-spacing: -0.3px;

  @media (max-width: 768px) {
    font-size: 19px;
    margin-bottom: 6px;
  }
`,oe=a.p`
  font-size: 14px;
  color: ${o.colors.textSecondary};
  margin: 0;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 13px;
    line-height: 1.5;
  }
`,se=a.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  min-height: 40px;
  margin-top: 12px;
  padding: 8px 14px;
  border-radius: 10px;
  border: 1px solid rgba(56, 189, 248, 0.45);
  background: rgba(56, 189, 248, 0.12);
  color: ${o.colors.textPrimary};
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
  text-decoration: none;

  &:hover {
    background: rgba(56, 189, 248, 0.22);
  }

  @media (max-width: 768px) {
    display: flex;
    margin-top: 10px;
  }
`,ce=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  margin-bottom: 12px;

  @media (max-width: 768px) {
    gap: 6px;
    margin-bottom: 10px;
  }
`,le=a.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 14px;
  margin-bottom: 22px;
  width: 100%;
  max-width: 1280px;
  min-width: 0;

  @media (max-width: 768px) {
    margin-bottom: 16px;
    gap: 8px;
  }
`,O=a.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-width: 0;

  @media (max-width: 768px) {
    flex: 1 1 100%;
  }
`,k=a.button`
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all ${o.transitions.fast};
  border: 1px solid ${({$active:e,$difficulty:t})=>e?t===`전체`?o.colors.brandHighlight:E[t].border:o.colors.border};
  background: ${({$active:e,$difficulty:t})=>e?t===`전체`?`rgba(59, 130, 246, 0.18)`:E[t].bg:o.colors.bgSecondary};
  color: ${({$active:e,$difficulty:t})=>e?t===`전체`?o.colors.textPrimary:E[t].text:o.colors.textSecondary};

  &:hover {
    border-color: ${o.colors.brandHighlight};
    color: ${o.colors.textPrimary};
  }

  @media (max-width: 768px) {
    min-height: 36px;
    padding: 6px 11px;
  }
`,A=a.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: flex-end;
  }
`,j=a.label`
  font-size: 12px;
  font-weight: 600;
  color: ${o.colors.textSecondary};
  white-space: nowrap;
`,M=a.select`
  padding: 7px 12px;
  border-radius: ${o.radii.md};
  border: 1px solid ${o.colors.border};
  background: ${o.colors.bgSecondary};
  color: ${o.colors.textPrimary};
  font-size: 12px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  min-height: 36px;
  max-width: 100%;
  transition: border-color ${o.transitions.fast};

  &:hover,
  &:focus {
    outline: none;
    border-color: ${o.colors.brandHighlight};
  }
`,N=a.div`
  max-width: 1280px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin-bottom: 12px;
`,P=a.input`
  flex: 1 1 260px;
  min-width: 0;
  padding: 9px 12px;
  border-radius: ${o.radii.md};
  border: 1px solid ${o.colors.border};
  background: ${o.colors.bgSecondary};
  color: ${o.colors.textPrimary};
  font-size: 14px;
  font-family: inherit;
  min-height: 38px;

  &:focus {
    outline: none;
    border-color: ${o.colors.brandHighlight};
  }
`,F=a.span`
  font-size: 12px;
  font-weight: 700;
  color: ${o.colors.textSecondary};
  white-space: nowrap;
`,I=a.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 16px;
  max-width: 1280px;
  margin-bottom: 16px;
  color: ${o.colors.textPrimary};
  font-size: 13px;
  progress { flex: 1 1 160px; min-width: 0; width: 100%; accent-color: #34d399; }
  label { display: flex; align-items: center; gap: 6px; cursor: pointer; }
`,L=a.button`
  width: 100%;
  min-height: 38px;
  padding: 8px;
  border: 1px solid ${o.colors.border};
  border-radius: 8px;
  background: ${o.colors.bgSecondary};
  color: ${o.colors.textPrimary};
  cursor: pointer;
  &[aria-pressed='true'] { color: #6ee7b7; border-color: #34d399; }
`,R=a.mark`
  background: #fde68a;
  color: #0b1120;
  border-radius: 3px;
  padding: 0 1px;
`;function z({text:e,query:t}){return(0,T.jsx)(T.Fragment,{children:w(e,t).map((e,t)=>e.hit?(0,T.jsx)(R,{children:e.text},t):(0,T.jsx)(`span`,{children:e.text},t))})}var B=a.div`
  max-width: 1280px;
  padding: 36px 20px;
  border-radius: ${o.radii.lg};
  background: ${o.colors.bgSecondary};
  border: 1px dashed ${o.colors.border};
  text-align: center;
  color: ${o.colors.textSecondary};
  font-size: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`,V=a.button`
  padding: 8px 14px;
  border-radius: ${o.radii.md};
  border: 1px solid ${o.colors.brandHighlight};
  background: rgba(59, 130, 246, 0.16);
  color: ${o.colors.textPrimary};
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
`,H=a.button`
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  transition: all ${o.transitions.fast};
  border: 1px solid ${({$active:e})=>e?o.colors.brandHighlight:o.colors.border};
  background: ${({$active:e})=>e?`rgba(59, 130, 246, 0.18)`:o.colors.bgSecondary};
  color: ${({$active:e})=>e?o.colors.textPrimary:o.colors.textSecondary};
  white-space: nowrap;
  flex-shrink: 0;

  &:hover {
    border-color: ${o.colors.brandHighlight};
    color: ${o.colors.textPrimary};
  }

  @media (max-width: 768px) {
    min-height: 40px;
    padding: 8px 14px;
  }
`,U=a.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  width: 100%;
  max-width: 1280px;
  min-width: 0;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
`,W=a.article`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  min-width: 0;
  max-width: 100%;
  padding: 20px;
  border-radius: ${o.radii.lg};
  background: ${o.colors.bgSecondary};
  border: 1px solid ${o.colors.border};
  transition: border-color ${o.transitions.fast}, transform ${o.transitions.fast};

  &:hover {
    border-color: ${o.colors.borderActive};
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    padding: 16px 14px;
    gap: 12px;
  }
`,ue=a.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`,de=a.div`
  width: 40px;
  height: 40px;
  border-radius: ${o.radii.md};
  background: rgba(59, 130, 246, 0.12);
  border: 1px solid rgba(59, 130, 246, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
`,fe=a.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
`,G=a.span`
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2px;
  white-space: nowrap;
  flex-shrink: 0;
  background: ${({$category:e})=>D[e].bg};
  border: 1px solid ${({$category:e})=>D[e].border};
  color: ${({$category:e})=>D[e].text};
`,K=a.span`
  display: inline-flex;
  align-items: center;
  padding: 4px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2px;
  white-space: nowrap;
  flex-shrink: 0;
  background: ${({$difficulty:e})=>E[e].bg};
  border: 1px solid ${({$difficulty:e})=>E[e].border};
  color: ${({$difficulty:e})=>E[e].text};
`,pe=a.h2`
  font-size: 16px;
  font-weight: 700;
  color: ${o.colors.textPrimary};
  margin: 12px 0 8px;
  line-height: 1.4;
  overflow-wrap: anywhere;
  word-break: break-word;
`,me=a.p`
  font-size: 13px;
  color: ${o.colors.textSecondary};
  margin: 0;
  line-height: 1.6;
  overflow-wrap: anywhere;
  word-break: break-word;
`,he=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
`,ge=a.span`
  padding: 3px 8px;
  border-radius: ${o.radii.sm};
  font-size: 11px;
  color: ${o.colors.textSecondary};
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
`,_e=a.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
`,ve=a.button`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 40px;
  padding: 10px 14px;
  border-radius: ${o.radii.md};
  border: none;
  background: ${o.colors.brandHighlight};
  color: #FFFFFF;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: background ${o.transitions.fast};

  &:hover {
    background: #2563EB;
  }
`,q=a.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 40px;
  padding: 10px 14px;
  border-radius: ${o.radii.md};
  border: 1px solid ${o.colors.border};
  background: rgba(255, 255, 255, 0.03);
  color: ${o.colors.textSecondary};
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all ${o.transitions.fast};

  &:hover {
    border-color: ${o.colors.borderActive};
    color: ${o.colors.textPrimary};
    background: rgba(59, 130, 246, 0.1);
  }
`,ye=a.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: calc(100vh - 80px);
  background: ${o.colors.bgPrimary};

  @media (max-width: 768px) {
    position: fixed;
    inset: 0;
    z-index: 1200;
    height: 100dvh;
    width: 100vw;
    min-height: 0;
    background: #070B14;
  }
`,be=a.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 20px;
  background: ${o.colors.bgSecondary};
  border-bottom: 1px solid ${o.colors.border};
  flex-wrap: wrap;
  flex-shrink: 0;

  @media (max-width: 768px) {
    min-height: 46px;
    padding: 6px 10px;
    gap: 8px;
    flex-wrap: nowrap;
  }
`,xe=a.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,Se=a(G)`
  @media (max-width: 768px) {
    display: none;
  }
`,Ce=a(K)`
  @media (max-width: 768px) {
    padding: 2px 7px;
    font-size: 10px;
  }
`,we=a.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  padding: 8px 12px;
  border-radius: ${o.radii.md};
  border: 1px solid ${o.colors.border};
  background: rgba(255, 255, 255, 0.04);
  color: ${o.colors.textPrimary};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  white-space: nowrap;
  transition: all ${o.transitions.fast};

  &:hover {
    border-color: ${o.colors.brandHighlight};
    background: rgba(59, 130, 246, 0.12);
  }

  @media (max-width: 768px) {
    padding: 6px 10px;
    font-size: 12px;
  }
`,Te=a(q)`
  @media (max-width: 768px) {
    min-height: 34px;
    padding: 6px 9px;
    font-size: 12px;
  }
`,J=a.span`
  @media (max-width: 768px) {
    display: none;
  }
`,Ee=a.div`
  font-size: 14px;
  font-weight: 700;
  color: ${o.colors.textPrimary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,Y=a.iframe`
  flex: 1;
  min-height: 0;
  width: 100%;
  height: 100%;
  border: none;
  background: #0B1120;

  @media (min-width: 769px) {
    min-height: calc(100vh - 140px);
  }
`;function X(){let[e,t]=(0,u.useState)(`전체`),[n,r]=(0,u.useState)(`전체`),[a,o]=(0,u.useState)(`default`),[f,v]=(0,u.useState)(null),[y,x]=(0,u.useState)(()=>{try{return h(localStorage.getItem(m))}catch{return[]}}),[S,C]=(0,u.useState)(!1),w=Math.round(y.length/_.length*100),E=e=>{let t=y.includes(e)?y.filter(t=>t!==e):[...y,e];x(t);try{localStorage.setItem(m,JSON.stringify(t))}catch{}};(0,u.useEffect)(()=>{let e=e=>{(e.key===`bess_labs_completed_v1`||e.key===null)&&x(h(e.newValue))};return window.addEventListener(`storage`,e),()=>window.removeEventListener(`storage`,e)},[]);let[D,R]=(0,u.useState)(``),X=D,Z=(0,u.useRef)(null);(0,u.useEffect)(()=>{let e=e=>{if(e.key!==`/`||e.ctrlKey||e.metaKey||e.altKey)return;let t=e.target;t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.tagName===`SELECT`||t.isContentEditable)||(e.preventDefault(),Z.current?.focus())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[]),(0,u.useEffect)(()=>{if(!f)return;let e=document.body.style.overflow,t=document.documentElement.style.overflow;return document.body.style.overflow=`hidden`,document.documentElement.style.overflow=`hidden`,()=>{document.body.style.overflow=e,document.documentElement.style.overflow=t}},[f]);let De=(0,u.useMemo)(()=>{let e={전기안전:0,전력·계통:0,BESS·PCS:0,EPC·시장:0};for(let t of _)e[t.category]+=1;return e},[]),Q=(0,u.useMemo)(()=>ne(_,e),[e]),Oe=b(X),$=(0,u.useMemo)(()=>te(_,{category:e,difficulty:n,sort:a,query:X,completed:y,incompleteOnly:S}),[e,n,a,X,y,S]);return f?(0,T.jsxs)(ye,{children:[(0,T.jsxs)(be,{children:[(0,T.jsxs)(xe,{children:[(0,T.jsxs)(we,{type:`button`,onClick:()=>v(null),children:[(0,T.jsx)(s,{size:15}),`목록`]}),(0,T.jsx)(Se,{$category:f.category,children:f.category}),(0,T.jsx)(Ce,{$difficulty:f.difficulty,"aria-label":`난이도 ${f.difficulty}`,children:f.difficulty}),(0,T.jsxs)(Ee,{title:f.title,children:[f.icon,` `,f.title]})]}),(0,T.jsxs)(Te,{href:f.href,target:`_blank`,rel:`noopener noreferrer`,children:[(0,T.jsx)(c,{size:14}),(0,T.jsx)(J,{children:`전체화면(`}),`새 창`,(0,T.jsx)(J,{children:`)`})]})]}),(0,T.jsx)(Y,{src:f.href,title:f.title})]}):(0,T.jsxs)(re,{children:[(0,T.jsxs)(ie,{children:[(0,T.jsx)(ae,{children:`🎓 BESS 인터랙티브 체험 교육실`}),(0,T.jsxs)(oe,{children:[`전기안전·전력계통·BESS PCS·EPC 및 글로벌 Grid Code 핵심 원리를 직접 조작하며 학습하는 `,_.length,`종 인터랙티브 시뮬레이터입니다.`]}),(0,T.jsxs)(se,{href:g.href,target:`_blank`,rel:`noopener noreferrer`,title:g.description,"data-testid":`curriculum-hub-link`,children:[(0,T.jsx)(l,{size:16,"aria-hidden":`true`}),g.label,(0,T.jsx)(c,{size:13,"aria-hidden":`true`})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(`span`,{"aria-live":`polite`,children:[`학습 진도 `,y.length,` / `,_.length,` (`,w,`%)`]}),(0,T.jsx)(`progress`,{"aria-label":`학습 진도`,max:_.length,value:y.length}),(0,T.jsxs)(`label`,{children:[(0,T.jsx)(`input`,{type:`checkbox`,checked:S,onChange:e=>C(e.target.checked)}),`미완료만 보기`]})]}),(0,T.jsxs)(ce,{role:`tablist`,"aria-label":`체험 교육실 카테고리 필터`,children:[(0,T.jsxs)(H,{type:`button`,role:`tab`,"aria-selected":e===`전체`,$active:e===`전체`,onClick:()=>t(`전체`),children:[`전체 (`,_.length,`)`]}),ee.map(n=>(0,T.jsxs)(H,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:[n,` (`,De[n],`)`]},n))]}),(0,T.jsxs)(N,{role:`search`,children:[(0,T.jsx)(P,{ref:Z,id:`education-labs-search`,type:`search`,value:D,onChange:e=>R(e.target.value),onKeyDown:e=>{e.key===`Escape`&&R(``)},placeholder:`🔍 체험실 검색 — 번호(58)·코드(A25)·약어(GOOSE·LOTO·DSCR)·한글(역률)`,"aria-label":`체험 교육실 검색 (/ 키로 이동, Esc 로 지우기)`,autoComplete:`off`}),(0,T.jsx)(V,{type:`button`,disabled:!D,onClick:()=>{R(``),Z.current?.focus()},children:`검색어 지우기`}),(0,T.jsxs)(F,{id:`education-labs-search-count`,"aria-live":`polite`,children:[$.length,` / `,_.length,`종 표시`]})]}),(0,T.jsxs)(le,{children:[(0,T.jsx)(O,{role:`group`,"aria-label":`체험 교육실 난이도 필터`,children:[`전체`,...d].map(e=>(0,T.jsx)(k,{type:`button`,"aria-pressed":n===e,$active:n===e,$difficulty:e,onClick:()=>r(e),children:e===`전체`?`난이도 전체 (${Q.전체})`:`${e} (${Q[e]})`},e))}),(0,T.jsxs)(A,{children:[(0,T.jsx)(j,{htmlFor:`education-labs-sort`,children:`정렬`}),(0,T.jsx)(M,{id:`education-labs-sort`,"aria-label":`난이도 정렬 선택`,value:a,onChange:e=>o(e.target.value),children:p.map(e=>(0,T.jsx)(`option`,{value:e.value,children:e.label},e.value))})]})]}),$.length===0?(0,T.jsxs)(B,{children:[(0,T.jsx)(`span`,{children:Oe?`검색어와 카테고리·난이도 조건에 일치하는 체험 교육실이 없습니다. 번호(예: 58)·코드(예: A25)·약어(예: GOOSE)로 찾아보세요.`:`선택한 카테고리·난이도 조건에 해당하는 체험 교육실이 없습니다.`}),(0,T.jsx)(V,{type:`button`,onClick:()=>{t(`전체`),r(`전체`),R(``),C(!1)},children:`필터 초기화`})]}):(0,T.jsx)(U,{children:$.map(e=>(0,T.jsxs)(W,{children:[(0,T.jsxs)(`div`,{children:[(0,T.jsxs)(ue,{children:[(0,T.jsx)(de,{"aria-hidden":`true`,children:e.icon}),(0,T.jsxs)(fe,{children:[(0,T.jsx)(G,{$category:e.category,children:e.category}),(0,T.jsx)(K,{$difficulty:e.difficulty,"aria-label":`난이도 ${e.difficulty}`,children:e.difficulty})]})]}),(0,T.jsx)(pe,{children:(0,T.jsx)(z,{text:e.title,query:X})}),(0,T.jsx)(me,{children:e.subtitle}),(0,T.jsx)(he,{children:e.tags.map(e=>(0,T.jsxs)(ge,{children:[`#`,e]},e))})]}),(0,T.jsx)(L,{type:`button`,"aria-pressed":y.includes(e.slug),"aria-label":`${e.title} 학습 완료`,onClick:()=>E(e.slug),children:y.includes(e.slug)?`✓ 학습 완료`:`학습 완료 체크`}),(0,T.jsxs)(_e,{children:[(0,T.jsxs)(ve,{type:`button`,onClick:()=>v(e),children:[(0,T.jsx)(i,{size:14}),`체험 시작`]}),(0,T.jsxs)(q,{href:e.href,target:`_blank`,rel:`noopener noreferrer`,children:[(0,T.jsx)(c,{size:14}),`새 창`]})]})]},e.id))})]})}export{X as default};