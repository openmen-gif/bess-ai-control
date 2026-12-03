import{n as e,s as t,t as n}from"./jsx-runtime-leq85yhx.js";import{i as r,t as i}from"./index-mn9j8tu4.js";import{t as a}from"./createLucideIcon-cj2dee1a.js";import{t as ee}from"./play-n4g5b3jh.js";var o=a(`arrow-left`,[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]),s=a(`external-link`,[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]),c=a(`map`,[[`path`,{d:`M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`,key:`169xi5`}],[`path`,{d:`M15 5.764v15`,key:`1pn4in`}],[`path`,{d:`M9 3.236v15`,key:`1uimfh`}]]),l=t(e(),1),te=[`전기안전`,`전력·계통`,`BESS·PCS`,`EPC·시장`],ne=[`입문`,`중급`,`심화`],u={입문:0,중급:1,심화:2},d=[{value:`default`,label:`기본순`},{value:`difficulty-asc`,label:`입문 → 심화순`},{value:`difficulty-desc`,label:`심화 → 입문순`}];function re(e,t={}){let{category:n=`전체`,difficulty:r=`전체`,sort:i=`default`}=t,a=e.map((e,t)=>({lab:e,idx:t})).filter(({lab:e})=>!(n!==`전체`&&e.category!==n||r!==`전체`&&e.difficulty!==r));return i===`difficulty-asc`?a.sort((e,t)=>u[e.lab.difficulty]-u[t.lab.difficulty]||e.idx-t.idx):i===`difficulty-desc`&&a.sort((e,t)=>u[t.lab.difficulty]-u[e.lab.difficulty]||e.idx-t.idx),a.map(({lab:e})=>e)}function f(e,t=`전체`){let n={전체:0,입문:0,중급:0,심화:0};for(let r of e)(t===`전체`||r.category===t)&&(n.전체+=1,n[r.difficulty]+=1);return n}var p={slug:`curriculum-roadmap-hub`,label:`전체 교육 코스 안내(로드맵)`,description:`93종을 9개 트랙·직무별 추천 경로와 스킬 트리로 한눈에 보고, 진도 체크와 종합 모의고사까지 할 수 있어요.`,href:`/labs/curriculum-roadmap-hub.html`},m=[{id:`electric-shock-intensity`,slug:`electric-shock-intensity`,title:`전압·전류 인체 감전 피해 강도 체험실`,subtitle:`옴의 법칙과 IEC 60479-1 기준으로 전압·인체 저항·통전 시간에 따른 감전 위험 구간을 직관적으로 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`⚡`,tags:[`IEC 60479-1`,`옴의 법칙`,`감전 위험`,`인체 저항`],href:`/labs/electric-shock-intensity.html`},{id:`grounding-shock-flow`,slug:`grounding-shock-flow`,title:`설비·사람·대지 전류 흐름 체험실 (접지와 감전 원리)`,subtitle:`절연 불량 시 설비 외함·인체·접지극·대지로 흐르는 누설 전류 경로와 접지 저항의 보호 원리를 애니메이션으로 학습합니다.`,category:`전기안전`,difficulty:`중급`,icon:`🛡️`,tags:[`접지 원리`,`누설 전류`,`감전 보호`,`대지 귀로`],href:`/labs/grounding-shock-flow.html`},{id:`ess-pcs-2level-vs-3level`,slug:`ess-pcs-2level-vs-3level`,title:`ESS PCS 동작 원리 통합 시뮬레이터 (2-Level vs 3-Level NPC)`,subtitle:`DC-AC 전력 변환, IGBT 스위칭 PWM 파형, 2-Level과 3-Level NPC 토폴로지의 고조파·효율 차이를 비교 시뮬레이션합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`🔌`,tags:[`PCS`,`2-Level`,`3-Level NPC`,`PWM·IGBT`],href:`/labs/ess-pcs-2level-vs-3level.html`},{id:`ac-sine-single-three-phase`,slug:`ac-sine-single-three-phase`,title:`교류(AC) 사인파 · 단상 220V & 3상 380V 원리 체험실`,subtitle:`60Hz 교류 사인파, 위상차(120°), 단상 220V와 3상 380V 선간·상전압 관계를 실시간 파형으로 이해합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`〰️`,tags:[`교류(AC)`,`단상 220V`,`3상 380V`,`위상차 120°`],href:`/labs/ac-sine-single-three-phase.html`},{id:`bess-project-a-to-z`,slug:`bess-project-a-to-z`,title:`BESS 프로젝트 A to Z 체험실 (계약·설계·토목/건축·EPC·턴키·SI)`,subtitle:`사업 개발·계약 구조부터 기본/상세설계, 토목·건축, EPC·턴키·SI 역할 분담까지 BESS 전 주기를 한눈에 탐색합니다.`,category:`EPC·시장`,difficulty:`입문`,icon:`🏗️`,tags:[`EPC`,`턴키`,`SI`,`프로젝트 전주기`],href:`/labs/bess-project-a-to-z.html`},{id:`duck-curve-bess-solution`,slug:`duck-curve-bess-solution`,title:`전력 계통의 진화: 덕 커브(Duck Curve)와 BESS 해결 체험실`,subtitle:`태양광 비중 확대에 따른 순부하 급변(덕 커브)과 출력제어 문제를 BESS 충·방전으로 완화하는 과정을 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🦆`,tags:[`덕 커브`,`태양광 출력제어`,`피크 저감`,`계통 유연성`],href:`/labs/duck-curve-bess-solution.html`},{id:`bess-grid-command-hierarchy`,slug:`bess-grid-command-hierarchy`,title:`BESS 전력 지휘 체계 체험실 (전력거래소·어그리게이터·통합관제소·EMS·SCADA)`,subtitle:`전력거래소(KPX) 급전 지령부터 어그리게이터·통합관제소·EMS·SCADA·현장 PCS까지 이어지는 제어 계층을 체험합니다.`,category:`BESS·PCS`,difficulty:`중급`,icon:`🛰️`,tags:[`전력거래소`,`VPP·어그리게이터`,`EMS`,`SCADA`],href:`/labs/bess-grid-command-hierarchy.html`},{id:`global-5-grid-codes`,slug:`global-5-grid-codes`,title:`글로벌 5대국 Grid Code 체험실`,subtitle:`한국·미국·유럽·호주·일본 등 주요 5개국 계통연계 기준(FRT, 주파수·전압 제어, Grid-Forming)을 비교 체험합니다.`,category:`EPC·시장`,difficulty:`중급`,icon:`🌍`,tags:[`Grid Code`,`FRT·LVRT`,`5대국 비교`,`계통연계 기준`],href:`/labs/global-5-grid-codes.html`},{id:`transformer-oil-bund`,slug:`transformer-oil-bund`,title:`변압기 오일 번드(Oil Bund) 고도화 통합 시뮬레이터`,subtitle:`변압기 절연유 누유 시 방유제·자갈층·집유조·유분리기 설계와 110% 용량 기준을 인터랙티브로 체험합니다.`,category:`전기안전`,difficulty:`심화`,icon:`🛢️`,tags:[`오일 번드`,`방유제·110%`,`유수분리기`,`NFPA 850·IEC 61936`],href:`/labs/transformer-oil-bund.html`},{id:`transformer-hysteresis-loss`,slug:`transformer-hysteresis-loss`,title:`변압기 원리 · 히스테리시스 · 손실 복합 체험실`,subtitle:`변압기 전자기 유도 원리, B-H 히스테리시스 곡선, 철손(히스테리시스·와전류)·동손 및 효율 변화를 인터랙티브로 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`⚡`,tags:[`전자기 유도`,`B-H 히스테리시스`,`철손·동손`,`IEC 60076`],href:`/labs/transformer-hysteresis-loss.html`},{id:`bess-thermal-runaway-suppression`,slug:`bess-thermal-runaway-suppression`,title:`BESS 열폭주 · 가스 검지 · 소화 설비 연동 체험실`,subtitle:`리튬이온 배터리 열폭주 전이 단계, 오프가스(H2·CO·VOC) 검지 및 주수·가스계 소화 설비 연동 시퀀스를 인터랙티브로 체험합니다.`,category:`전기안전`,difficulty:`심화`,icon:`🔥`,tags:[`열폭주`,`오프가스 검지`,`소화 설비 연동`,`NFPA 855·UL 9540A`],href:`/labs/bess-thermal-runaway-suppression.html`},{id:`transformer-internal-protection`,slug:`transformer-internal-protection`,title:`유입 변압기 내부 보호장치 체험실 (부흐홀츠 계전기 · 방압장치 · 콘서베이터)`,subtitle:`유입 변압기 내부 고장 시 부흐홀츠 계전기(96)·방압장치(PRD)·콘서베이터·흡습호흡기의 동작 원리와 트립 연동을 체험합니다.`,category:`전기안전`,difficulty:`중급`,icon:`🛡️`,tags:[`부흐홀츠 계전기`,`방압장치(PRD)`,`콘서베이터`,`흡습호흡기`],href:`/labs/transformer-internal-protection.html`},{id:`transformer-3phase-dyn11`,slug:`transformer-3phase-dyn11`,title:`변압기 3상 결선 · 제3고조파 · 벡터군(Dyn11) 체험실`,subtitle:`Y-Y·Δ-Y·Dyn11 3상 결선 벡터군(30° 위상차), Δ권선 제3고조파 순환 억제 및 중성점 접지 원리를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🔺`,tags:[`Dyn11·벡터군`,`3상 결선`,`제3고조파(180Hz)`,`IEC 60076`],href:`/labs/transformer-3phase-dyn11.html`},{id:`substation-grounding-step-touch`,slug:`substation-grounding-step-touch`,title:`변전소 접지망 & 보폭전압 · 접촉전압 · 감전자 긴급 구조 체험실`,subtitle:`변전소 메시 접지망(IEEE 80), 지락 시 GPR·보폭전압·접촉전압 분포 및 감전자 안전 구조 수칙을 체험합니다.`,category:`전기안전`,difficulty:`심화`,icon:`⚡`,tags:[`변전소 접지망`,`보폭·접촉전압`,`GPR·IEEE 80`,`감전자 긴급 구조`],href:`/labs/substation-grounding-step-touch.html`},{id:`protection-coordination-tcc-ocr`,slug:`protection-coordination-tcc-ocr`,title:`보호협조 & TCC(한시-전류 곡선) 체험실 (ANSI 50/51 OCR)`,subtitle:`과전류 계전기(50/51 OCR)의 반한시·순시 특성 곡선(TCC)과 상·하위 차단기 협조 시간차(CTI) 설계를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`📈`,tags:[`보호협조·TCC`,`ANSI 50/51 OCR`,`IEC 60255`,`CTI 협조여유`],href:`/labs/protection-coordination-tcc-ocr.html`},{id:`differential-relay-87t-87b`,slug:`differential-relay-87t-87b`,title:`비율차동 계전기(87T / 87B) 동작 원리 체험실`,subtitle:`변압기(87T)·모선(87B) 내부/외부 고장 판별, 동작전류·억제전류 기울기(Slope) 및 제2고조파 돌입전류 억제를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🛡️`,tags:[`비율차동 87T/87B`,`Dual Slope`,`제2고조파 억제`,`Dyn11 위상보정`],href:`/labs/differential-relay-87t-87b.html`},{id:`iec61850-goose-sv-prp-hsr`,slug:`iec61850-goose-sv-prp-hsr`,title:`IEC 61850 디지털 변전소 (GOOSE · SV · MMS) & PRP/HSR 이중화 체험실`,subtitle:`IEC 61850 3계층(Station·Bay·Process Bus), GOOSE(<3ms)·SV·MMS 패킷 흐름 및 PRP/HSR 무중단 이중화를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🌐`,tags:[`IEC 61850`,`GOOSE·SV·MMS`,`PRP/HSR 이중화`,`Merging Unit·PTP`],href:`/labs/iec61850-goose-sv-prp-hsr.html`},{id:`transformer-switchgear-centralized-vs-distributed`,slug:`transformer-switchgear-centralized-vs-distributed`,title:`변압기 전후 집중형 vs 분산형 스위치 판넬 & 보호계전기 연동`,subtitle:`변압기 전후 집중형·분산형 스위치기어 배치에 따른 CT 부담(Burden)·포화, ZSI 선택차단 및 50BF 차단기 실패 보호 연동을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🏛️`,tags:[`집중형 vs 분산형`,`스위치기어·배전반`,`CT 부담·50BF`,`ZSI 보호연동`],href:`/labs/transformer-switchgear-centralized-vs-distributed.html`},{id:`gis-ais-hv-switchgear-relay`,slug:`gis-ais-hv-switchgear-relay`,title:`GIS · AIS · 고압 배전반(Switchgear) & 보호계전기 연동`,subtitle:`가스절연(GIS)·공기절연(AIS)·고압 배전반 구조와 공간·절연 특성, 보호계전기(87B·50/51·67) 연동 시퀀스를 비교 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`🏛️`,tags:[`GIS·AIS 비교`,`SF6·친환경 가스`,`고압 배전반`,`보호계전기 연동`],href:`/labs/gis-ais-hv-switchgear-relay.html`},{id:`circuit-breaker-arc-interlock-cb-ds-es`,slug:`circuit-breaker-arc-interlock-cb-ds-es`,title:`차단기(VCB · GIS/SF₆) 아크 소호 원리 & 인터록(CB · DS · ES)`,subtitle:`진공차단기(VCB)와 SF₆ 차단기의 전류 영점 아크 소호·TRV 원리 및 CB·DS·ES 안전 인터록과 LOTO 절차를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`⚙️`,tags:[`VCB·SF6 차단기`,`아크 소호·TRV`,`CB·DS·ES 인터록`,`LOTO 안전절차`],href:`/labs/circuit-breaker-arc-interlock-cb-ds-es.html`},{id:`transformer-oltc-parallel-control`,slug:`transformer-oltc-parallel-control`,title:`변압기 OLTC 무정전 전압 제어 & 병렬운전 협조`,subtitle:`부하시 탭절환기(OLTC) 무정전 절환 시퀀스, AVR·LDC 전압 제어 및 병렬 변압기 순환전류 억제 협조 제어 원리를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🔄`,tags:[`OLTC 탭절환`,`AVR·LDC 전압제어`,`병렬운전 협조`,`순환전류 억제`],href:`/labs/transformer-oltc-parallel-control.html`},{id:`microgrid-seamless-transfer-blackstart`,slug:`microgrid-seamless-transfer-blackstart`,title:`마이크로그리드 무순단 절체(Seamless Transfer) & 블랙스타트(Black Start)`,subtitle:`Grid-Forming(GFM) 기반 계통연계↔단독운전 무순단 절체, 5단계 블랙스타트 순차 기동 및 ANSI 25 동기검정 재병입을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`🌐`,tags:[`무순단 절체`,`블랙스타트`,`GFM·가상관성`,`ANSI 25 동기검정`],href:`/labs/microgrid-seamless-transfer-blackstart.html`},{id:`sat-composite-troubleshooting-mission`,slug:`sat-composite-troubleshooting-mission`,title:`[복합 연계형] 현장 시운전(SAT) 복합 트러블슈팅 미션`,subtitle:`계통 위치별(MP-1~MP-4) 측정 포인트, 87T CT극성·Dyn11, Modbus/GOOSE, BESS 역송전, OLTC/APF 및 ANSI 25 복합 고장을 진단·조치합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🔧`,tags:[`SAT 시운전`,`복합 트러블슈팅`,`고장진단·MP-1~4`,`보호계전기·BESS`],href:`/labs/sat-composite-troubleshooting-mission.html`},{id:`bess-substation-fat-sat-bart-gridcode`,slug:`bess-substation-fat-sat-bart-gridcode`,title:`BESS · 변전소 계통 연계 시운전(FAT / SAT / BART) & 그리드 코드`,subtitle:`공장출하(FAT)→현장연동(SAT)→자율운전성능(BART) 단계별 시운전 검증과 LVRT/HVRT·주파수 드룹(PFCM/FFR) 그리드 코드 적합성을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`⚡`,tags:[`FAT·SAT·BART`,`그리드 코드`,`LVRT·HVRT·FRT`,`계통연계시험`],href:`/labs/bess-substation-fat-sat-bart-gridcode.html`},{id:`basic-vir-power-pqs-pf`,slug:`basic-vir-power-pqs-pf`,title:`[초급 개념 1] 전기 3대 요소(V · I · R)와 전력(P · Q · S) · 역률 직관 체험실`,subtitle:`전압(V)·전류(I)·저항(R) 옴의 법칙과 유효전력(P)·무효전력(Q)·피상전력(S) 및 역률(Power Factor)을 직관적으로 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`📐`,tags:[`V·I·R 옴의 법칙`,`유효·무효·피상전력`,`역률(PF) 개선`,`초급 개념`],href:`/labs/basic-vir-power-pqs-pf.html`},{id:`basic-substation-bess-sld-symbols`,slug:`basic-substation-bess-sld-symbols`,title:`[초급 개념 2] 변전소 · BESS 단선도(SLD) 기호 해독 & 전력 경로 길찾기 체험실`,subtitle:`변전소·BESS 단선도(SLD)의 차단기·변압기·단로기·CT·PT 기호를 해독하고 전력 경로를 따라가며 익힙니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🗺️`,tags:[`단선도(SLD)`,`차단기·변압기 기호`,`CT·PT·단로기`,`전력 경로 길찾기`],href:`/labs/basic-substation-bess-sld-symbols.html`},{id:`basic-dc-ac-1ph-3ph-waveforms`,slug:`basic-dc-ac-1ph-3ph-waveforms`,title:`[초급 개념 3] 직류(DC) vs 교류(AC) · 1상 vs 3상 파형 & DC↔AC 변환 기초 실험실`,subtitle:`직류와 교류, 1상·3상 파형의 차이와 DC↔AC 변환(정류·인버터)의 기초를 파형으로 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🔌`,tags:[`직류·교류`,`1상·3상 파형`,`DC↔AC 변환`,`초급 개념`],href:`/labs/basic-dc-ac-1ph-3ph-waveforms.html`},{id:`basic-em-induction-transformer-turns`,slug:`basic-em-induction-transformer-turns`,title:`[초급 개념 4] 전자기 유도 · 변압기 권선비 & 옴의 법칙 기초 체험실`,subtitle:`전자기 유도로 생기는 전압과 변압기 권선비, 옴의 법칙에 따른 전류 관계를 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🧲`,tags:[`전자기 유도`,`변압기 권선비`,`옴의 법칙`,`초급 개념`],href:`/labs/basic-em-induction-transformer-turns.html`},{id:`voltage-drop-fault-mva-cable`,slug:`voltage-drop-fault-mva-cable`,title:`[중급 심화 1] 전압강하(ΔV) · 단락용량(MVA/kA) & 케이블 규격 선정 실습실`,subtitle:`선로 전압강하(ΔV), 단락용량(MVA/kA), 허용전류에 맞는 케이블 규격 선정을 계산으로 실습합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`📉`,tags:[`전압강하 ΔV`,`단락용량 MVA/kA`,`케이블 규격`,`중급 심화`],href:`/labs/voltage-drop-fault-mva-cable.html`},{id:`overcurrent-relay-50-51-tcc`,slug:`overcurrent-relay-50-51-tcc`,title:`[중급 심화 2] 과전류 계전기(50/51 · 50N/51N) 시간-전류 곡선(TCC) & 순차 트립 협조 체험실`,subtitle:`과전류 계전기(50/51 · 50N/51N)의 시간-전류 곡선과 상·하위 차단기의 순차 트립 협조를 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`⏱️`,tags:[`과전류 계전기 50/51`,`50N/51N`,`시간-전류 곡선`,`순차 트립 협조`],href:`/labs/overcurrent-relay-50-51-tcc.html`},{id:`bess-cycle-crate-soc-soh-thermal`,slug:`bess-cycle-crate-soc-soh-thermal`,title:`[중급 심화 3] BESS 충·방전 사이클 · C-rate · SOC/SOH & 열관리 기초 체험실`,subtitle:`BESS 충·방전 사이클, C-rate, SOC/SOH와 열관리의 기초 관계를 체험합니다.`,category:`BESS·PCS`,difficulty:`중급`,icon:`🔋`,tags:[`충·방전 사이클`,`C-rate`,`SOC/SOH`,`열관리`],href:`/labs/bess-cycle-crate-soc-soh-thermal.html`},{id:`grounding-tt-tn-it-rcd-arc`,slug:`grounding-tt-tn-it-rcd-arc`,title:`[중급 심화 4] 접지(TT · TN · IT) · 누전차단기(RCD/GFCI) & 감전·아크 안전 기초 체험실`,subtitle:`TT·TN·IT 접지 방식, 누전차단기(RCD/GFCI), 감전·아크 안전의 기초를 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`🚨`,tags:[`TT·TN·IT 접지`,`누전차단기 RCD/GFCI`,`감전·아크 안전`,`중급 심화`],href:`/labs/grounding-tt-tn-it-rcd-arc.html`},{id:`grid-inertia-scr-syncon-vs-gfm-bess`,slug:`grid-inertia-scr-syncon-vs-gfm-bess`,title:`[고급 심화 1] 계통 관성(Inertia) · 단락비(SCR) & 동기조상기 vs GFM BESS 비교 체험실`,subtitle:`계통 관성(H)·RoCoF와 단락비(SCR)가 약계통 안정도에 주는 영향을 보고, 동기조상기와 GFM BESS를 비교합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`⚡`,tags:[`계통 관성·RoCoF`,`단락비 SCR`,`동기조상기`,`GFM BESS`],href:`/labs/grid-inertia-scr-syncon-vs-gfm-bess.html`},{id:`ct-saturation-inrush-2nd-harmonic-87t`,slug:`ct-saturation-inrush-2nd-harmonic-87t`,title:`[고급 심화 2] CT 포화(Saturation) · 변압기 여자돌입전류(Inrush) & 2고조파 억제(87T) 실험실`,subtitle:`변압기 여자돌입전류와 CT 철심 포화가 87T 비율차동에 주는 영향, 2고조파 억제와 CT 정격 선정을 실험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🧲`,tags:[`CT 포화`,`여자돌입전류 Inrush`,`2고조파 억제`,`87T`],href:`/labs/ct-saturation-inrush-2nd-harmonic-87t.html`},{id:`surge-arrester-insulation-coordination-bil`,slug:`surge-arrester-insulation-coordination-bil`,title:`[고급 심화 3] 뇌·개폐 서지(Surge) 전파 · 피뢰기(LA) & 절연협조(BIL) 체험실`,subtitle:`뇌·개폐 서지 진행파의 반사·투과, ZnO 피뢰기(LA) 제한전압과 이격거리, 변압기 BIL 절연여유를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🌩️`,tags:[`뇌·개폐 서지`,`피뢰기 LA`,`절연협조 BIL`,`진행파`],href:`/labs/surge-arrester-insulation-coordination-bil.html`},{id:`pv-bess-hybrid-dc-ac-coupled-curtailment`,slug:`pv-bess-hybrid-dc-ac-coupled-curtailment`,title:`[고급 심화 4] PV + BESS 하이브리드(DC-Coupled vs AC-Coupled) & 출력제어 최적화 체험실`,subtitle:`DC·AC 연계 PV+BESS의 효율과 클리핑 회수, 램프레이트 평활화, 출력제어(Curtailment) 흡수를 비교합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`☀️`,tags:[`DC-Coupled vs AC-Coupled`,`클리핑 회수`,`램프레이트`,`출력제어`],href:`/labs/pv-bess-hybrid-dc-ac-coupled-curtailment.html`},{id:`seismic-analysis-regional-notation-measurement`,slug:`seismic-analysis-regional-notation-measurement`,title:`[고급 심화 5] 지진 해석 · 국가별/지역별 표기 방식 & 지진 측정 이해 체험실`,subtitle:`P파·S파 계측과 PGA·gal 환산, 변전소·BESS 응답스펙트럼·전도 검토, 국가별 진도 표기(MMI·JMA·EMS-98) 변환을 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🌍`,tags:[`규모 vs 진도`,`PGA·gal 환산`,`응답스펙트럼·IEEE 693`,`MMI·JMA·EMS-98`],href:`/labs/seismic-analysis-regional-notation-measurement.html`},{id:`bess-bizdev-economics-npv-irr-dscr-rtb-due-diligence`,slug:`bess-bizdev-economics-npv-irr-dscr-rtb-due-diligence`,title:`[고급 심화 6] BESS 사업개발 경제성 검토(NPV · IRR · DSCR) & RTB 사업권 인수 실사(Due Diligence) 체험실`,subtitle:`15년 현금흐름으로 NPV·IRR·DSCR을 계산하고, 민감도·수익 적층 중복 방지와 RTB 사업권 인수 실사(6대 영역 Red Flag·SPA 방어 조항)를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`💼`,tags:[`NPV·IRR·DSCR`,`민감도·토네이도`,`수익 적층`,`RTB 실사·Red Flag`],href:`/labs/bess-bizdev-economics-npv-irr-dscr-rtb-due-diligence.html`},{id:`bess-site-fire-protection-water-hydrant-access-policy`,slug:`bess-site-fire-protection-water-hydrant-access-policy`,title:`[고급 심화 7] BESS 사이트 소방 설계 · 소화수조/소화전 · 소방차 진입로 & 국가별 정책 체험실`,subtitle:`풍향별 풍상 게이트 진입과 소화전 전개, 소화수조·오염 소화수 저류조 용량 계산, 5개 지역 소방 정책과 소방 당국(AHJ) 협의 4단계를 체험합니다.`,category:`전기안전`,difficulty:`심화`,icon:`🚒`,tags:[`풍상 2중 게이트`,`소화수조·소화전`,`오염수 저류조`,`국가별 소방 정책`],href:`/labs/bess-site-fire-protection-water-hydrant-access-policy.html`},{id:`bess-substation-noise-db-octave-barrier-maekawa`,slug:`bess-substation-noise-db-octave-barrier-maekawa`,title:`[고급 심화 8] BESS · 변전소 소음 해석(dB) · 주파수 특성 & 방음벽 설계 체험실`,subtitle:`변압기·PCS·HVAC 소음의 dB 합성과 거리 감쇠, Maekawa 방음벽 회절 감쇠·옥타브 밴드 스펙트럼, 저소음 대책과 5개국 소음 기준을 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🔇`,tags:[`dB 합성·거리 감쇠`,`Maekawa 방음벽`,`옥타브 밴드·저주파`,`국가별 소음 기준`],href:`/labs/bess-substation-noise-db-octave-barrier-maekawa.html`},{id:`substation-aux-power-dc-ats-ups`,slug:`substation-aux-power-dc-ats-ups`,title:`[고급 심화 9] 변전소 소내전원(Aux Power) · 110V/125V DC 제어전원 & 이중화(ATS/UPS) 체험실`,subtitle:`ATS·UPS 이중화와 DC 축전지·트립코일·비접지 지락을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🔋`,tags:[`소내전원`,`ATS`,`UPS`],href:`/labs/substation-aux-power-dc-ats-ups.html`},{id:`mv-hv-cable-sheath-bonding-derating`,slug:`mv-hv-cable-sheath-bonding-derating`,title:`[고급 심화 10] MV/HV 지중 케이블 시스(Sheath) 접지 · 순환전류 & 포설 저감계수 체험실`,subtitle:`시스 접지 방식별 순환전류와 포설 조건별 허용전류를 비교합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🔌`,tags:[`시스`,`Sheath`,`크로스본딩`],href:`/labs/mv-hv-cable-sheath-bonding-derating.html`},{id:`bess-heavy-lift-crane-wind-ground`,slug:`bess-heavy-lift-crane-wind-ground`,title:`[고급 심화 11] BESS 컨테이너 · 변압기 중량물 양중(크레인 선정) · 풍속 제한 & 지반 지지력 체험실`,subtitle:`크레인 선정과 슬링 장력·풍속·지반 지지력을 교육용 모델로 비교합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🏗️`,tags:[`중량물`,`양중`,`크레인`],href:`/labs/bess-heavy-lift-crane-wind-ground.html`},{id:`bess-performance-capacity-rte-augmentation`,slug:`bess-performance-capacity-rte-augmentation`,title:`[고급 심화 12] BESS 성능시험(Capacity · RTE Test) · 가용률(Availability) & 용량보강(Augmentation) 전략 체험실`,subtitle:`측정 경계별 용량·RTE와 가용률·용량보강 전략을 비교합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`📊`,tags:[`성능시험`,`RTE`,`Augmentation`],href:`/labs/bess-performance-capacity-rte-augmentation.html`},{id:`grid-volt-var-droop-pq-statcom`,slug:`grid-volt-var-droop-pq-statcom`,title:`[고급 심화 13] 계통 무효전력(Q) 제어 · Volt-Var/Droop · PCS P-Q 우선순위 & STATCOM 모드 체험실`,subtitle:`Volt-Var 드룹과 PCS P-Q 우선순위·STATCOM 운전을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`⚡`,tags:[`Volt-Var`,`STATCOM`,`무효전력`],href:`/labs/grid-volt-var-droop-pq-statcom.html`},{id:`epc-bop-si-dor-interface-risk`,slug:`epc-bop-si-dor-interface-risk`,title:`[고급 심화 14] EPC · BOP · SI 책임분계(DOR) & 인터페이스 리스크 관리 체험실`,subtitle:`EPC·BOP·SI 책임 공백·중복과 경계면 사고·합동 가압 절차를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`📋`,tags:[`책임분계`,`인터페이스`],href:`/labs/epc-bop-si-dor-interface-risk.html`},{id:`grid-harmonic-resonance-filter-ieee519-g55`,slug:`grid-harmonic-resonance-filter-ieee519-g55`,title:`[고급 심화 15] 계통 고조파 공진(Harmonic Resonance) · 필터 설계 & IEEE 519 / G5/5 적합성 체험실`,subtitle:`케이블 공진과 Detuned·C-Type 필터 및 고조파 평가 절차를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🌊`,tags:[`고조파`,`필터`,`공진`],href:`/labs/grid-harmonic-resonance-filter-ieee519-g55.html`},{id:`basic-electrical-meters-multimeter-clamp-megger-safety`,slug:`basic-electrical-meters-multimeter-clamp-megger-safety`,title:`[초급 5] 전기 계측기(멀티미터 · 클램프미터 · 절연저항계 메거) 올바른 사용법 & 오결선 안전 체험실`,subtitle:`멀티미터·클램프미터·메거의 결선과 잔류전하·계측기 정격 안전을 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`🔧`,tags:[`멀티미터`,`클램프미터`,`메거`],href:`/labs/basic-electrical-meters-multimeter-clamp-megger-safety.html`},{id:`basic-circuit-breakers-mccb-elb-acb-vcb-ratings`,slug:`basic-circuit-breakers-mccb-elb-acb-vcb-ratings`,title:`[초급 6] 차단기(MCCB · ELB · ACB · VCB) 종류별 원리 & 정격(AF · AT · Icu) 해독 체험실`,subtitle:`MCCB·ELB·ACB·VCB의 원리와 AF·AT·차단용량 명판 및 인출 안전을 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`🔌`,tags:[`차단기`,`AF·AT`,`Icu·Ics`],href:`/labs/basic-circuit-breakers-mccb-elb-acb-vcb-ratings.html`},{id:`transformer-cooling-onan-onaf-ofwf-aging-dga`,slug:`transformer-cooling-onan-onaf-ofwf-aging-dga`,title:`[중급 5] 변압기 냉각 방식(ONAN/ONAF/OFWF) · 부하율별 수명(열화) & DGA(유중가스분석) 입문 체험실`,subtitle:`냉각 방식별 열평형, 부하율에 따른 절연지 수명 열화, 듀발 삼각형 DGA 진단의 기초를 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`🔥`,tags:[`ONAN·ONAF·OFWF`,`Hot-Spot·수명 열화`,`DGA 듀발 삼각형`],href:`/labs/transformer-cooling-onan-onaf-ofwf-aging-dga.html`},{id:`three-phase-unbalance-neutral-3rd-harmonic-open-phase-46`,slug:`three-phase-unbalance-neutral-3rd-harmonic-open-phase-46`,title:`[중급 6] 3상 불평형(Unbalance) · 중성선 과전류(3고조파) & 결상(Open Phase) 보호 체험실`,subtitle:`3상 불평형과 3고조파에 의한 중성선 과전류, 중성선 단선 과전압, 결상과 역상 과전류(ANSI 46) 보호의 기초를 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`⚖️`,tags:[`3상 불평형`,`중성선 3고조파`,`결상·ANSI 46`],href:`/labs/three-phase-unbalance-neutral-3rd-harmonic-open-phase-46.html`},{id:`grid-dynamic-modeling-rms-emt-r0-r1-r2-validation`,slug:`grid-dynamic-modeling-rms-emt-r0-r1-r2-validation`,title:`[고급 심화 16] 계통 연계 동적 모델링(RMS PSS®E vs EMT PSCAD) & R0/R1/R2 모델 검증 체험실`,subtitle:`약계통에서 RMS(PSS®E)와 EMT(PSCAD) 해석이 갈리는 이유와, 호주 AEMO 의 R1·R2 모델 제출·현장 실측 Overlay 검증 흐름을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🖥️`,tags:[`RMS vs EMT`,`약계통 SCR·PLL`,`R1·R2 모델 검증`],href:`/labs/grid-dynamic-modeling-rms-emt-r0-r1-r2-validation.html`},{id:`bess-daily-scheduling-market-bidding-aging-optimization`,slug:`bess-daily-scheduling-market-bidding-aging-optimization`,title:`[고급 심화 17] BESS 일간 충·방전 스케줄링 · 시장 입찰 & 배터리 열화(Aging) 최적화 체험실`,subtitle:`24시간 가격 곡선에서 왕복효율과 열화 비용을 뺀 일간 순수익을 계산하고, Cycle·Calendar 열화와 수익 적층(차익거래 + 주파수 예비력 + 용량시장)의 SOC 여유를 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`📈`,tags:[`차익거래·손익분기`,`Cycle·Calendar 열화`,`수익 적층·SOC 여유`],href:`/labs/bess-daily-scheduling-market-bidding-aging-optimization.html`},{id:`sf6-free-gis-bess-eol-recycling-dismantling-safety`,slug:`sf6-free-gis-bess-eol-recycling-dismantling-safety`,title:`[고급 심화 18] 친환경 SF₆-Free GIS 전환 · BESS 폐기/재활용(EoL) & 해체 안전 체험실`,subtitle:`SF₆ 대체 절연매체(Clean Air·C4-FN·C5-FK)의 GWP와 저온 액화를 비교하고, BESS 수명 종료 때의 0V 심층방전·전압 반발, 재활용 경제성과 해체·운송 안전 절차를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`♻️`,tags:[`SF₆-Free GIS·GWP`,`EU F-Gas 규정`,`BESS EoL·재활용`,`해체·운송 안전`],href:`/labs/sf6-free-gis-bess-eol-recycling-dismantling-safety.html`},{id:`arc-flash-shock-ppe-loto-basics`,slug:`arc-flash-shock-ppe-loto-basics`,title:`[초급 7] 감전 · 아크플래시(Arc Flash) 기초 & PPE · LOTO 안전 체험실`,subtitle:`인체 통전전류(IEC 60479-1), 아크플래시 사고에너지·경계거리와 PPE 범주(NFPA 70E), LOTO 6단계(OSHA 1910.147)의 기초를 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`⚡`,tags:[`아크플래시`,`PPE 범주`,`LOTO`],href:`/labs/arc-flash-shock-ppe-loto-basics.html`},{id:`sequence-control-relay-timer-self-holding-interlock`,slug:`sequence-control-relay-timer-self-holding-interlock`,title:`[초급 8] 시퀀스 제어(릴레이 · 타이머 · 자기유지 · 인터록) 도면 해독 체험실`,subtitle:`a/b 접점과 자기유지, On/Off-Delay 타이머와 순차 기동, 정·역회전·ATS 인터록을 래더 도면으로 해독합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🎛️`,tags:[`자기유지`,`타이머`,`인터록`],href:`/labs/sequence-control-relay-timer-self-holding-interlock.html`},{id:`wire-size-sq-awg-crimp-torque-contact-resistance-thermography`,slug:`wire-size-sq-awg-crimp-torque-contact-resistance-thermography`,title:`[초급 9] 전선 규격(SQ/AWG) · 압착 단자 체결 토크 & 접촉저항 발열(열화상) 체험실`,subtitle:`SQ↔AWG 환산과 허용전류·전압강하, 단자 체결 토크와 접촉저항 발열(I²R), 열화상 ΔT 판정(NETA)을 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`🔩`,tags:[`SQ·AWG`,`체결 토크`,`열화상 ΔT`],href:`/labs/wire-size-sq-awg-crimp-torque-contact-resistance-thermography.html`},{id:`dc-1500v-arc-bess-rack-fault-fuse-coordination`,slug:`dc-1500v-arc-bess-rack-fault-fuse-coordination`,title:`[중급 7] DC 1500V 아크 특성 · BESS 랙 단락전류 & 초속단 퓨즈 협조 체험실`,subtitle:`영점 없는 DC 1500V 아크 소호, 병렬 랙과 PCS 커패시터의 단락전류(L/R), aR/gR 퓨즈·Pyrofuse·컨택터·DC MCCB 협조를 체험합니다.`,category:`BESS·PCS`,difficulty:`중급`,icon:`🔋`,tags:[`DC 1500V 아크`,`랙 단락전류`,`aR/gR 퓨즈`],href:`/labs/dc-1500v-arc-bess-rack-fault-fuse-coordination.html`},{id:`substation-grounding-ieee80-wenner-step-touch`,slug:`substation-grounding-ieee80-wenner-step-touch`,title:`[중급 8] 변전소 접지망(IEEE 80) · 대지저항률 측정 & 보폭/접촉전압 체험실`,subtitle:`Wenner 4전극 대지저항률과 2층 토양, IEEE Std 80 메쉬 접지망(Sverak R_g·Km·Ks·Ki), 쇄석 Cs 와 허용 접촉·보폭전압, 전위전이를 체험합니다.`,category:`전기안전`,difficulty:`중급`,icon:`🌍`,tags:[`Wenner 4전극`,`IEEE 80 메쉬`,`전위전이`],href:`/labs/substation-grounding-ieee80-wenner-step-touch.html`},{id:`lightning-protection-rolling-sphere-bonding-spd-coordination`,slug:`lightning-protection-rolling-sphere-bonding-spd-coordination`,title:`[중급 9] 외부 피뢰설비(회전구체법) · 등전위 본딩 & 내부 SPD(Class I~III) 협조 체험실`,subtitle:`IEC 62305 회전구체법 보호높이와 이격거리, SPD Type 1·2·3 에너지 협조와 리드선 유도전압, 등전위 본딩을 체험합니다.`,category:`전기안전`,difficulty:`중급`,icon:`🌩️`,tags:[`회전구체법`,`SPD Type 1·2·3`,`등전위 본딩`],href:`/labs/lightning-protection-rolling-sphere-bonding-spd-coordination.html`},{id:`induction-motor-starting-dol-star-delta-vfd-protection-49-66`,slug:`induction-motor-starting-dol-star-delta-vfd-protection-49-66`,title:`[중급 10] 유도전동기 기동 방식(직입 · Y-Δ · 소프트스타터 · VFD) & 보호(49/66) 체험실`,subtitle:`직입·Y-Δ·소프트스타터·VFD 기동의 돌입전류·전압강하·토크와 열과부하(49)·구속·빈번 기동 제한(66) 보호를 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`⚙️`,tags:[`기동 방식`,`ANSI 49·66`,`VFD`],href:`/labs/induction-motor-starting-dol-star-delta-vfd-protection-49-66.html`},{id:`substation-bus-configurations-breaker-and-a-half-ring-87b`,slug:`substation-bus-configurations-breaker-and-a-half-ring-87b`,title:`[고급 심화 19] 변전소 모선 구성(단모선 · 복모선 · 1.5CB · 환상모선) & 모선보호(87B) 체험실`,subtitle:`단모선·복모선·1.5차단기·환상모선의 정전 범위와 무정전 정비, 저·고임피던스 모선보호(87BL/87BH)와 CT 포화 대책, DS 인터록을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🏛️`,tags:[`모선 구성`,`87BL·87BH`,`DS 인터록`],href:`/labs/substation-bus-configurations-breaker-and-a-half-ring-87b.html`},{id:`transmission-line-distance-relay-21-mho-quad-power-swing-68-87l`,slug:`transmission-line-distance-relay-21-mho-quad-power-swing-68-87l`,title:`[고급 심화 20] 송전선로 거리계전기(ANSI 21 Mho/사변형) · Power Swing(68) & 87L 체험실`,subtitle:`R-X 평면에서 Mho·사변형 거리계전기 Zone 1~3, 원격 유입·고장저항 부족도달, 계통 동요 블록(68)·탈조 트립(78), 광통신 선로차동(87L)과 통신연계(POTT/PUTT/DCB)를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`📡`,tags:[`거리계전기 21`,`Power Swing 68`,`87L`],href:`/labs/transmission-line-distance-relay-21-mho-quad-power-swing-68-87l.html`},{id:`liquid-cooling-bess-thermal-fluid-dew-point-chiller-control`,slug:`liquid-cooling-bess-thermal-fluid-dew-point-chiller-control`,title:`[고급 심화 21] 대용량 액체냉각(Liquid Cooling) BESS 열유체 · 결로(Dew Point) & 칠러 제어 체험실`,subtitle:`칠러·콜드플레이트·글리콜 루프의 셀 온도 편차와 유량 불균형, 이슬점(Magnus) 결로 여유와 추종 제어, 누수·IMD 인터록을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`❄️`,tags:[`액체냉각`,`이슬점 결로`,`누수 인터록`],href:`/labs/liquid-cooling-bess-thermal-fluid-dew-point-chiller-control.html`},{id:`hv-partial-discharge-prpd-online-diagnosis-cbm`,slug:`hv-partial-discharge-prpd-online-diagnosis-cbm`,title:`[고급 심화 22] 고압 설비 부분방전(PD) 온라인 진단 · PRPD 패턴 해석 & 예지보전(CBM) 체험실`,subtitle:`GIS·변압기·케이블·배전반의 PRPD 패턴으로 결함을 판별하고, UHF·HFCT·TEV·AE 센서와 도달 시간차(ToF) 위치 표정, P-F 곡선 기반 예지보전을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🔬`,tags:[`PRPD 패턴`,`UHF·HFCT·TEV`,`CBM`],href:`/labs/hv-partial-discharge-prpd-online-diagnosis-cbm.html`},{id:`aidc-bess-power-quality-vpp-integrated-control`,slug:`aidc-bess-power-quality-vpp-integrated-control`,title:`[고급 심화 23] AI 데이터센터(AIDC) + BESS 전력품질 안정화 & VPP(가상발전소) 통합 제어 체험실`,subtitle:`GPU 클러스터의 급변 부하(램프)를 BESS 고속 추종으로 흡수해 주파수·플리커를 안정화하고, PV·풍력·BESS·AIDC 수요반응을 VPP 로 묶어 급전 지령과 출력제어에 대응합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`🤖`,tags:[`AIDC 부하 램프`,`플리커 Pst`,`VPP`],href:`/labs/aidc-bess-power-quality-vpp-integrated-control.html`},{id:`gas-generator-synchronous-condenser-bess-tri-hybrid-stability`,slug:`gas-generator-synchronous-condenser-bess-tri-hybrid-stability`,title:`[고급 심화 24] 가스발전기(GT/GE) + 동기조상기(SC) + BESS 3원 하이브리드(Tri-Hybrid) 계통 안정화 체험실`,subtitle:`가스발전기·동기조상기·BESS 의 역할 분담(관성·단락전류·고속 응답·장시간 공급)으로 급변 부하와 단락 사고 때 주파수·RoCoF·단락비·보호 감지를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🌀`,tags:[`3원 하이브리드`,`동기조상기 단락전류`,`RoCoF·관성`],href:`/labs/gas-generator-synchronous-condenser-bess-tri-hybrid-stability.html`},{id:`bd-site-origination-grid-queue-permitting-screening`,slug:`bd-site-origination-grid-queue-permitting-screening`,title:`[BD 심화 1] 부지 발굴(Site Origination) · 계통 접속 대기열(Queue) & 인허가 스크리닝 체험실`,subtitle:`후보지 5축 평가와 연계선로 비용, 변전소 잔여용량·접속 대기열·보강비가 IRR 에 주는 영향, 인허가 크리티컬 패스와 지연 리스크를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🗺️`,tags:[`부지 발굴`,`계통 접속 대기열`,`인허가 스크리닝`],href:`/labs/bd-site-origination-grid-queue-permitting-screening.html`},{id:`bd-route-to-market-tolling-floor-merchant-hedging`,slug:`bd-route-to-market-tolling-floor-merchant-hedging`,title:`[BD 심화 2] 수익 구조화(Route-to-Market) · 전력계약(Tolling · Floor · Merchant) & 헷징 체험실`,subtitle:`Tolling·Floor·Merchant 비중에 따른 P90~P10 매출과 DSCR 부채 사이징·LTV·Equity IRR, 계약 리스크(신용·가용률 LD·사이클 보증)를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`💼`,tags:[`Route-to-Market`,`Tolling·Floor`,`DSCR 부채 사이징`],href:`/labs/bd-route-to-market-tolling-floor-merchant-hedging.html`},{id:`bd-project-finance-bankability-risk-allocation`,slug:`bd-project-finance-bankability-risk-allocation`,title:`[BD 심화 3] 프로젝트 파이낸싱(PF) · 은행 적격성(Bankability) & 리스크 배분 체험실`,subtitle:`Non-Recourse SPV 와 Bankability 점수·가산금리·LTV, 8대 리스크 배분 매트릭스, 현금흐름 폭포와 배당 Lock-up(DSCR·LLCR·PLCR), LTA 실사·보험·적도원칙 선행조건을 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🏦`,tags:[`프로젝트 파이낸싱`,`Bankability`,`Cash Waterfall`],href:`/labs/bd-project-finance-bankability-risk-allocation.html`},{id:`bd-central-contract-market-rfp-tender-cost-modeling-bid-strategy`,slug:`bd-central-contract-market-rfp-tender-cost-modeling-bid-strategy`,title:`[BD 심화 4] 중앙계약시장 · 글로벌 입찰(RFP/Tender) 원가 모델링 & 투찰 전략 체험실`,subtitle:`CapEx·OpEx·LCOS 원가 모델로 손익분기·목표 IRR 투찰가를 구하고, 가격·비가격 평가와 낙찰 확률·기대 NPV 로 승자의 저주를 피하는 투찰 전략과 입찰 거버넌스를 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🎯`,tags:[`중앙계약시장`,`LCOS·투찰가`,`승자의 저주`],href:`/labs/bd-central-contract-market-rfp-tender-cost-modeling-bid-strategy.html`},{id:`si-bess-equipment-interface-power-control-comm-flow`,slug:`si-bess-equipment-interface-power-control-comm-flow`,title:`[시스템 통합(SI) 핵심] 주요 기자재 간 연계 구조 · 전력/제어/통신 흐름 & SI 인터페이스 통합 체험실`,subtitle:`EMS·PPC·PCS·BMS·변압기·VCB/IED·POI·소방·열관리·소내전원 사이의 전력·하드와이어드·통신 3계층 흐름과 End-to-End 응답지연, 부호 규약·시각 동기·Fail-Safe 결선 결함, 인터페이스 매트릭스를 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`🧩`,tags:[`SI 인터페이스`,`End-to-End 응답지연`,`Hardwired vs 통신`],href:`/labs/si-bess-equipment-interface-power-control-comm-flow.html`},{id:`basic-active-reactive-apparent-power-pf-beer-mug`,slug:`basic-active-reactive-apparent-power-pf-beer-mug`,title:`[초급 10] 유효·무효·피상전력(P · Q · S) & 역률(Power Factor) 직관 체험실`,subtitle:`맥주잔 비유와 전력 삼각형, 전압·전류 위상차 파형·순시전력·페이저(ELI/ICE), 콘덴서 역률 개선 용량 계산과 한전 역률요금 할인·할증, 콘덴서 점검 LOTO 를 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🍺`,tags:[`P·Q·S 전력 삼각형`,`역률 개선 콘덴서`,`한전 역률요금`],href:`/labs/basic-active-reactive-apparent-power-pf-beer-mug.html`},{id:`basic-battery-lfp-ncm-series-parallel-cell-balancing`,slug:`basic-battery-lfp-ncm-series-parallel-cell-balancing`,title:`[초급 11] 배터리 기초(LFP vs NCM) · 직병렬 결선(S/P) & 셀 밸런싱 체험실`,subtitle:`LFP·NCM 셀 화학과 SOC-OCV 곡선, C-rate 와 내부저항 발열, 셀→모듈→랙 직병렬(416S·1500 V) 스케일업, 나무통 효과와 패시브·액티브 셀 밸런싱, MSD·절연공구·LOTO 를 체험합니다.`,category:`BESS·PCS`,difficulty:`입문`,icon:`🔋`,tags:[`LFP vs NCM`,`직병렬 S/P`,`셀 밸런싱`],href:`/labs/basic-battery-lfp-ncm-series-parallel-cell-balancing.html`},{id:`basic-single-three-phase-kw-kwh-peak-demand-charge`,slug:`basic-single-three-phase-kw-kwh-peak-demand-charge`,title:`[초급 12] 단상 220V vs 3상 380V(Y/Δ) & 전력(kW) vs 전력량(kWh)·피크요금 체험실`,subtitle:`상전압 220 V × √3 = 선간전압 380 V, 같은 부하의 단상·3상 전류·전선 굵기·전압강하, kW 와 kWh 의 차이, 15분 최대수요전력과 요금적용전력·BESS 피크컷, 중성선 단선·역상 드릴을 체험합니다.`,category:`전력·계통`,difficulty:`입문`,icon:`🏠`,tags:[`단상 vs 3상`,`kW vs kWh`,`15분 최대수요전력`],href:`/labs/basic-single-three-phase-kw-kwh-peak-demand-charge.html`},{id:`ct-pt-polarity-p1s1-open-delta-miswiring-troubleshooting`,slug:`ct-pt-polarity-p1s1-open-delta-miswiring-troubleshooting`,title:`[중급 11] CT·PT 극성(P1/S1), 결선(Y/Open-Δ) & 오결선 트러블슈팅 체험실`,subtitle:`CT 극성(P1/S1 감극성) 반전·상 교차·부담 초과가 전력량계와 방향계전기(67)를 어떻게 속이는지, PT Y-Y·V결선·GPT Open-Δ 의 1선 지락 3V₀ 와 64G, CT 2차 개방 vs PT 2차 단락·2점 접지 안전 드릴을 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`🎯`,tags:[`CT·PT 극성`,`GPT Open-Δ 3V₀`,`CT 개방 vs PT 단락`],href:`/labs/ct-pt-polarity-p1s1-open-delta-miswiring-troubleshooting.html`},{id:`capacitor-bank-series-reactor-6-13-inrush-discharge`,slug:`capacitor-bank-series-reactor-6-13-inrush-discharge`,title:`[중급 12] 전력용 커패시터(진상 콘덴서) · 직렬리액터(6%/13%) & 돌입전류 체험실`,subtitle:`진상 콘덴서 용량 산정, 직렬리액터 6%·7%·13% 의 동조 차수와 단자전압 상승, 계통과의 병렬 공진·고조파 과전류(1.30 pu), 다단 Back-to-Back 돌입전류와 방전코일 방전 곡선, 캔 팽창·접점 용착·잔류전하 감전 드릴을 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`⚡`,tags:[`직렬리액터 6%·13%`,`Back-to-Back 돌입전류`,`방전코일·잔류전하`],href:`/labs/capacitor-bank-series-reactor-6-13-inrush-discharge.html`},{id:`industrial-pid-tuning-plc-ladder-scan-cycle`,slug:`industrial-pid-tuning-plc-ladder-scan-cycle`,title:`[중급 13] 산업용 PID 제어(Kp · Ki · Kd 튜닝) & PLC 래더(Ladder) 로직 기초 체험실`,subtitle:`PCS·칠러·냉각펌프 플랜트를 Kp·Ki·Kd 로 실시간 튜닝하며 오버슈트·정정시간·적분 포화(Anti-Windup)를 보고, PLC 4단계 스캔 사이클과 IEC 61131-3 래더(자기유지·TON/TOF·CTU·CMP), 고속 펄스 누락, 4-20 mA 단선·Watchdog·Hardwired E-Stop 드릴을 체험합니다.`,category:`BESS·PCS`,difficulty:`중급`,icon:`🎛️`,tags:[`PID 튜닝·Anti-Windup`,`PLC 스캔 사이클`,`4-20 mA Live-Zero`],href:`/labs/industrial-pid-tuning-plc-ladder-scan-cycle.html`},{id:`hvdc-lcc-vs-vsc-mmc-offshore-wind-dc-grid-protection`,slug:`hvdc-lcc-vs-vsc-mmc-offshore-wind-dc-grid-protection`,title:`[고급 25] HVDC(LCC vs VSC-MMC) · 해상풍력 연계 & DC 그리드 보호 체험실`,subtitle:`해저케이블 충전전류로 생기는 HVAC 임계거리와 HVDC, LCC 와 VSC-MMC 의 계통강도(SCR)·무효전력·블랙스타트 차이, LCC 전류전환실패(소호각 γ) vs VSC-MMC FRT·DC Chopper·MMC 레벨별 THD, Hybrid DCCB 2 ms 차단·MOV 에너지와 해저케이블 잔류전하 안전을 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🌊`,tags:[`LCC vs VSC-MMC`,`해저케이블 충전전류`,`Hybrid DCCB`],href:`/labs/hvdc-lcc-vs-vsc-mmc-offshore-wind-dc-grid-protection.html`},{id:`black-start-gfm-bess-dead-grid-soft-energization-restoration`,slug:`black-start-gfm-bess-dead-grid-soft-energization-restoration`,title:`[고급 26] 블랙스타트(Black Start) · GFM BESS 무전압 자체기동 & 계통 복구 체험실`,subtitle:`GFM BESS 로 무전압(Dead Grid) 변압기를 가압할 때 잔류자속·자속 적분에 따른 돌입전류와 제2고조파, Hard vs Soft-Energization, 냉부하 투입(CLPU) 피더 순차 투입과 주파수(UFLS) 방어, ANSI 25 동기검정 재병입, 4대 블랙스타트 전원 비교와 NERC·ENTSO-E 계통 복구 기준을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`🌑`,tags:[`Soft-Energization`,`냉부하 투입(CLPU)`,`계통 복구 절차`],href:`/labs/black-start-gfm-bess-dead-grid-soft-energization-restoration.html`},{id:`ldes-pumped-hydro-vrfb-thermal-green-hydrogen-electrolysis`,slug:`ldes-pumped-hydro-vrfb-thermal-green-hydrogen-electrolysis`,title:`[고급 27] 장주기 저장(LDES: 양수·VRFB·열저장) & 그린수소(수전해) 계통 연계 체험실`,subtitle:`Li-ion·VRFB·양수·열저장·수소 5대 저장기술의 출력·에너지 분리와 지속시간별 LCOS 교차, ALK·PEM·SOEC 수전해의 재생에너지 추종·최소부하·H₂-in-O₂ 크로스오버, 6/12-Pulse·IGBT AFE 정류기 고조파(IEEE 519), N₂ 퍼지·방폭·황산 방유제 안전을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`⏳`,tags:[`LDES LCOS 교차점`,`수전해 ALK·PEM·SOEC`,`H₂-in-O₂ 크로스오버`],href:`/labs/ldes-pumped-hydro-vrfb-thermal-green-hydrogen-electrolysis.html`},{id:`bess-augmentation-overbuild-dc-ac-ltsa-asset-management`,slug:`bess-augmentation-overbuild-dc-ac-ltsa-asset-management`,title:`[고급 28] BESS 용량 보강(Augmentation: Overbuild vs DC/AC 증설) & LTSA 자산관리 체험실`,subtitle:`20년 달력+사이클 열화와 Knee-Point, Day-1 Overbuild·DC 증설·AC 증설의 할인 TCO(초기·보강·O&M·LD) 비교, 신·구 랙 DC 병렬 순환전류와 전류 쏠림·Pre-charge·DC-DC 분리, LTSA 가용률·RTE LD와 보증 운전범위, 활선 증설 SIMOPS 안전을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`📈`,tags:[`Overbuild vs DC/AC 증설 TCO`,`신·구 랙 순환전류`,`LTSA 보증·SIMOPS`],href:`/labs/bess-augmentation-overbuild-dc-ac-ltsa-asset-management.html`},{id:`epc-schedule-wbs-cpm-scurve-evm-long-lead-risk`,slug:`epc-schedule-wbs-cpm-scurve-evm-long-lead-risk`,title:`[EPC 실무 1] EPC 공정관리(WBS · Critical Path · S-Curve/EVM) & 장납기 리스크 체험실`,subtitle:`100 MW BESS + 154 kV 변전소 EPC 의 WBS 7개 작업으로 CPM 전진·후진 계산(ES·EF·LS·LF·여유공기)과 주공정·지체상금(LD)을, S-Curve·EVM(SPI·CPI·EAC·TCPI)과 Crashing·Fast-Tracking 만회 손익을, 공기 압박 속 Hold Point·작업중지권 병행 안전을 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`📅`,tags:[`CPM 주공정·여유공기`,`S-Curve·EVM`,`장납기·만회공정`],href:`/labs/epc-schedule-wbs-cpm-scurve-evm-long-lead-risk.html`},{id:`epc-roc-alarm-flood-isa18-2-soe-first-out-rca`,slug:`epc-roc-alarm-flood-isa18-2-soe-first-out-rca`,title:`[EPC 실무 2] 통합관제(ROC) 경보 홍수(Alarm Flood) 대응 & 근본원인분석(RCA) 체험실`,subtitle:`154 kV 전압강하·냉각 펌프 정지·OT 네트워크 루프·DC 지락 4가지 사고의 경보 홍수를 ISA-18.2(IEC 62682) 기준(10분당 10건 초과)으로 판정하고 우선순위·채터링·파생 억제·Shelving 합리화로 줄이며, 1 ms SOE 를 PTP 와 NTP 로 바꿔 First-Out(최초 유발점)을 찾고 5 Whys·CAPA 로 근본 원인을 정리하고, 원격 일괄 재투입 금지·Local/Remote 키·LOTO 병행 안전을 체험합니다.`,category:`EPC·시장`,difficulty:`심화`,icon:`🔍`,tags:[`ISA-18.2 경보 홍수·합리화`,`1 ms SOE First-Out`,`5 Whys RCA·CAPA`],href:`/labs/epc-roc-alarm-flood-isa18-2-soe-first-out-rca.html`},{id:`basic-insulation-megger-pi-dar-earth-resistance-3-pole-fall-of-potential`,slug:`basic-insulation-megger-pi-dar-earth-resistance-3-pole-fall-of-potential`,title:`[초급 13] 절연저항(Megger) · 접지저항(3극법) 측정 & PI/DAR 판정 체험실`,subtitle:`메거 가압 중 충전·흡수·누설 전류(I_C·I_A·I_G)가 R(t) 곡선을 만드는 원리와 Guard 단자의 표면 누설 우회, DAR(60 s/30 s)·PI(10분/1분)·20 °C 온도 환산 판정, KEC 저압 절연저항 기준표, 접지저항 3극 전위강하법의 약 62 % 지점과 52·62·72 % 평탄부 3점 검증, 활선 오접속·잔류전하 미방전·전자기판 미분리 사고를 막는 LOTO→검전→분리→측정→방전 절차를 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`🔌`,tags:[`PI·DAR 절연 판정`,`3극법 62 % 평탄부`,`시험 후 완전 방전`],href:`/labs/basic-insulation-megger-pi-dar-earth-resistance-3-pole-fall-of-potential.html`},{id:`basic-substation-hardware-busbar-insulator-gland-ip-ik-iso12944`,slug:`basic-substation-hardware-busbar-insulator-gland-ip-ik-iso12944`,title:`[초급 14] 변전소·BESS 필수 기구(부스바·애자·글랜드) & 외함 방호등급(IP/IK/C5) 체험실`,subtitle:`외함 방호등급 IP(분진·물)·IK(충격 E = m·g·h)와 ISO 12944 부식등급(C1~CX)·도막두께, 구리·알루미늄 부스바의 단면·무게와 Cu-Al 직결 갈바닉 부식·바이메탈 와셔, 애자 연면거리(L = Um × 비연면거리)와 오염등급, 단심 대전류 케이블 철제 글랜드 판의 와전류 과열과 비자성 판, 외함 개방 전 LOTO·검전·IP2X 를 체험합니다.`,category:`전기안전`,difficulty:`입문`,icon:`🏭`,tags:[`IP·IK·C5 외함 선정`,`Cu/Al 부스바·갈바닉`,`애자 연면거리·비자성 글랜드`],href:`/labs/basic-substation-hardware-busbar-insulator-gland-ip-ik-iso12944.html`},{id:`short-circuit-percent-impedance-base-mva-iec60909-breaker-rating`,slug:`short-circuit-percent-impedance-base-mva-iec60909-breaker-rating`,title:`[중급 14] 단락전류(Short-Circuit) & %임피던스(%Z) 손계산 기초 체험실`,subtitle:`계통·변압기·케이블 %Z 를 기준용량(Base MVA)으로 환산해 벡터로 더하고 3상 단락용량·대칭 단락전류(I_s)·비대칭 첨두전류(I_p = √2·κ·I_s)를 손으로 구하며, 차단기 I_cu·I_cs·I_cm·I_cw 정격 검증, 변압기 병렬 운전의 %Z 불일치 부하 편중과 Bus-Tie 투입 시 단락전류 약 2배 증가, 한류리액터·모선 분리·아크플래시 PPE 병행 안전을 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`⚡`,tags:[`%Z 기준용량 환산`,`I_s·I_p(IEC 60909)`,`차단기 I_cu·I_cm·병렬 %Z`],href:`/labs/short-circuit-percent-impedance-base-mva-iec60909-breaker-rating.html`},{id:`emergency-generator-edg-ats-transition-ups-vfi-peukert`,slug:`emergency-generator-edg-ats-transition-ups-vfi-peukert`,title:`[중급 15] 비상발전기(EDG) · ATS(자동절체) & UPS 무순단 전원 구성 체험실`,subtitle:`한전 정전 때 비상발전기 기동(NFPA 110 Type 10)과 ATS 의 Open·Delayed·Closed(CTTS) 절체 순단·모터 잔류전압, 연료 가동 시간, UPS 의 VFD·VI·VFI(IEC 62040-3) 순단과 ITIC, Static Bypass·수동 바이패스(MBS), Peukert·노화계수 배터리 백업 시간, 동기검정(25)·역전력(32) 인터록과 한전·EDG·UPS 3중 전원 LOTO 를 체험합니다.`,category:`전력·계통`,difficulty:`중급`,icon:`🔄`,tags:[`ATS Open·Delayed·Closed 절체`,`UPS VFI·VI·VFD·ITIC`,`Peukert 백업·3중 전원 LOTO`],href:`/labs/emergency-generator-edg-ats-transition-ups-vfi-peukert.html`},{id:`air-cooled-bess-hvac-heat-load-cmh-hot-cold-aisle`,slug:`air-cooled-bess-hvac-heat-load-cmh-hot-cold-aisle`,title:`[중급 16] 공랭식(Air-Cooled) BESS HVAC · 열부하 계산 & Hot/Cold Aisle 기류 체험실`,subtitle:`공랭식 BESS 컨테이너의 열수지(배터리 손실·벽체·일사·보조부하)로 냉방 열부하(kW·RT)와 필요 풍량(CMH = Q·3,600/(ρ·c_p·ΔT))을 손으로 구하고, 폭염 냉방능력 감소·N+1, Hot/Cold Aisle 차폐와 열기 재순환·필터 막힘 송풍기 운전점·말단 랙 과열, 급기 이슬점 마진, 화재 시 HVAC·댐퍼 차단과 오프가스 시 배기 환기의 구분, 팬 LOTO 를 체험합니다.`,category:`BESS·PCS`,difficulty:`중급`,icon:`🌡️`,tags:[`열부하 kW·RT·CMH`,`Hot/Cold Aisle·필터 막힘`,`화재 차단 vs 오프가스 배기`],href:`/labs/air-cooled-bess-hvac-heat-load-cmh-hot-cold-aisle.html`},{id:`weak-grid-pll-instability-ssci-impedance-nyquist-stability`,slug:`weak-grid-pll-instability-ssci-impedance-nyquist-stability`,title:`[고급 29] 약계통(Weak Grid) PLL 불안정 · 차동기 공진(SSCI) & 임피던스 안정도 체험실`,subtitle:`단락비(SCR)가 낮은 약계통에서 GFL 인버터의 PLL 위상 추종이 흔들리다 발산하는 과정과 GFM(VSM) 안정화, Q-V 전압지지, 직렬보상 선로의 전기적 공진(f_er = f₀·√k_c)과 인버터 차동기 음저항이 만드는 SSCI, Bode·Nyquist 임피던스 안정도와 가상저항 능동 댐핑, N-1 SCR 급락·다중 단지 상호간섭 드릴과 직렬커패시터 잔류전하·이중 LOTO 를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🌀`,tags:[`SCR·WSCR 약계통 PLL`,`SSCI 직렬보상 공진`,`Nyquist 임피던스 안정도`],href:`/labs/weak-grid-pll-instability-ssci-impedance-nyquist-stability.html`},{id:`next-gen-bess-topology-string-vs-central-pcs-2000v-dc-multi-gfm`,slug:`next-gen-bess-topology-string-vs-central-pcs-2000v-dc-multi-gfm`,title:`[고급 30] 차세대 BESS 토폴로지: String vs Central PCS · 2000V DC & 멀티 GFM 병렬 체험실`,subtitle:`랙별 독립 제어(String PCS)와 공통 DC 모선(Central PCS)의 배럴 효과·N-1 가용률·순환전류·MTTR 을 비교하고, 직류 1,500 V → 2,000 V 승압의 전류 −25 %·I²R −43.75 %와 저압 상한(직류 1,500 V) 밖 절연·고도 보정·BOS, 멀티 GFM 병렬의 가상임피던스 무효전력 분담, 2,000 V 이중 LOTO·Class 1 절연장갑 핫스왑을 체험합니다.`,category:`BESS·PCS`,difficulty:`심화`,icon:`🔋`,tags:[`String vs Central 배럴 효과`,`DC 2000V I²R −43.75 %`,`멀티 GFM 가상임피던스`],href:`/labs/next-gen-bess-topology-string-vs-central-pcs-2000v-dc-multi-gfm.html`},{id:`ferroresonance-breaker-trv-rrrv-restrike-neutral-grounding-ngr`,slug:`ferroresonance-breaker-trv-rrrv-restrike-neutral-grounding-ngr`,title:`[고급 31] 철공진(Ferroresonance) · 차단기 과도회복전압(TRV) & 중성점 접지(NGR) 심화 체험실`,subtitle:`단상 퓨즈 용단·2상 개방 때 무부하 변압기 철심 포화와 케이블 대지정전용량이 만드는 철공진(기본파·혼돈, Jump)과 오픈델타 감쇠 저항·3상 연동 차단, 차단기 과도회복전압(TRV u_c·RRRV, IEC 62271-100)과 근거리 고장·용량성 재점호·VCB 전류재단·RC 스너버, 직접·저저항·고저항(HRG)·소호리액터·비접지 중성점 접지의 지락전류·건전상 전위상승·간헐아크를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`⚡`,tags:[`철공진·오픈델타 감쇠`,`TRV·RRRV·재점호`,`NGR·HRG 중성점 접지`],href:`/labs/ferroresonance-breaker-trv-rrrv-restrike-neutral-grounding-ngr.html`},{id:`si-time-sync-gps-ptp-irig-b-holdover-prp-hsr`,slug:`si-time-sync-gps-ptp-irig-b-holdover-prp-hsr`,title:`[SI 심화 2] 고정밀 시각동기(GPS · IEEE 1588 PTP · IRIG-B) & 무순단 이중화(PRP/HSR) 체험실`,subtitle:`GNSS 그랜드마스터·PTP(투명·경계 클록, 경로 비대칭)·IRIG-B·NTP 의 시각 오차를 IEC 61850-5 T1~T5 등급과 60 Hz 위상오차(1 µs = 0.0216°)로 판정하고, GNSS 단선 홀드오버 드리프트(TCXO·OCXO·루비듐)·BMCA 그랜드마스터 절체·스푸핑에 따른 87L 오동작, PRP·HSR 0 ms 무손실 전환과 RSTP 비교, LAN A/B 교차 결선·비 PTP 스위치 혼입 드릴과 광케이블 정비 LOTO 를 체험합니다.`,category:`전력·계통`,difficulty:`심화`,icon:`🕒`,tags:[`PTP·IRIG-B·T1~T5 등급`,`Holdover·BMCA·스푸핑`,`PRP/HSR 0 ms 이중화`],href:`/labs/si-time-sync-gps-ptp-irig-b-holdover-prp-hsr.html`}],h=n(),g={입문:{bg:`rgba(16, 185, 129, 0.16)`,border:`rgba(52, 211, 153, 0.45)`,text:`#6EE7B7`},중급:{bg:`rgba(14, 165, 233, 0.16)`,border:`rgba(56, 189, 248, 0.45)`,text:`#7DD3FC`},심화:{bg:`rgba(249, 115, 22, 0.16)`,border:`rgba(251, 146, 60, 0.45)`,text:`#FDBA74`}},_={전기안전:{bg:`rgba(239, 68, 68, 0.14)`,border:`rgba(239, 68, 68, 0.35)`,text:`#FCA5A5`},전력·계통:{bg:`rgba(59, 130, 246, 0.14)`,border:`rgba(59, 130, 246, 0.35)`,text:`#93C5FD`},BESS·PCS:{bg:`rgba(16, 185, 129, 0.14)`,border:`rgba(16, 185, 129, 0.35)`,text:`#6EE7B7`},EPC·시장:{bg:`rgba(245, 158, 11, 0.14)`,border:`rgba(245, 158, 11, 0.35)`,text:`#FCD34D`}},v=r.div`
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
  background: ${i.colors.bgPrimary};

  @media (max-width: 768px) {
    height: auto;
    overflow-y: visible;
    overflow-x: clip;
    padding: 14px 12px 28px;
  }
`,y=r.header`
  margin-bottom: 24px;

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`,b=r.h1`
  font-size: 24px;
  font-weight: 800;
  color: ${i.colors.textPrimary};
  margin: 0 0 8px;
  letter-spacing: -0.3px;

  @media (max-width: 768px) {
    font-size: 19px;
    margin-bottom: 6px;
  }
`,x=r.p`
  font-size: 14px;
  color: ${i.colors.textSecondary};
  margin: 0;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 13px;
    line-height: 1.5;
  }
`,S=r.a`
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
  color: ${i.colors.textPrimary};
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
`,C=r.div`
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
`,w=r.div`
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
`,T=r.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-width: 0;

  @media (max-width: 768px) {
    flex: 1 1 100%;
  }
