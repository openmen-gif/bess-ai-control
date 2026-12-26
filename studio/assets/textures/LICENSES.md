# 사진 질감 출처와 라이선스

기준일 2026-12-22. 아래 원본은 모두 CC0 1.0(출처 표시 의무 없음, 상업 이용·재배포 가능)이에요. 라이선스 안내 쪽을 직접 확인했어요.

- Poly Haven: <https://polyhaven.com/license>
- ambientCG: <https://docs.ambientcg.com/license/>

원본은 저장소에 넣지 않아요. 아래 주소에서 받아 `python scripts/studio_cc0_textures.py <원본 폴더>`를 돌리면 같은 결과가 나와요. 해시가 다르면 멈춰요.

| 만든 파일(폰용은 이름 끝 `_m`) | 원본 | 쓰임 |
|---|---|---|
| cc0_gravel, cc0_gravel_nrm | [gravel_floor_02](https://polyhaven.com/a/gravel_floor_02) (Poly Haven) | 자갈 색·요철 |
| cc0_concrete, cc0_concrete_nrm | [concrete_wall_008](https://polyhaven.com/a/concrete_wall_008) (Poly Haven) | 콘크리트 색·요철 |
| cc0_asphalt, cc0_asphalt_nrm | [clean_asphalt](https://polyhaven.com/a/clean_asphalt) (Poly Haven) | 아스팔트 색·요철 |
| cc0_paint_rough | [blue_metal_plate](https://polyhaven.com/a/blue_metal_plate) (Poly Haven) | 도장면 거칠기(색은 안 씀) |
| cc0_galv_rough | [Metal032](https://ambientcg.com/view?id=Metal032) (ambientCG) | 아연도금 거칠기(색은 안 씀) |
| cc0_grass, cc0_grass_nrm | [Grass004](https://ambientcg.com/view?id=Grass004) (ambientCG) | 잔디 색·요철 |
| cc0_redsoil, cc0_redsoil_nrm | [dirt_floor](https://polyhaven.com/a/dirt_floor) (Poly Haven) | 붉은 흙 색·요철 |

가공: PC 1,024 px(아연도금 512), 폰 512 px(아연도금 256, 아스팔트 320) webp. 아스팔트는 줄이면서 지워진 골재 알갱이의 명암과 요철을 되살렸어요. 색은 원래 쓰던 질감의 평균 색에 맞추고, 거칠기는 평균과 대비를 조정했어요.

| 받은 파일 | 크기(B) | SHA-256 | 주소 |
|---|---|---|---|
| gravel_floor_02_diff_2k.jpg | 4,698,557 | `27c8953655dd2f289106106bb2c2c4845f77152bf1621b3d7091bd43b5083ffc` | <https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/gravel_floor_02/gravel_floor_02_diff_2k.jpg> |
| gravel_floor_02_nor_gl_2k.jpg | 5,894,173 | `90f2f22016142f5ad725f8fc5540d8c9ad347db233b7540e2ab33f25ba9298e4` | <https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/gravel_floor_02/gravel_floor_02_nor_gl_2k.jpg> |
| concrete_wall_008_diff_2k.jpg | 2,666,189 | `a3eb7b24c5cf6f113ec9b3be8ab1715360ef3cbf4b1699979414e44341f54846` | <https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/concrete_wall_008/concrete_wall_008_diff_2k.jpg> |
| concrete_wall_008_nor_gl_2k.jpg | 2,342,650 | `58ce9b818772d37fe16e1154ea0278f3ab423ed34073357e786ef44f9ceef052` | <https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/concrete_wall_008/concrete_wall_008_nor_gl_2k.jpg> |
| clean_asphalt_diff_2k.jpg | 3,314,999 | `9d58f263b695c268e391aa39ea2f6b30ab9f36d279715cc78593a4d43368039c` | <https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/clean_asphalt/clean_asphalt_diff_2k.jpg> |
| clean_asphalt_nor_gl_2k.jpg | 3,923,727 | `ee6e217a75851a73ab0ce54501e787b63707e0cf8dfd7293989adf7d3e325162` | <https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/clean_asphalt/clean_asphalt_nor_gl_2k.jpg> |
| blue_metal_plate_rough_2k.jpg | 1,588,770 | `dd1726d8217fe4f6c3947cb20700d51774a0773e9abaeb4120769c8f6fce1d69` | <https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/blue_metal_plate/blue_metal_plate_rough_2k.jpg> |
| Metal032_1K-JPG.zip | 3,650,556 | `9e4f363905a647958c273154fa125d2a6440892d0e583f9b3af24bb08b5afc3c` | <https://ambientcg.com/get?file=Metal032_1K-JPG.zip> |
| Grass004_1K-JPG.zip | 11,003,149 | `4b63495f459db8481f4d5144e4e9069345c81cf898cc71f2216f5dd3bb344469` | <https://ambientcg.com/get?file=Grass004_1K-JPG.zip> |
| dirt_floor_diff_2k.jpg | 3,944,426 | `1afaf974bc016e5019f48f6590a53e3e3730f48ae2eb5a1717519ad89038f661` | <https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/dirt_floor/dirt_floor_diff_2k.jpg> |
| dirt_floor_nor_gl_2k.jpg | 4,977,831 | `da70ddc5c7d53d905d842ec189afbf7e2a7da84f281e94041346829b65f29786` | <https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/dirt_floor/dirt_floor_nor_gl_2k.jpg> |

| 가공한 파일 | 크기(B) | SHA-256 |
|---|---|---|
| cc0_asphalt.webp | 179,828 | `243fa791a507839a62c3b67dea9e7529c19dce04c4241260e317ff511b6f7f5c` |
| cc0_asphalt_m.webp | 7,478 | `d2db34bf11e0bc0b76475e2c0fc53091a5ec797769b69fcbfac52d8d26e70a73` |
| cc0_asphalt_nrm.webp | 169,624 | `9cad0c1a45ac3593f660320499067d587c770ebfe80e0cf1c6e61569b697e54f` |
| cc0_asphalt_nrm_m.webp | 4,826 | `93bdf68a004abe0f3029de2489bc8b3eec1d61f3421873c54efb89e7659cd049` |
| cc0_concrete.webp | 69,706 | `ac934508813a833fc5a4a696460d0fb82de65fa91cc62ad5c51364ca44362e04` |
| cc0_concrete_m.webp | 11,382 | `a1513e9c3aa85474e94dce070217a54ae7251b239b82faa682d2a517127fcf51` |
| cc0_concrete_nrm.webp | 13,362 | `ac0165edb594b4124b2e68c7dd12c299a1c3a4aa90685fa87b0eb67dbce4b1d3` |
| cc0_concrete_nrm_m.webp | 1,580 | `43a19b2c5e983face098620f143cbadb91f221870b02d5fbd76f81180a0a5232` |
| cc0_galv_rough.webp | 24,332 | `b32f9792e642539cdfcaef5cec9a184cd31c52fd92b971c616aeccd9b04dea57` |
| cc0_galv_rough_m.webp | 2,710 | `ffef08eb932003c8d8b0821492eee82b66b5a20066ee4323bf10e93339ff78ce` |
| cc0_grass.webp | 277,164 | `2bcf5ac333dc4bae2aa30f450c9c5c832a9905765919bb0a69e80e9c85535cd4` |
| cc0_grass_m.webp | 81,340 | `218aeff9eb579cbae1d8c2f99a33b477f9409245aa79a0d11641675790347a1a` |
| cc0_grass_nrm.webp | 354,432 | `57b94c57b78fb9649b8be43eeeebd4e3268094b93f90153b35a553ad4221e135` |
| cc0_gravel.webp | 280,384 | `9402e8083b43cd750559273afb60643bb75c0b53c2e51a55e37641ee94b16321` |
| cc0_gravel_m.webp | 64,856 | `18c1741cff680e70ac2d23f50c007ac197724d1b364ed79fbe2bfe0b0961264a` |
| cc0_gravel_nrm.webp | 498,278 | `3355c55d813a537686a83e52ca2e49616512f179845d41e3964c313226c08bd9` |
| cc0_gravel_nrm_m.webp | 97,558 | `f6b1d3364bc35d9100d834349313b30043a7506f23056afd28052a410ed2f439` |
| cc0_paint_rough.webp | 9,726 | `5f940a9a989907b8ce441481aff39c64471294f2d3de22bc7ac7861ecb661482` |
| cc0_paint_rough_m.webp | 3,070 | `730d44ad50207baa6772302be14635f1e841983b038bd022d7ea66434c6c2934` |
| cc0_redsoil.webp | 87,882 | `db12ac75f5d13b321db106873d335d4962d313e0764362b481503f4c43bd54f8` |
| cc0_redsoil_m.webp | 17,644 | `27e180b1e269581047305d7e5ade1daa69911e66ee6bbd6e5f28fdea1f0ef4aa` |
| cc0_redsoil_nrm.webp | 270,594 | `99cc2184bf130a4f27bb6f85d5f7fef7104f7bf41b62bfc9f968061491bb79f7` |

이름이 `cc0_`로 시작하지 않는 그림(pbr_*, ibl_*, tree_foliage)은 이 작업 전부터 있던 자료예요. `studio-src/materials.js`와 `assets.js`의 주석에 만든 방법이 적혀 있어요.