`,E=r.button`
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all ${i.transitions.fast};
  border: 1px solid ${({$active:e,$difficulty:t})=>e?t===`전체`?i.colors.brandHighlight:g[t].border:i.colors.border};
  background: ${({$active:e,$difficulty:t})=>e?t===`전체`?`rgba(59, 130, 246, 0.18)`:g[t].bg:i.colors.bgSecondary};
  color: ${({$active:e,$difficulty:t})=>e?t===`전체`?i.colors.textPrimary:g[t].text:i.colors.textSecondary};

  &:hover {
    border-color: ${i.colors.brandHighlight};
    color: ${i.colors.textPrimary};
  }

  @media (max-width: 768px) {
    min-height: 36px;
    padding: 6px 11px;
  }
`,D=r.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: flex-end;
  }
`,O=r.label`
  font-size: 12px;
  font-weight: 600;
  color: ${i.colors.textSecondary};
  white-space: nowrap;
`,k=r.select`
  padding: 7px 12px;
  border-radius: ${i.radii.md};
  border: 1px solid ${i.colors.border};
  background: ${i.colors.bgSecondary};
  color: ${i.colors.textPrimary};
  font-size: 12px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  min-height: 36px;
  max-width: 100%;
  transition: border-color ${i.transitions.fast};

  &:hover,
  &:focus {
    outline: none;
    border-color: ${i.colors.brandHighlight};
  }
`,A=r.div`
  max-width: 1280px;
  padding: 36px 20px;
  border-radius: ${i.radii.lg};
  background: ${i.colors.bgSecondary};
  border: 1px dashed ${i.colors.border};
  text-align: center;
  color: ${i.colors.textSecondary};
  font-size: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`,j=r.button`
  padding: 8px 14px;
  border-radius: ${i.radii.md};
  border: 1px solid ${i.colors.brandHighlight};
  background: rgba(59, 130, 246, 0.16);
  color: ${i.colors.textPrimary};
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
`,M=r.button`
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  transition: all ${i.transitions.fast};
  border: 1px solid ${({$active:e})=>e?i.colors.brandHighlight:i.colors.border};
  background: ${({$active:e})=>e?`rgba(59, 130, 246, 0.18)`:i.colors.bgSecondary};
  color: ${({$active:e})=>e?i.colors.textPrimary:i.colors.textSecondary};
  white-space: nowrap;
  flex-shrink: 0;

  &:hover {
    border-color: ${i.colors.brandHighlight};
    color: ${i.colors.textPrimary};
  }

  @media (max-width: 768px) {
    min-height: 40px;
    padding: 8px 14px;
  }
`,N=r.div`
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
`,P=r.article`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  min-width: 0;
  max-width: 100%;
  padding: 20px;
  border-radius: ${i.radii.lg};
  background: ${i.colors.bgSecondary};
  border: 1px solid ${i.colors.border};
  transition: border-color ${i.transitions.fast}, transform ${i.transitions.fast};

  &:hover {
    border-color: ${i.colors.borderActive};
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    padding: 16px 14px;
    gap: 12px;
  }
`,F=r.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`,I=r.div`
  width: 40px;
  height: 40px;
  border-radius: ${i.radii.md};
  background: rgba(59, 130, 246, 0.12);
  border: 1px solid rgba(59, 130, 246, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
`,L=r.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
`,R=r.span`
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2px;
  white-space: nowrap;
  flex-shrink: 0;
  background: ${({$category:e})=>_[e].bg};
  border: 1px solid ${({$category:e})=>_[e].border};
  color: ${({$category:e})=>_[e].text};
`,z=r.span`
  display: inline-flex;
  align-items: center;
  padding: 4px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2px;
  white-space: nowrap;
  flex-shrink: 0;
  background: ${({$difficulty:e})=>g[e].bg};
  border: 1px solid ${({$difficulty:e})=>g[e].border};
  color: ${({$difficulty:e})=>g[e].text};
`,B=r.h2`
  font-size: 16px;
  font-weight: 700;
  color: ${i.colors.textPrimary};
  margin: 12px 0 8px;
  line-height: 1.4;
  overflow-wrap: anywhere;
  word-break: break-word;
`,V=r.p`
  font-size: 13px;
  color: ${i.colors.textSecondary};
  margin: 0;
  line-height: 1.6;
  overflow-wrap: anywhere;
  word-break: break-word;
`,H=r.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
`,U=r.span`
  padding: 3px 8px;
  border-radius: ${i.radii.sm};
  font-size: 11px;
  color: ${i.colors.textSecondary};
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
`,W=r.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
`,G=r.button`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 40px;
  padding: 10px 14px;
  border-radius: ${i.radii.md};
  border: none;
  background: ${i.colors.brandHighlight};
  color: #FFFFFF;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: background ${i.transitions.fast};

  &:hover {
    background: #2563EB;
  }
`,K=r.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 40px;
  padding: 10px 14px;
  border-radius: ${i.radii.md};
  border: 1px solid ${i.colors.border};
  background: rgba(255, 255, 255, 0.03);
  color: ${i.colors.textSecondary};
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all ${i.transitions.fast};

  &:hover {
    border-color: ${i.colors.borderActive};
    color: ${i.colors.textPrimary};
    background: rgba(59, 130, 246, 0.1);
  }
`,q=r.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: calc(100vh - 80px);
  background: ${i.colors.bgPrimary};

  @media (max-width: 768px) {
    position: fixed;
    inset: 0;
    z-index: 1200;
    height: 100dvh;
    width: 100vw;
    min-height: 0;
    background: #070B14;
  }
`,J=r.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 20px;
  background: ${i.colors.bgSecondary};
  border-bottom: 1px solid ${i.colors.border};
  flex-wrap: wrap;
  flex-shrink: 0;

  @media (max-width: 768px) {
    min-height: 46px;
    padding: 6px 10px;
    gap: 8px;
    flex-wrap: nowrap;
  }
`,Y=r.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,X=r(R)`
  @media (max-width: 768px) {
    display: none;
  }
`,ie=r(z)`
  @media (max-width: 768px) {
    padding: 2px 7px;
    font-size: 10px;
  }
`,ae=r.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  padding: 8px 12px;
  border-radius: ${i.radii.md};
  border: 1px solid ${i.colors.border};
  background: rgba(255, 255, 255, 0.04);
  color: ${i.colors.textPrimary};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  white-space: nowrap;
  transition: all ${i.transitions.fast};

  &:hover {
    border-color: ${i.colors.brandHighlight};
    background: rgba(59, 130, 246, 0.12);
  }

  @media (max-width: 768px) {
    padding: 6px 10px;
    font-size: 12px;
  }
`,oe=r(K)`
  @media (max-width: 768px) {
    min-height: 34px;
    padding: 6px 9px;
    font-size: 12px;
  }
`,Z=r.span`
  @media (max-width: 768px) {
    display: none;
  }
`,se=r.div`
  font-size: 14px;
  font-weight: 700;
  color: ${i.colors.textPrimary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,ce=r.iframe`
  flex: 1;
  min-height: 0;
  width: 100%;
  height: 100%;
  border: none;
  background: #0B1120;

  @media (min-width: 769px) {
    min-height: calc(100vh - 140px);
  }
`;function Q(){let[e,t]=(0,l.useState)(`전체`),[n,r]=(0,l.useState)(`전체`),[i,a]=(0,l.useState)(`default`),[u,g]=(0,l.useState)(null);(0,l.useEffect)(()=>{if(!u)return;let e=document.body.style.overflow,t=document.documentElement.style.overflow;return document.body.style.overflow=`hidden`,document.documentElement.style.overflow=`hidden`,()=>{document.body.style.overflow=e,document.documentElement.style.overflow=t}},[u]);let _=(0,l.useMemo)(()=>{let e={전기안전:0,전력·계통:0,BESS·PCS:0,EPC·시장:0};for(let t of m)e[t.category]+=1;return e},[]),Q=(0,l.useMemo)(()=>f(m,e),[e]),$=(0,l.useMemo)(()=>re(m,{category:e,difficulty:n,sort:i}),[e,n,i]);return u?(0,h.jsxs)(q,{children:[(0,h.jsxs)(J,{children:[(0,h.jsxs)(Y,{children:[(0,h.jsxs)(ae,{type:`button`,onClick:()=>g(null),children:[(0,h.jsx)(o,{size:15}),`목록`]}),(0,h.jsx)(X,{$category:u.category,children:u.category}),(0,h.jsx)(ie,{$difficulty:u.difficulty,"aria-label":`난이도 ${u.difficulty}`,children:u.difficulty}),(0,h.jsxs)(se,{title:u.title,children:[u.icon,` `,u.title]})]}),(0,h.jsxs)(oe,{href:u.href,target:`_blank`,rel:`noopener noreferrer`,children:[(0,h.jsx)(s,{size:14}),(0,h.jsx)(Z,{children:`전체화면(`}),`새 창`,(0,h.jsx)(Z,{children:`)`})]})]}),(0,h.jsx)(ce,{src:u.href,title:u.title})]}):(0,h.jsxs)(v,{children:[(0,h.jsxs)(y,{children:[(0,h.jsx)(b,{children:`🎓 BESS 인터랙티브 체험 교육실`}),(0,h.jsxs)(x,{children:[`전기안전·전력계통·BESS PCS·EPC 및 글로벌 Grid Code 핵심 원리를 직접 조작하며 학습하는 `,m.length,`종 인터랙티브 시뮬레이터입니다.`]}),(0,h.jsxs)(S,{href:p.href,target:`_blank`,rel:`noopener noreferrer`,title:p.description,"data-testid":`curriculum-hub-link`,children:[(0,h.jsx)(c,{size:16,"aria-hidden":`true`}),p.label,(0,h.jsx)(s,{size:13,"aria-hidden":`true`})]})]}),(0,h.jsxs)(C,{role:`tablist`,"aria-label":`체험 교육실 카테고리 필터`,children:[(0,h.jsxs)(M,{type:`button`,role:`tab`,"aria-selected":e===`전체`,$active:e===`전체`,onClick:()=>t(`전체`),children:[`전체 (`,m.length,`)`]}),te.map(n=>(0,h.jsxs)(M,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:[n,` (`,_[n],`)`]},n))]}),(0,h.jsxs)(w,{children:[(0,h.jsx)(T,{role:`group`,"aria-label":`체험 교육실 난이도 필터`,children:[`전체`,...ne].map(e=>(0,h.jsx)(E,{type:`button`,"aria-pressed":n===e,$active:n===e,$difficulty:e,onClick:()=>r(e),children:e===`전체`?`난이도 전체 (${Q.전체})`:`${e} (${Q[e]})`},e))}),(0,h.jsxs)(D,{children:[(0,h.jsx)(O,{htmlFor:`education-labs-sort`,children:`정렬`}),(0,h.jsx)(k,{id:`education-labs-sort`,"aria-label":`난이도 정렬 선택`,value:i,onChange:e=>a(e.target.value),children:d.map(e=>(0,h.jsx)(`option`,{value:e.value,children:e.label},e.value))})]})]}),$.length===0?(0,h.jsxs)(A,{children:[(0,h.jsx)(`span`,{children:`선택한 카테고리·난이도 조건에 해당하는 체험 교육실이 없습니다.`}),(0,h.jsx)(j,{type:`button`,onClick:()=>{t(`전체`),r(`전체`)},children:`필터 초기화`})]}):(0,h.jsx)(N,{children:$.map(e=>(0,h.jsxs)(P,{children:[(0,h.jsxs)(`div`,{children:[(0,h.jsxs)(F,{children:[(0,h.jsx)(I,{"aria-hidden":`true`,children:e.icon}),(0,h.jsxs)(L,{children:[(0,h.jsx)(R,{$category:e.category,children:e.category}),(0,h.jsx)(z,{$difficulty:e.difficulty,"aria-label":`난이도 ${e.difficulty}`,children:e.difficulty})]})]}),(0,h.jsx)(B,{children:e.title}),(0,h.jsx)(V,{children:e.subtitle}),(0,h.jsx)(H,{children:e.tags.map(e=>(0,h.jsxs)(U,{children:[`#`,e]},e))})]}),(0,h.jsxs)(W,{children:[(0,h.jsxs)(G,{type:`button`,onClick:()=>g(e),children:[(0,h.jsx)(ee,{size:14}),`체험 시작`]}),(0,h.jsxs)(K,{href:e.href,target:`_blank`,rel:`noopener noreferrer`,children:[(0,h.jsx)(s,{size:14}),`새 창`]})]})]},e.id))})]})}export{Q as default};