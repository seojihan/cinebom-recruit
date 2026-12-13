/* 씨네봄 회사 사이트 내용. 순서: [한국어, English, 日本語, 繁體中文]
   회사 소개 내용은 「씨네봄 회사 소개서」(2026년 12월)를 따릅니다.
   works 의 작품, 감독, 수상, 평점, 자료는 모두 화면 예시입니다. 첫 판매작이 정해지면 바꿉니다. */
window.CB_D = {

/* site-i18n.js 에 더하는 문구 */
t: {
  'card.new': ['NEW', 'NEW', 'NEW', 'NEW'],
  'pt.go': ['문의하기 →', 'Get in touch →', 'お問い合わせ →', '聯絡我們 →'],
  'sp.release': ['공개 상태', 'Release status', '公開状況', '公開狀態'],
  'rel.sale': ['미공개 · 영화제 첫 상영 가능', 'Unreleased · premiere status intact', '未公開・映画祭でのプレミア上映が可能', '未公開・可作影展首映'],
  'rel.open': ['씨네봄 상영관에서 공개', 'Released on Cinebom', 'シネボムで公開', '已於 Cinebom 公開'],
  'sp.eps': ['회차', 'Episodes', '話数', '集數'],
  'sp.genre': ['장르', 'Genre', 'ジャンル', '類型'],
  'sp.form': ['형식', 'Format', '形式', '形式'],
  'u.min': ['{n}분', '{n} min', '{n}分', '{n} 分鐘'],
  'u.series': ['{e}화 × {n}분', '{e} episodes × {n} min', '全{e}話 × {n}分', '{e} 集 × {n} 分鐘'],
  'u.nosub': ['필요 없음 (대사 없음)', 'Not needed (no dialogue)', '不要（台詞なし）', '不需要（無對白）'],
  'd.quotes': ['평론에서', 'From the reviews', '批評より', '影評摘錄'],
  'd.scoret': ['평론 80% + 끝까지 본 비율 20%', 'Reviews 80% + completion rate 20%', '批評80％＋完走率20％', '影評 80%＋完看率 20%'],
  'd.sample': ['이 작품과 수상·평점·자료는 화면 예시입니다.', 'This title and its awards, ratings and materials are samples.', 'この作品と受賞・評価・資料は画面サンプルです。', '本作品及其獎項、評分與資料皆為範例。'],
  'd.awsample': ['(예시)', '(sample)', '（サンプル）', '（範例）'],
  'd.noawards': ['아직 수상·초청 이력이 없습니다. 영화제 출품을 준비하고 있습니다.', 'No awards or selections yet. Festival submissions are being prepared.', '受賞・招待歴はまだありません。映画祭への出品を準備中です。', '目前尚無獲獎或入選紀錄，正在準備影展投件。'],
  'd.rnote': ['‘협의 중’은 다른 구매자와 이야기하고 있지만 아직 계약하지 않은 권리입니다.', '“In talks” means we are speaking with another buyer but nothing is signed.', '「交渉中」は他のバイヤーと協議中で、まだ契約していない権利です。', '「洽談中」表示正與其他買家洽談，但尚未簽約。'],
  'st.h1': ['시기', 'When', '時期', '時間'],
  'st.h2': ['내용', 'What', '内容', '內容'],
  'lb.title': ['스틸 크게 보기', 'Still viewer', 'スチール拡大表示', '劇照檢視'],
  'ft.top': ['맨 위로', 'Back to top', 'ページの先頭へ', '回到頂端'],
  'f.terrall': ['전 세계', 'Worldwide', '全世界', '全球']
},

/* 회사 정보 (회사 소개서 표 1-1) */
info: [
  [['상호', 'Name', '商号', '名稱'], ['씨네봄 (CINEBOM)', 'Cinebom (씨네봄)', 'シネボム（CINEBOM）', 'Cinebom（씨네봄）']],
  [['사업 형태', 'Business type', '事業形態', '組織型態'], ['개인사업자 · 2026년 12월 4일 개업, 12월 8일 사업자등록', 'Sole proprietorship · opened 4 December 2026, registered 8 December 2026', '個人事業者・2026年12月4日開業、12月8日事業者登録', '獨資事業・2026 年 12 月 4 日開業，12 月 8 日完成營業登記']],
  [['업종', 'Industry', '業種', '業別'], ['영상물 제공 서비스업, 포털 및 기타 인터넷 정보 매개 서비스업', 'Online video services; portal and other internet information services', '映像配信サービス業、ポータル・その他インターネット情報仲介サービス業', '影音內容提供服務業、入口網站及其他網路資訊仲介服務業']],
  [['운영 서비스', 'Services', '運営サービス', '營運服務'], ['씨네봄 상영관 (웹, PC·모바일), 씨네봄 회사·판권 사이트', 'Cinebom Screen (web, desktop and mobile) and this company and rights site', 'シネボム上映館（Web、PC・モバイル）、シネボム会社・ライツサイト', 'Cinebom 影院（網頁、電腦・手機）、Cinebom 公司與版權網站']],
  [['서비스 단계', 'Stage', 'サービス段階', '服務階段'], ['서비스 개발 완료, 2기 정식 감독·평론가 모집 중 (선발 후 공개)', 'Service built; recruiting our second cohort of directors and critics (opens after selection)', 'サービス開発完了、第2期公式監督・批評家を募集中（選考後に公開）', '服務開發完成，正在招募第二期正式導演與影評人（選拔後上線）']],
  [['상표', 'Trademark', '商標', '商標'], ['문자상표 「씨네봄」 제41류 출원 준비 중', 'Word mark “씨네봄” in Class 41, filing in preparation', '文字商標「씨네봄」第41類 出願準備中', '文字商標「씨네봄」第 41 類 申請準備中']],
  [['문의', 'Contact', 'お問い合わせ', '聯絡'], ['cinebom.official@gmail.com', 'cinebom.official@gmail.com', 'cinebom.official@gmail.com', 'cinebom.official@gmail.com']]
],

/* 핵심 가치 (표 1-2) */
values: [
  { t: ['평론 중심', 'Criticism first', '批評中心', '影評為本'],
    d: ['조회수와 추천 알고리즘보다, 작품을 본 평론가의 평론과 별점을 중심으로 작품을 추천하고 보여 줍니다.', 'We recommend and surface work mainly by the reviews and ratings of critics who have watched it, not by views or algorithms.', '再生数やおすすめアルゴリズムよりも、作品を観た批評家の批評と評価を中心に作品を紹介します。', '比起點閱數與推薦演算法，我們以看過作品的影評人所寫的影評與評分為主，推薦並呈現作品。'] },
  { t: ['창작자 권리 보호', 'Creators’ rights', 'クリエイターの権利保護', '保障創作者權利'],
    d: ['작품의 저작권은 감독에게 있습니다. 씨네봄은 계약으로 허락받은 범위 안에서만 작품을 쓰며, 작품을 AI 학습에 쓰지 않습니다.', 'Copyright stays with the director. We use a work only as far as the contract allows, and never for AI training.', '著作権は監督にあります。シネボムは契約で許諾された範囲でのみ作品を利用し、AIの学習には使いません。', '作品著作權屬於導演。Cinebom 只在合約授權的範圍內使用作品，也不會將作品用於 AI 訓練。'] },
  { t: ['무료 시청', 'Free to watch', '無料で視聴', '免費觀看'],
    d: ['관객은 모든 작품을 무료로 봅니다. 멤버십은 광고 없는 시청과 감독 자동 후원만 제공하며, 특정 작품의 시청 권한을 팔지 않습니다.', 'Every title is free. Membership only removes ads and supports directors automatically; we never sell access to a title.', '観客はすべての作品を無料で観られます。メンバーシップは広告なしの視聴と監督への自動応援のみで、特定作品の視聴権は販売しません。', '觀眾可免費觀看所有作品。會員只提供無廣告觀看與自動贊助導演，不販售特定作品的觀看權。'] },
  { t: ['투명한 정산', 'Transparent payouts', '透明な精算', '透明分潤'],
    d: ['수익 항목별 배분 비율을 계약서에 적고, 감독은 창작자 스튜디오에서 정산 내역을 언제든 확인합니다.', 'Every revenue share is written into the contract, and directors can check their statements in the studio at any time.', '収益項目ごとの配分率を契約書に明記し、監督はクリエイタースタジオでいつでも精算内容を確認できます。', '各項收益的分配比例皆寫入合約，導演可隨時在創作者工作室查看分潤明細。'] },
  { t: ['제작 방식 공개', 'Open about AI', '制作方法の表示', '公開製作方式'],
    d: ['작품마다 AI 사용 여부(AI 생성 / AI 일부 사용 / AI 미사용)를 표시해 관객에게 알립니다.', 'Every title is labelled AI-generated, partly AI or no AI, so audiences know how it was made.', '作品ごとにAIの使用有無（AI生成／AI一部使用／AI不使用）を表示します。', '每部作品都標示 AI 使用情形（AI 生成／部分使用 AI／未使用 AI），讓觀眾清楚知道。'] }
],

/* 사업 영역 (표 1-3) */
biz: [
  { t: ['플랫폼 운영', 'Platform', 'プラットフォーム運営', '平台營運'],
    d: ['도전관, 정식 작품관, 기획전을 운영하며 영화와 시리즈를 무료로 상영합니다.', 'We run the Challenge hall, Main hall and curated programmes, and stream films and series for free.', 'チャレンジ館、公式作品館、特集上映を運営し、映画とシリーズを無料で上映します。', '經營挑戰館、正式作品館與策展單元，免費放映電影與影集。'],
    r: ['광고, 멤버십', 'Ads, membership', '広告、メンバーシップ', '廣告、會員'] },
  { t: ['평론 심사', 'Critic review', '批評審査', '影評審查'],
    d: ['도전관 작품을 평론가가 끝까지 보고 별점과 평론을 씁니다. 평론이 3건 모이면 한꺼번에 공개합니다.', 'Critics watch Challenge hall entries in full and write ratings and reviews, published together once three are in.', 'チャレンジ館の作品を批評家が最後まで観て、評価と批評を書きます。批評が3件そろうと一斉に公開します。', '影評人完整看完挑戰館作品後撰寫評分與影評，累積三篇後一次公開。'],
    r: ['심사비', 'Review fees', '審査料', '審查費'] },
  { t: ['창작자 지원', 'Creator support', 'クリエイター支援', '創作者支援'],
    d: ['정식 감독을 선발해 서면 계약을 맺고, 홍보와 후원·수익 정산을 맡습니다.', 'We select official directors, sign written contracts, promote their work and handle sponsorship and payouts.', '公式監督を選考して書面契約を結び、宣伝と応援・収益の精算を担います。', '選拔正式導演並簽訂書面合約，負責宣傳、贊助與收益結算。'],
    r: ['후원 수수료', 'Sponsorship fee', '応援手数料', '贊助手續費'] },
  { t: ['판권·2차 사업', 'Rights and adaptations', 'ライツ・二次展開', '版權與衍生'],
    d: ['정식 감독 작품의 국내외 판권을 영업하고, 판매작의 영화제 출품 준비를 도우며, 리메이크·웹툰화를 연결합니다.', 'We license official directors’ work at home and abroad, help unreleased works prepare festival submissions, and broker remakes and webtoon adaptations.', '公式監督作品の国内外ライツを営業し、未公開作品の映画祭出品準備を手伝い、リメイクやウェブトゥーン化をつなぎます。', '在國內外推廣正式導演作品的版權，協助未公開作品準備影展投件，並媒合翻拍與網漫改編。'],
    r: ['판권 수수료', 'Rights commission', 'ライツ手数料', '版權佣金'] },
  { t: ['협찬·상품', 'Partnerships and goods', '協賛・グッズ', '贊助與周邊'],
    d: ['작품 속 PPL과 브랜드 제휴를 연결하고, 작품 캐릭터와 장면을 활용한 굿즈를 만듭니다.', 'We connect brands with product placement and partnerships, and make merchandise from characters and scenes.', '作品内のPPLやブランド提携をつなぎ、キャラクターや場面を使ったグッズを制作します。', '媒合作品中的置入行銷與品牌合作，並以角色與場景製作周邊商品。'],
    r: ['중개 수수료, 상품 수익', 'Brokerage, merchandise', '仲介手数料、グッズ収益', '仲介費、商品收入'] }
],

/* 상영 작품의 범위 (표 2-1) */
scope: [
  { k: ['형식', 'Format', '形式', '形式'],
    v: [['단편 영화', 'Short film', '短編映画', '短片'], ['장편 영화', 'Feature film', '長編映画', '長片'], ['시리즈 (요일 연재)', 'Series (weekly)', 'シリーズ（曜日連載）', '影集（每週定期更新）']] },
  { k: ['제작 방식', 'Method', '制作方法', '製作方式'],
    v: [['실사 촬영', 'Live action', '実写', '真人實拍'], ['2D·3D 애니메이션', '2D and 3D animation', '2D・3Dアニメーション', '2D・3D 動畫'], ['생성형 AI 활용', 'Generative AI', '生成AIの活用', '生成式 AI'], ['혼합', 'Mixed', 'ミックス', '混合']] },
  { k: ['콘텐츠 유형', 'Type', 'コンテンツの種類', '內容類型'],
    v: [['독립·단편 영화', 'Indie and short film', 'インディー・短編映画', '獨立電影・短片'], ['웹드라마·숏드라마', 'Web and short drama', 'ウェブドラマ・ショートドラマ', '網路劇・短劇'], ['애니메이션', 'Animation', 'アニメーション', '動畫'], ['다큐멘터리', 'Documentary', 'ドキュメンタリー', '紀錄片'], ['실험 영화', 'Experimental', '実験映画', '實驗電影'], ['온라인 창작자의 극영상', 'Online creators’ narrative video', 'オンラインクリエイターのドラマ映像', '網路創作者的劇情影像']] },
  { k: ['장르', 'Genre', 'ジャンル', '類型'],
    v: [['드라마', 'Drama', 'ドラマ', '劇情'], ['SF', 'Sci-fi', 'SF', '科幻'], ['스릴러', 'Thriller', 'スリラー', '驚悚'], ['코미디', 'Comedy', 'コメディ', '喜劇'], ['로맨스', 'Romance', 'ロマンス', '愛情'], ['판타지', 'Fantasy', 'ファンタジー', '奇幻'], ['공포', 'Horror', 'ホラー', '恐怖'], ['실험', 'Experimental', '実験', '實驗']] },
  { k: ['AI 사용 표시', 'AI label', 'AI使用表示', 'AI 使用標示'],
    v: [['AI 생성', 'AI-generated', 'AI生成', 'AI 生成'], ['AI 일부 사용', 'Partly AI', 'AI一部使用', '部分使用 AI'], ['AI 미사용', 'No AI', 'AI不使用', '未使用 AI']] },
  { k: ['관람 연령', 'Age rating', '鑑賞年齢', '觀賞年齡'],
    v: [['전체', 'All ages', '全年齢', '普遍級'], ['12세', '12+', '12歳以上', '12 歲以上'], ['15세', '15+', '15歳以上', '15 歲以上']] }
],

/* 상영관 (3장) */
halls: [
  { tag: ['누구나', 'Open to all', 'どなたでも', '人人可上傳'], t: ['도전관', 'Challenge hall', 'チャレンジ館', '挑戰館'],
    d: ['회원 누구나 유튜브 링크로 작품을 올리는 열린 상영관입니다. 씨네봄 안의 유튜브 재생기로 상영합니다.', 'An open hall where any member posts work as a YouTube link, played in a YouTube player on Cinebom.', '会員なら誰でもYouTubeのリンクで作品を投稿できる開かれた上映館です。シネボム内のYouTubeプレーヤーで上映します。', '所有會員都能以 YouTube 連結上傳作品的開放影廳，在 Cinebom 內的 YouTube 播放器播放。'],
    p: [['순위 = 관객 별점 50% + 이번 주 클릭 30% + 끝까지 본 비율 20%', 'Ranking = audience rating 50% + clicks this week 30% + completion 20%', '順位＝観客評価50％＋今週のクリック30％＋完走率20％', '排名＝觀眾評分 50%＋本週點擊 30%＋完看率 20%'],
        ['평가가 적은 작품은 보통 값 쪽으로 보정합니다', 'Titles with few ratings are adjusted toward the average', '評価の少ない作品は平均値の方向へ補正します', '評分較少的作品會向平均值校正'],
        ['수익 정산 대상이 아닙니다', 'Not eligible for revenue payouts', '収益精算の対象外です', '不列入收益分潤']] },
  { tag: ['14일', '14 days', '14日間', '14 天'], t: ['평론가 심사', 'Critic review', '批評家審査', '影評人審查'],
    d: ['감독이 영상 파일을 올려 심사를 신청하면, 평론가가 14일 동안 작품을 끝까지 보고 별점과 평론을 씁니다.', 'Directors upload the film to apply; for 14 days critics watch it in full and write ratings and reviews.', '監督が映像ファイルをアップロードして申請すると、批評家が14日間で作品を最後まで観て評価と批評を書きます。', '導演上傳影片申請審查後，影評人會在 14 天內完整看完並撰寫評分與影評。'],
    p: [['감독마다 첫 작품 1편은 무료로 심사합니다', 'Each director’s first title is reviewed free', '監督ごとに最初の1作品は無料で審査します', '每位導演的第一部作品免費審查'],
        ['평론이 3건 모이면 점수와 글을 한꺼번에 공개합니다', 'Scores and reviews go public together once three are in', '批評が3件そろうと、点数と文章を一斉に公開します', '累積三篇影評後，分數與內容一次公開'],
        ['3.5점 이상 씨네봄 차트, 4.2점 이상 이번 주 선정작', '3.5+ enters the Cinebom Chart; 4.2+ can be Pick of the Week', '3.5点以上でシネボムチャート、4.2点以上で今週の選定作', '3.5 分以上進入 Cinebom 排行榜，4.2 分以上可獲選本週精選'],
        ['심사비 12,000~24,000원 (작품 길이 기준)', 'Review fee KRW 12,000–24,000 by running time', '審査料 12,000〜24,000ウォン（作品の長さ基準）', '審查費 12,000～24,000 韓元（依片長）']] },
  { tag: ['직접 상영', 'Hosted by us', '直接上映', '自家放映'], t: ['정식 작품관', 'Main hall', '公式作品館', '正式作品館'],
    d: ['씨네봄 저장소와 재생기로 직접 상영하는 공간입니다. 2기 정식 감독 선발과 함께 문을 엽니다.', 'Hosted on our own storage and player. It opens with the selection of our second cohort of directors.', 'シネボムのストレージとプレーヤーで直接上映する場です。第2期公式監督の選考とともにオープンします。', '以 Cinebom 自有儲存空間與播放器放映，將隨第二期正式導演選拔一同開幕。'],
    p: [['신작관, 씨네봄 차트, 이번 주 선정작', 'New releases, Cinebom Chart, Pick of the Week', '新作館、シネボムチャート、今週の選定作', '新作館、Cinebom 排行榜、本週精選'],
        ['정식 감독의 영화와 시리즈를 요일마다 연재합니다', 'Official directors’ films and weekly series', '公式監督の映画とシリーズを曜日ごとに連載', '每週固定更新正式導演的電影與影集'],
        ['멤버십·후원·광고 수익을 감독에게 정산합니다', 'Membership, sponsorship and ad income paid to directors', 'メンバーシップ・応援・広告収益を監督に精算', '會員、贊助與廣告收益分潤給導演']] },
  { tag: ['특별전', 'Programmes', '特集', '特映'], t: ['기획전', 'Curated programmes', '特集上映', '策展單元'],
    d: ['주제에 맞춰 정식 작품관의 단편을 묶어 이어 보는 상영 묶음입니다. 영화제의 특별전처럼 운영합니다.', 'Themed bundles of Main hall shorts that play back to back, run like a festival sidebar.', 'テーマに合わせて公式作品館の短編をまとめ、続けて観られる上映プログラムです。映画祭の特集上映のように運営します。', '依主題集結正式作品館的短片連續播放，就像影展的特別單元。'],
    p: [['큐레이터 글과 함께 구성하고, 감독이 동의한 작품만 넣습니다', 'Built with a curator’s note, only with the directors’ consent', 'キュレーターの文章とともに構成し、監督が同意した作品のみ入れます', '搭配策展人文字，只收錄導演同意的作品'],
        ['한 편이 끝나면 5초 뒤 다음 작품을 이어 재생합니다', 'The next title starts five seconds after one ends', '1本が終わると5秒後に次の作品を再生します', '一部結束 5 秒後自動播放下一部'],
        ['기획전에서 본 시간도 감독 정산에 넣습니다', 'Watch time in programmes counts toward payouts', '特集で視聴した時間も監督の精算に含めます', '在策展單元的觀看時間也列入導演分潤']] }
],

/* 함께하는 사람들 (표 2-2) */
people: [
  [['관객', 'Audiences', '観客', '觀眾'], ['작품 시청, 별점·한 줄 평, 감독·평론가 구독', 'Watch, rate, write one-line reviews, follow directors and critics', '作品の視聴、評価・ひとこと感想、監督・批評家のフォロー', '觀看作品、評分與短評、追蹤導演與影評人'], ['무료 시청, 평론으로 고르는 작품, 멤버십(선택)', 'Free viewing, picks guided by criticism, optional membership', '無料視聴、批評で選べる作品、メンバーシップ（任意）', '免費觀看、依影評挑選作品、會員（自由選擇）']],
  [['도전 감독', 'Challenge directors', 'チャレンジ監督', '挑戰導演'], ['도전관에 유튜브 링크로 출품, 평론가 심사 신청', 'Post work as a YouTube link and apply for critic review', 'チャレンジ館にYouTubeリンクで出品、批評家審査の申請', '以 YouTube 連結參加挑戰館、申請影評人審查'], ['관객 반응, 평론가 평가, 첫 작품 무료 심사', 'Audience feedback, critic ratings, a free first review', '観客の反応、批評家の評価、最初の作品の無料審査', '觀眾回饋、影評人評價、第一部作品免費審查']],
  [['정식 감독', 'Official directors', '公式監督', '正式導演'], ['정식 작품관 연재, 다른 작품의 평론 참여', 'Release in the Main hall and review other work', '公式作品館での連載、他作品の批評への参加', '在正式作品館連載、參與其他作品的影評'], ['직접 상영, 수익 정산, 홍보와 판권 영업 지원', 'Hosting, revenue payouts, promotion and rights sales', '直接上映、収益精算、宣伝とライツ営業の支援', '自家放映、收益分潤、宣傳與版權推廣']],
  [['평론가', 'Critics', '批評家', '影評人'], ['작품 심사와 평론 작성', 'Review work and write criticism', '作品の審査と批評の執筆', '審查作品並撰寫影評'], ['평론가 프로필과 구독자, 유료 심사 보수', 'A critic profile with followers, and pay for paid reviews', '批評家プロフィールとフォロワー、有料審査の報酬', '影評人個人頁面與追蹤者、付費審查酬勞']],
  [['구매자·파트너', 'Buyers and partners', 'バイヤー・パートナー', '買家與合作夥伴'], ['이 사이트에서 작품 검토, 판권·상영·협업 문의', 'Review titles here and inquire about rights, screenings and partnerships', 'このサイトで作品を検討し、ライツ・上映・協業を問い合わせ', '在本網站審閱作品，洽詢版權、放映與合作'], ['작품 목록과 소개서, 확인 후 시사 링크', 'Catalogue and one-sheets, screeners once verified', '作品リストと紹介資料、確認後の試写リンク', '作品目錄與介紹資料，確認後提供試映連結']]
],

/* 수익 구조 (표 7-1) */
revenue: [
  [['영상 광고', 'Video ads', '動画広告', '影片廣告'], ['정식 작품관 영상 앞과 회차 사이 광고. 도전관 유튜브 재생기에는 넣지 않습니다.', 'Before titles and between episodes in the Main hall. Never on Challenge hall YouTube players.', '公式作品館の本編前と各話の間の広告。チャレンジ館のYouTubeプレーヤーには入れません。', '正式作品館片頭與集數之間的廣告，不放在挑戰館的 YouTube 播放器。'], ['정식 감독 계약에서 정함', 'Set in each director contract', '公式監督契約で定める', '於正式導演合約中訂定']],
  [['배너 광고', 'Banner ads', 'バナー広告', '橫幅廣告'], ['사이트 화면의 배너', 'Banners on site pages', 'サイト画面のバナー', '網站頁面上的橫幅'], ['씨네봄 100%', 'Cinebom 100%', 'シネボム100％', 'Cinebom 100%']],
  [['멤버십', 'Membership', 'メンバーシップ', '會員'], ['월 7,900원 · 연 79,000원. 광고 없이 보기와 시청 시간만큼 감독 자동 후원', 'KRW 7,900 a month or 79,000 a year: no ads, and automatic support for directors by watch time', '月7,900ウォン・年79,000ウォン。広告なしの視聴と、視聴時間に応じた監督への自動応援', '每月 7,900 韓元・每年 79,000 韓元：無廣告觀看，並依觀看時間自動贊助導演'], ['70 : 30 (감독 몫은 시청 시간 비율로)', '70 : 30 (split among directors by watch time)', '70：30（監督分は視聴時間比で配分）', '70：30（導演分潤依觀看時間比例）']],
  [['직접 후원', 'Direct support', '直接応援', '直接贊助'], ['시청자가 감독에게 보내는 후원', 'Viewers support a director directly', '視聴者が監督に送る応援', '觀眾直接贊助導演'], ['90 : 10', '90 : 10', '90：10', '90：10']],
  [['평론 심사비', 'Review fees', '批評審査料', '影評審查費'], ['12,000~24,000원 (작품 길이 기준). 첫 작품 1편은 무료', 'KRW 12,000–24,000 by running time; first title free', '12,000〜24,000ウォン（作品の長さ基準）。最初の1作品は無料', '12,000～24,000 韓元（依片長），第一部作品免費'], ['평론가 50 : 씨네봄 50', 'Critics 50 : Cinebom 50', '批評家50：シネボム50', '影評人 50：Cinebom 50']],
  [['PPL·협찬·제휴', 'Placement and partnerships', 'PPL・協賛・提携', '置入・贊助・合作'], ['작품 속 협찬과 브랜드 제휴', 'Product placement and brand partnerships', '作品内の協賛とブランド提携', '作品中的贊助與品牌合作'], ['80 : 20', '80 : 20', '80：20', '80：20']],
  [['굿즈', 'Merchandise', 'グッズ', '周邊商品'], ['작품의 캐릭터·장면을 활용한 상품', 'Products using characters and scenes', '作品のキャラクターや場面を使った商品', '運用角色與場景的商品'], ['80 : 20 (판매 수익 기준)', '80 : 20 (of sales profit)', '80：20（販売収益基準）', '80：20（以銷售收益計）']],
  [['판권', 'Rights deals', 'ライツ', '版權'], ['국내외 판권 거래와 영화제 상영료', 'Licensing at home and abroad, and festival screening fees', '国内外のライツ取引と映画祭の上映料', '國內外版權交易與影展放映費'], ['70 : 30 · 90 : 10 · 50 : 50', '70 : 30 · 90 : 10 · 50 : 50', '70：30・90：10・50：50', '70：30・90：10・50：50']]
],
revNote2: ['판권 배분은 씨네봄이 찾은 거래 70 : 30, 감독이 찾은 거래 90 : 10, 함께 투자한 작품 50 : 50이며, 거래 비용을 뺀 금액으로 나눕니다.', 'Rights income splits 70 : 30 when Cinebom finds the deal, 90 : 10 when the director does, and 50 : 50 for co-funded works, after deal costs.', 'ライツ収益は、シネボムが見つけた取引で70：30、監督が見つけた取引で90：10、共同出資作品で50：50とし、取引費用を差し引いて分配します。', '版權收益：Cinebom 促成的交易 70：30，導演自行促成 90：10，共同投資作品 50：50，皆扣除交易成本後分配。'],

/* 공개작·판매작 */
openList: [
  ['평론과 함께 정식 작품관에서 상영합니다', 'Streams in the Main hall alongside its reviews', '批評とともに公式作品館で上映します', '與影評一同在正式作品館放映'],
  ['시청·후원 수익을 감독에게 정산합니다', 'Viewing and sponsorship income is paid to the director', '視聴・応援の収益を監督に精算します', '觀看與贊助收益分潤給導演'],
  ['감독이 동의하면 이 사이트에서 판권 문의도 받습니다', 'With the director’s consent, it is also open to rights inquiries here', '監督が同意すれば、このサイトでライツの問い合わせも受け付けます', '經導演同意，也可在本網站洽詢版權']
],
saleList: [
  ['큰 영화제는 첫 상영을 원하고, 공개되지 않은 작품이 판권 값도 높습니다', 'Major festivals want premieres, and unreleased titles command higher licence fees', '大きな映画祭はプレミア上映を求め、未公開作品のほうがライツの価値も高くなります', '大型影展重視首映，未公開作品的版權價值也更高'],
  ['그동안 예고편, 스틸, 포스터 같은 홍보 자료만 공개합니다', 'Only promotional material such as trailers, stills and posters is public', 'その間は予告編、スチール、ポスターなどの宣伝素材のみ公開します', '期間只公開預告片、劇照、海報等宣傳素材'],
  ['전편은 확인된 구매자와 영화제에 이름 워터마크가 들어간 시사 링크로만 보냅니다', 'Full screeners go only to verified buyers and festivals, watermarked with their name', '全編は確認済みのバイヤーと映画祭にのみ、名前入りの透かし付き試写リンクでお送りします', '完整影片只以浮水印標示姓名的試映連結，提供給確認過的買家與影展'],
  ['정식 감독이 작품 판권 계약을 맺은 작품만 판매작이 될 수 있습니다', 'Only official directors’ works with a signed rights agreement can be held back', '公式監督が作品ライツ契約を結んだ作品のみ、未公開作品になれます', '只有正式導演已簽訂作品版權合約的作品，才能列為未公開作品'],
  ['판권 판매 뒤 감독이 원하면 씨네봄 상영관에서 공개합니다', 'After rights sales, it is released on Cinebom whenever the director asks', 'ライツ販売のあと、監督が希望すればシネボム上映館で公開します', '版權售出後，導演提出要求即可在 Cinebom 影院公開']
],

/* 운영 원칙 (표 10-1) */
principles: [
  { t: ['저작권', 'Copyright', '著作権', '著作權'], d: ['저작권은 창작자에게 있습니다. 허락받은 범위에서만 쓰고, 권리 침해 신고가 오면 바로 게시를 멈춥니다.', 'Copyright stays with creators. We use work only as licensed and take it down at once when an infringement report comes in.', '著作権はクリエイターにあります。許諾された範囲でのみ利用し、権利侵害の申告があればすぐに掲載を止めます。', '著作權屬於創作者。我們只在授權範圍內使用，收到侵權檢舉會立即下架。'] },
  { t: ['작품별 계약', 'Deal by deal', '作品ごとの契約', '逐部簽約'], d: ['2차 권리를 한꺼번에 가져가는 조항을 두지 않고, 권리의 종류·지역·기간을 작품마다 정합니다.', 'No blanket grab of secondary rights. The type, territory and term are set for each work.', '二次的権利を一括で取得する条項は設けず、権利の種類・地域・期間を作品ごとに定めます。', '不設一次取得所有衍生權利的條款，權利種類、地區與期間逐部訂定。'] },
  { t: ['음악 권리', 'Music rights', '音楽の権利', '音樂權利'], d: ['정식 작품과 판매작은 곡마다 싱크·마스터 권리를 확인하고 큐시트를 갖춥니다.', 'For official and unreleased works, sync and master rights are cleared track by track, with a cue sheet.', '公式作品と未公開作品は、曲ごとにシンク・マスター権を確認し、キューシートをそろえます。', '正式作品與未公開作品逐首確認同步權與母帶權，並備妥配樂清單。'] },
  { t: ['AI 사용 표시', 'AI disclosure', 'AI使用の表示', 'AI 使用標示'], d: ['모든 작품에 AI 사용 여부를 표시하고, 사용한 AI 도구와 상업적 이용 조건, 사람이 만든 부분의 기록을 남깁니다.', 'Every title shows its AI use, and we keep records of the tools, their commercial terms and the human-made parts.', 'すべての作品にAIの使用有無を表示し、使用したAIツールと商用条件、人が制作した部分の記録を残します。', '所有作品皆標示 AI 使用情形，並保存所用 AI 工具、商業使用條件與人為創作部分的紀錄。'] },
  { t: ['무료 시청', 'Free viewing', '無料視聴', '免費觀看'], d: ['결제를 조건으로 공개하는 작품을 두지 않습니다. 국내 유료 VOD로 공급하는 작품은 등급분류를 받습니다.', 'No title is ever behind a paywall. Works supplied to paid VOD in Korea go through age classification.', '決済を条件に公開する作品は置きません。韓国内の有料VODに供給する作品は等級審査を受けます。', '沒有任何作品以付費為觀看條件。供應給韓國付費 VOD 的作品會接受分級審查。'] },
  { t: ['광고 표시', 'Ad disclosure', '広告の表示', '廣告標示'], d: ['PPL·협찬은 영상 시작과 끝에 표시하고, AI 가상인물이 상품을 추천하면 ‘광고’와 ‘가상인물’을 함께 표시합니다.', 'Placement is disclosed at the start and end, and AI virtual people endorsing products are labelled “ad” and “virtual person”.', 'PPL・協賛は映像の冒頭と最後に表示し、AIの仮想人物が商品を紹介する場合は「広告」と「仮想人物」をあわせて表示します。', '置入與贊助於片頭片尾標示；AI 虛擬人物推薦商品時，同時標示「廣告」與「虛擬人物」。'] },
  { t: ['판매작 보안', 'Screener security', '試写の管理', '試映保密'], d: ['시사 링크는 확인한 사람에게만 사람마다 다른 링크·비밀번호·기한으로 열고, 화면에 이름 워터마크를 넣습니다.', 'Screeners open only for verified viewers, each with their own link, password and expiry, and a name watermark on screen.', '試写リンクは確認した方にのみ、個別のリンク・パスワード・期限で開き、画面に名前の透かしを入れます。', '試映連結只開放給確認過的人，每人有專屬連結、密碼與期限，並在畫面加上姓名浮水印。'] },
  { t: ['청소년 보호', 'Youth protection', '青少年の保護', '保護青少年'], d: ['만 14세 이상 가입, 만 19세 미만 회원의 결제 제한, 청소년 관람불가 작품은 다루지 않습니다.', 'Members must be 14 or older, under-19s cannot make payments, and we do not carry adults-only titles.', '14歳以上で加入でき、19歳未満の会員は決済できません。成人向け作品は扱いません。', '年滿 14 歲才能加入，未滿 19 歲的會員不能付款，也不收錄限制級作品。'] }
],

/* 현황 (표 11-1) */
statusNow: [
  [['서비스 개발', 'Service', 'サービス開発', '服務開發'], ['도전관, 평론가 심사, 정식 작품관, 기획전, 창작자 스튜디오, 멤버십·후원, 운영 관리 기능 개발 완료', 'Challenge hall, critic review, Main hall, programmes, creator studio, membership and support, and admin tools are built', 'チャレンジ館、批評家審査、公式作品館、特集上映、クリエイタースタジオ、メンバーシップ・応援、運営管理の機能を開発済み', '挑戰館、影評人審查、正式作品館、策展單元、創作者工作室、會員與贊助、營運管理功能皆已開發完成']],
  [['공개 상태', 'Status', '公開状況', '公開狀態'], ['비공개 운영 중. 2기 선발 후 상영관을 엽니다', 'Running privately; the screen opens after the second cohort is selected', '非公開で運営中。第2期の選考後に上映館をオープンします', '目前非公開營運，第二期選拔後開放影院']],
  [['모집', 'Recruiting', '募集', '招募'], ['2기 정식 감독·평론가 상시 모집 중', 'Second cohort of directors and critics, open year-round', '第2期公式監督・批評家を随時募集中', '第二期正式導演與影評人常態招募中']],
  [['사업자', 'Company', '事業者', '公司'], ['2026년 12월 8일 사업자등록 완료 (일반과세자)', 'Registered on 8 December 2026 (standard VAT taxpayer)', '2026年12月8日 事業者登録完了（一般課税者）', '2026 年 12 月 8 日完成營業登記（一般課稅）']],
  [['계약 체계', 'Contracts', '契約体系', '合約'], ['정식 감독 계약서, 작품 판권 계약서 초안 완료 (전문가 검토 예정)', 'Director agreement and per-title rights agreement drafted (legal review planned)', '公式監督契約書、作品ライツ契約書の草案完成（専門家の確認予定）', '正式導演合約與作品版權合約草案完成（將請專家審閱）']]
],
statusPlan: [
  [['2026년 12월', 'December 2026', '2026年12月', '2026 年 12 月'], ['사업자등록(완료), 상표 출원, 통신판매업 신고, 결제 가맹 신청', 'Company registration (done), trademark filing, e-commerce registration, payment setup', '事業者登録（完了）、商標出願、通信販売業の届出、決済加盟の申請', '營業登記（已完成）、商標申請、網路銷售業申報、金流簽約']],
  [['2027년 1월부터', 'From January 2027', '2027年1月から', '2027 年 1 月起'], ['영화제·창작자 행사 현장 모집, 2기 정식 감독·평론가 선발', 'Recruiting at festivals and creator events; selecting the second cohort', '映画祭・クリエイターイベントでの現地募集、第2期公式監督・批評家の選考', '於影展與創作者活動現場招募，選拔第二期正式導演與影評人']],
  [['2기 선발 후', 'After selection', '第2期の選考後', '選拔之後'], ['정식 감독 계약, 작품 구분(공개작·판매작), 서비스 공개, 정식 작품관 개관', 'Director contracts, sorting works into released and unreleased, launch, Main hall opening', '公式監督契約、作品区分（公開作・未公開作）、サービス公開、公式作品館オープン', '簽訂正式導演合約、作品分類（公開・未公開）、服務上線、正式作品館開幕']],
  [['개관 후', 'After opening', 'オープン後', '開幕之後'], ['첫 판매작 영화제 출품, 웰콘(WelCon) 마켓 등록, 첫 기획전, 해외 광고형 서비스·단편 채널 제안', 'First festival submissions, WelCon market listing, first programme, pitches to overseas AVOD and short-film channels', '最初の未公開作品の映画祭出品、WelConマーケット登録、最初の特集上映、海外の広告型サービス・短編チャンネルへの提案', '首批未公開作品投件影展、登錄 WelCon 平台、首個策展單元、向海外廣告型平台與短片頻道提案']],
  [['2027년 5월·12월경', 'Around May and December 2027', '2027年5月・12月ごろ', '2027 年 5 月・12 月前後'], ['부산 국제방송영상마켓(BCM), 아시아 TV 포럼·마켓(ATF) 참가 검토', 'Considering BCM (Busan) and ATF (Singapore)', '釜山国際放送映像マーケット（BCM）、アジアTVフォーラム＆マーケット（ATF）への参加を検討', '評估參加釜山國際廣播影視市場（BCM）與亞洲電視論壇暨市場展（ATF）']]
],

/* 협력 (표 12-1) */
partners: [
  { type: 'festival', t: ['영화제·상영 단체', 'Festivals and screening groups', '映画祭・上映団体', '影展與放映團體'], d: ['상영작을 씨네봄 평론가가 보고 소개하고, 일정을 함께 알리며, 씨네봄 판매작을 출품합니다.', 'Our critics review and introduce your line-up, we promote dates together, and we submit our unreleased works.', '上映作品をシネボムの批評家が観て紹介し、日程を共に告知し、シネボムの未公開作品を出品します。', '由 Cinebom 影評人觀看並介紹放映作品、共同宣傳檔期，並投件 Cinebom 的未公開作品。'] },
  { type: 'rights', t: ['국내외 유통사·바이어', 'Distributors and buyers', '国内外の配給会社・バイヤー', '國內外發行商與買家'], d: ['작품 목록과 작품 소개서를 드리고, 확인된 구매자에게 시사 링크를 보냅니다.', 'We share the catalogue and one-sheets, and send screeners to verified buyers.', '作品リストと紹介資料をお渡しし、確認済みのバイヤーに試写リンクをお送りします。', '提供作品目錄與介紹資料，並寄送試映連結給確認過的買家。'] },
  { type: 'ppl', t: ['기업·브랜드', 'Brands', '企業・ブランド', '企業與品牌'], d: ['정식 감독 작품의 PPL·협찬을 연결하고, 표시 의무를 지킵니다.', 'We connect brands with product placement in official directors’ work, with proper disclosure.', '公式監督作品のPPL・協賛をつなぎ、表示義務を守ります。', '媒合正式導演作品的置入與贊助，並遵守標示義務。'] },
  { type: 'etc', t: ['창작자 단체·교육기관', 'Creator groups and schools', 'クリエイター団体・教育機関', '創作者團體與學校'], d: ['졸업 작품과 단편의 도전관 출품과 평론가 심사를 안내합니다.', 'We help graduation films and shorts enter the Challenge hall and critic review.', '卒業制作や短編のチャレンジ館出品と批評家審査をご案内します。', '協助畢業製作與短片參加挑戰館及影評人審查。'] }
],

/* 판권 문의 순서 */
buy: [
  { t: ['작품 고르기', 'Pick a title', '作品を選ぶ', '挑選作品'], d: ['목록에서 관심 작품과 원하는 지역·이용 방식을 고릅니다.', 'Choose titles, territories and uses from the catalogue.', 'リストから作品と希望の地域・利用方法を選びます。', '從目錄挑選作品與想要的地區、使用方式。'] },
  { t: ['메일로 문의', 'Email us', 'メールで問い合わせ', '來信洽詢'], d: ['회사 정보와 함께 메일을 보내 주세요. 확인 후 작품 소개서를 보내 드립니다.', 'Send your company details by email and we will reply with the one-sheet.', '会社情報を添えてメールをお送りください。確認後、作品紹介資料をお送りします。', '請附上公司資訊來信，確認後寄上作品介紹資料。'] },
  { t: ['시사 링크', 'Screener', '試写リンク', '試映連結'], d: ['확인된 구매자에게 이름 워터마크와 기한이 있는 시사 링크를 보냅니다.', 'Verified buyers receive a time-limited screener watermarked with their name.', '確認済みのバイヤーに、名前入りの透かしと期限付きの試写リンクをお送りします。', '確認過的買家會收到附姓名浮水印、有期限的試映連結。'] },
  { t: ['감독 승인과 계약', 'Approval and contract', '監督の承認と契約', '導演同意與簽約'], d: ['조건을 협의하고 감독이 최종 승인하면 씨네봄 명의로 계약합니다.', 'Once terms are agreed and the director approves, Cinebom signs the licence.', '条件を協議し、監督が最終承認するとシネボム名義で契約します。', '條件談妥並經導演最終同意後，以 Cinebom 名義簽約。'] }
],

/* 공지사항 (새 글은 맨 위에 더하면 날짜순으로 정렬됩니다). go: 눌렀을 때 갈 곳 */
notices: [
  { d: '2026-12-13', c: 'company', go: '#about', t: ['공식 홈페이지를 기업 사이트로 새 단장했습니다', 'Our company website has been redesigned', '公式サイトを企業サイトとしてリニューアルしました', '官方網站已改版為企業網站'] },
  { d: '2026-12-10', c: 'market', go: '#works', t: ['판권 마켓의 작품은 지금 모두 화면 예시입니다', 'All Rights Market titles are currently samples', 'ライツマーケットの作品は現在すべてサンプルです', '版權市場目前的作品皆為範例'] },
  { d: '2026-12-08', c: 'company', go: '#about', t: ['사업자등록을 마쳤습니다 (일반과세자)', 'Cinebom is now a registered business', '事業者登録が完了しました（一般課税者）', '已完成營業登記（一般課稅）'] },
  { d: '2026-11-25', c: 'recruit', go: 'recruit.html', t: ['2기 정식 감독·평론가 모집을 시작합니다', 'Recruiting our second cohort of directors and critics', '第2期公式監督・批評家の募集を開始します', '第二期正式導演與影評人招募開始'] }
],

/* 자주 묻는 질문 (c: rights · buyers · creators) */
faq: [
  { c: 'rights', q: ['권리 범위는 어떻게 나누나요?', 'How are rights divided?', '権利の範囲はどのように分けますか？', '版權範圍如何劃分？'],
    a: ['권리의 종류(매체)·지역·기간을 작품마다 따로 정합니다. 2차 권리를 한꺼번에 가져가는 조항은 두지 않습니다.', 'Media, territory and term are set separately for each title. We never take secondary rights in a blanket clause.', '権利の種類（媒体）・地域・期間を作品ごとに定めます。二次的権利を一括で取得する条項は設けません。', '權利種類（媒體）、地區與期間逐部訂定，不設一次取得所有衍生權利的條款。'] },
  { c: 'rights', q: ['씨네봄 상영관에 공개된 작품도 판권을 살 수 있나요?', 'Can I license titles already streaming on Cinebom?', 'シネボム上映館で公開済みの作品もライセンスできますか？', '已在 Cinebom 影院公開的作品也能授權嗎？'],
    a: ['감독이 동의한 공개작은 판권 문의를 받습니다. 작품 상세의 ‘공개 상태’에서 미공개인지 공개작인지 확인할 수 있습니다.', 'Yes, where the director agrees. Each title page shows its release status, so you can see whether it is unreleased or already public.', '監督が同意した公開作はお問い合わせを受け付けます。作品詳細の「公開状況」で未公開か公開済みかをご確認いただけます。', '經導演同意的公開作品可接受洽詢。作品頁的「公開狀態」會標示是否已公開。'] },
  { c: 'rights', q: ['독점 계약도 가능한가요?', 'Are exclusive deals possible?', '独占契約もできますか？', '可以簽獨家合約嗎？'],
    a: ['비독점 계약을 우선하며, 독점은 감독과 협의해 정합니다.', 'Non-exclusive deals come first; exclusivity is agreed with the director.', '非独占契約を優先し、独占は監督と協議して決めます。', '以非獨家合約為主，獨家需與導演協商決定。'] },
  { c: 'rights', q: ['계약은 누구와 맺나요?', 'Who signs the contract?', '契約は誰と結びますか？', '合約與誰簽訂？'],
    a: ['조건을 협의하고 감독이 최종 승인하면 씨네봄 명의로 계약합니다.', 'Once terms are agreed and the director approves, Cinebom signs the licence.', '条件を協議し、監督が最終承認するとシネボム名義で契約します。', '條件談妥並經導演最終同意後，以 Cinebom 名義簽約。'] },
  { c: 'buyers', q: ['시사 링크는 누구에게 보내 주나요?', 'Who can receive a screener?', '試写リンクは誰に送られますか？', '誰能收到試映連結？'],
    a: ['확인된 구매자와 영화제에만 보내며, 사람마다 다른 링크·비밀번호·기한을 두고 화면에 이름 워터마크를 넣습니다.', 'Only verified buyers and festivals, each with their own link, password and expiry, and a name watermark on screen.', '確認済みのバイヤーと映画祭にのみお送りし、個別のリンク・パスワード・期限を設け、画面に名前の透かしを入れます。', '只寄給確認過的買家與影展，每人有專屬連結、密碼與期限，畫面並加上姓名浮水印。'] },
  { c: 'buyers', q: ['어떤 언어로 문의할 수 있나요?', 'Which languages can I write in?', 'どの言語で問い合わせできますか？', '可以用哪些語言洽詢？'],
    a: ['한국어, 영어, 일본어, 중국어로 문의하실 수 있습니다.', 'Korean, English, Japanese or Chinese.', '韓国語、英語、日本語、中国語でお問い合わせいただけます。', '可使用韓文、英文、日文或中文洽詢。'] },
  { c: 'buyers', q: ['어떤 자료를 받을 수 있나요?', 'What materials are available?', 'どのような資料を受け取れますか？', '可以取得哪些資料？'],
    a: ['작품 소개서와 예고편·스틸·포스터를 드리며, 권리 서류·자막·M&E 같은 납품 자료는 작품 상세의 ‘권리·자료’에서 준비 상태를 확인할 수 있습니다.', 'Sales sheets, trailers, stills and posters. Delivery items such as rights paperwork, subtitles and M&E are listed with their status under “Rights & materials” on each title page.', '作品資料、予告編・スチール・ポスターをお渡しします。権利書類・字幕・M&Eなどの納品資料は、作品詳細の「権利・資料」で準備状況をご確認いただけます。', '提供作品簡介、預告片、劇照與海報；版權文件、字幕、M&E 等交付資料的準備狀態可在作品頁的「版權與資料」查看。'] },
  { c: 'creators', q: ['작품을 등록하려면 어떻게 하나요?', 'How do I submit my work?', '作品を登録するにはどうすればいいですか？', '如何登錄作品？'],
    a: ['감독 모집 페이지에서 지원서를 내 주세요. 2기 정식 감독을 상시 모집하고 있습니다.', 'Apply on the Directors page. We recruit our second cohort year-round.', '監督募集ページから応募してください。第2期公式監督を随時募集しています。', '請在導演招募頁面提交申請，第二期正式導演常態招募中。'] },
  { c: 'creators', q: ['저작권은 누구에게 있나요?', 'Who owns the copyright?', '著作権は誰にありますか？', '著作權屬於誰？'],
    a: ['저작권은 감독에게 있습니다. 씨네봄은 계약으로 허락받은 범위 안에서만 작품을 쓰며, 작품을 AI 학습에 쓰지 않습니다.', 'The director does. Cinebom uses a work only as far as the contract allows, and never for AI training.', '著作権は監督にあります。シネボムは契約で許諾された範囲でのみ作品を利用し、AIの学習には使いません。', '著作權屬於導演。Cinebom 只在合約授權範圍內使用作品，也不會用於 AI 訓練。'] }
],

/* 문의 종류 */
ctypes: [
  { v: 'rights', t: ['판권 구매', 'Licensing', 'ライツ購入', '版權購買'] },
  { v: 'package', t: ['기획전 패키지', 'Collection package', '企画展パッケージ', '策展套組'] },
  { v: 'custom', t: ['맞춤형 기획전', 'Custom collection', 'カスタム企画展', '客製策展'] },
  { v: 'screener', t: ['시사 링크 요청', 'Screener request', '試写リンクの依頼', '索取試映連結'] },
  { v: 'festival', t: ['영화제 상영', 'Festival screening', '映画祭での上映', '影展放映'] },
  { v: 'ppl', t: ['PPL·협업', 'Placement and partnerships', 'PPL・協業', '置入與合作'] },
  { v: 'etc', t: ['기타', 'Other', 'その他', '其他'] }
],

/* 목록 선택지 */
opt: {
  status: {
    all: ['전체', 'All', 'すべて', '全部'],
    'new': ['최신', 'Latest', '新着', '最新'],
    open: ['문의 가능', 'Available', '問い合わせ可能', '可洽詢'],
    talks: ['협의 중', 'In talks', '交渉中', '洽談中'],
    festival: ['영화제 진행 중', 'On the festival circuit', '映画祭で上映中', '影展巡迴中'],
    done: ['계약 완료', 'Deals signed', '契約済み', '已簽約']
  },
  line: { open: ['공개작', 'Released', '公開作', '公開作品'], sale: ['판매작 (미공개)', 'Unreleased', '未公開作', '未公開作品'] },
  form: {
    short: ['단편 영화', 'Short film', '短編映画', '短片'],
    feature: ['장편 영화', 'Feature', '長編映画', '長片'],
    series: ['시리즈', 'Series', 'シリーズ', '影集'],
    anim: ['애니메이션', 'Animation', 'アニメーション', '動畫'],
    doc: ['다큐멘터리', 'Documentary', 'ドキュメンタリー', '紀錄片'],
    ai: ['AI 영상', 'AI film', 'AI映像', 'AI 影像']
  },
  right: {
    svod: { k: ['구독형 OTT (SVOD)', 'Subscription streaming (SVOD)', '定額制配信（SVOD）', '訂閱制串流（SVOD）'], s: ['SVOD', 'SVOD', 'SVOD', 'SVOD'] },
    avod: { k: ['광고형 OTT·FAST (AVOD)', 'Ad-supported streaming and FAST (AVOD)', '広告型配信・FAST（AVOD）', '廣告型串流與 FAST（AVOD）'], s: ['AVOD', 'AVOD', 'AVOD', 'AVOD'] },
    tvod: { k: ['건별 결제 VOD (TVOD)', 'Transactional VOD (TVOD)', '都度課金VOD（TVOD）', '單次付費 VOD（TVOD）'], s: ['TVOD', 'TVOD', 'TVOD', 'TVOD'] },
    tv: { k: ['TV 방영', 'TV broadcast', 'テレビ放送', '電視播映'], s: ['TV', 'TV', 'TV', '電視'] },
    theatrical: { k: ['극장·공동체 상영', 'Theatrical and community screenings', '劇場・自主上映', '戲院與社區放映'], s: ['극장', 'Theatrical', '劇場', '戲院'] },
    festival: { k: ['영화제 상영', 'Festival screenings', '映画祭上映', '影展放映'], s: ['영화제', 'Festivals', '映画祭', '影展'] },
    airline: { k: ['기내 상영', 'In-flight', '機内上映', '機上娛樂'], s: ['기내', 'In-flight', '機内', '機上'] },
    edu: { k: ['교육·기관 상영', 'Educational and institutional', '教育・団体上映', '教育與機構放映'], s: ['교육', 'Education', '教育', '教育'] },
    remake: { k: ['리메이크', 'Remake', 'リメイク', '翻拍'], s: ['리메이크', 'Remake', 'リメイク', '翻拍'] },
    adapt: { k: ['웹툰·웹소설화', 'Webtoon and web-novel adaptation', 'ウェブトゥーン・ウェブ小説化', '網漫與網路小說改編'], s: ['웹툰화', 'Webtoon', 'ウェブトゥーン化', '網漫改編'] },
    merch: { k: ['캐릭터·굿즈', 'Characters and merchandise', 'キャラクター・グッズ', '角色與周邊'], s: ['굿즈', 'Merch', 'グッズ', '周邊'] }
  },
  terr: {
    world: ['전 세계', 'Worldwide', '全世界', '全球'],
    kr: ['한국', 'Korea', '韓国', '韓國'],
    jp: ['일본', 'Japan', '日本', '日本'],
    tw: ['대만', 'Taiwan', '台湾', '台灣'],
    sea: ['동남아시아', 'Southeast Asia', '東南アジア', '東南亞'],
    na: ['북미', 'North America', '北米', '北美'],
    eu: ['유럽', 'Europe', 'ヨーロッパ', '歐洲']
  },
  sort: {
    newest: ['최신 등록순', 'Newest first', '新着順', '最新上架'],
    rating: ['평론가 평점순', 'Critic rating', '批評家評価順', '影評人評分'],
    title: ['제목순', 'Title', 'タイトル順', '片名'],
    short: ['짧은 작품순', 'Shortest first', '短い順', '片長由短到長']
  },
  rstat: { ok: ['허락함', 'Available', '許諾済み', '已授權'], talk: ['협의 중', 'In talks', '交渉中', '洽談中'], sold: ['계약됨', 'Licensed', '契約済み', '已售出'], no: ['허락하지 않음', 'Not available', '許諾なし', '不授權'] },
  ai: { none: ['AI 미사용', 'No AI', 'AI不使用', '未使用 AI'], partial: ['AI 일부 사용', 'Partly AI', 'AI一部使用', '部分使用 AI'], full: ['AI 생성', 'AI-generated', 'AI生成', 'AI 生成'] },
  age: { all: ['전체 관람가', 'All ages', '全年齢', '普遍級'], '12': ['12세 이상', '12+', '12歳以上', '12 歲以上'], '15': ['15세 이상', '15+', '15歳以上', '15 歲以上'] },
  lang: { ko: ['한국어', 'Korean', '韓国語', '韓語'], en: ['영어', 'English', '英語', '英文'], ja: ['일본어', 'Japanese', '日本語', '日文'], zh: ['중국어 번체', 'Traditional Chinese', '繁体字中国語', '繁體中文'], none: ['대사 없음', 'No dialogue', '台詞なし', '無對白'] },
  mstat: { ready: ['준비됨', 'Ready', '準備済み', '已備妥'], request: ['요청 시 준비', 'On request', 'ご依頼に応じて準備', '可依需求準備'], na: ['해당 없음', 'Not applicable', '該当なし', '不適用'] },
  mat: {
    chain: ['권리 관계 서류 (Chain of title)', 'Chain of title', '権利関係書類（チェーン・オブ・タイトル）', '權利鏈文件（Chain of title）'],
    music: ['음악 권리 확인서·큐시트', 'Music licences and cue sheet', '音楽権利の確認書・キューシート', '音樂授權證明與配樂清單'],
    cast: ['출연자 동의서', 'Cast and crew releases', '出演者の同意書', '演員同意書'],
    ai: ['AI 도구·제작 기록', 'AI tools and production records', 'AIツール・制作記録', 'AI 工具與製作紀錄'],
    clean: ['클린 마스터 (자막 없는 원본)', 'Clean master (textless)', 'クリーンマスター（字幕なし原版）', '無字幕母帶（Clean master）'],
    en: ['영어 자막', 'English subtitles', '英語字幕', '英文字幕'],
    jazh: ['일본어·중국어 자막', 'Japanese and Chinese subtitles', '日本語・中国語字幕', '日文與中文字幕'],
    me: ['M&E (대사를 뺀 음악·효과음)', 'M&E track', 'M&E（台詞を除いた音楽・効果音）', 'M&E 音軌（去除對白的音樂與音效）'],
    qc: ['화질·음질 검수 (QC)', 'QC report', '画質・音質検査（QC）', '影音品質檢驗（QC）'],
    promo: ['홍보 자료 (포스터·스틸·예고편)', 'Promo kit (poster, stills, trailer)', '宣伝素材（ポスター・スチール・予告編）', '宣傳素材（海報、劇照、預告片）']
  },
  aw: { award: ['수상', 'Award', '受賞', '獲獎'], official: ['초청', 'Official selection', '招待', '入選'] }
},

/* 작품 (모두 예시) */
works: [
  {
    id: 'glass', line: 'sale', status: 'open', added: '2026-12-10', form: 'ai',
    title: ['유리 너머', 'Through the Glass', 'ガラスの向こう', '玻璃彼端'],
    dir: ['예시 감독 F', 'Sample Director F', 'サンプル監督F', '範例導演 F'],
    bio: ['생성형 AI와 직접 그린 콘셉트 아트를 함께 쓰는 영상 작가입니다. 제작 과정 기록을 작품과 함께 공개합니다.', 'A video artist who combines generative AI with hand-drawn concept art and publishes production records with each work.', '生成AIと手描きのコンセプトアートを組み合わせる映像作家。制作過程の記録を作品とあわせて公開しています。', '結合生成式 AI 與親手繪製概念美術的影像創作者，並隨作品公開製作過程紀錄。'],
    genre: ['SF', 'Sci-fi', 'SF', '科幻'],
    log: ['사람의 기억을 유리병에 담아 파는 근미래 도시에서, 기억 수리공이 자기 기억이 담긴 병을 발견한다.', 'In a near-future city where memories are sold in glass jars, a memory repairer finds a jar holding their own.', '人の記憶をガラス瓶に詰めて売る近未来の街で、記憶修理工が自分の記憶が入った瓶を見つける。', '在把人的記憶裝進玻璃瓶販售的近未來城市，一名記憶修復師發現了一只裝著自己記憶的瓶子。'],
    syn: ['수리공은 병 속 기억을 되살릴지, 그대로 둘지 하룻밤 동안 고민한다. 화면의 도시와 인물은 생성형 AI로 만들었고, 이야기와 콘셉트 아트, 편집, 음악은 감독이 직접 만들었다. 사용한 AI 도구와 상업적 이용 조건은 권리 자료에 정리되어 있다.', 'The repairer spends one night deciding whether to restore the memory or leave it sealed. The city and characters were generated with AI; the story, concept art, editing and music are the director’s own. The AI tools used and their commercial terms are listed in the rights materials.', '修理工は、瓶の中の記憶をよみがえらせるか、そのままにしておくか、ひと晩悩む。画面の街と人物は生成AIで制作し、物語・コンセプトアート・編集・音楽は監督自身が手がけた。使用したAIツールと商用利用条件は権利資料にまとめている。', '修復師花了一整夜，猶豫要讓瓶中的記憶重現，還是讓它就此封存。畫面中的城市與人物以生成式 AI 製作，故事、概念美術、剪接與音樂則由導演親自完成。使用的 AI 工具與商業使用條件已整理於版權資料中。'],
    runtime: 9, eps: 0, year: 2026, langs: ['ko'], subs: ['en', 'ja', 'zh'], aspect: '16:9', res: '4K (3840×2160)', sound: ['스테레오', 'Stereo', 'ステレオ', '立體聲'], ai: 'full', age: '12',
    critic: { avg: 3.9, n: 3, priv: true, q: [
      ['AI 영상의 질감을 이야기의 주제로 끌어들인 영리한 선택.', 'A clever choice to make the texture of AI imagery part of the story itself.', 'AI映像の質感を物語のテーマに取り込んだ、巧みな選択。', '巧妙地把 AI 影像的質感化為故事主題。'],
      ['짧지만 세계관이 분명하다. 시리즈로 넓혀 볼 만하다.', 'Short, but the world is clear. It could grow into a series.', '短いが世界観が明確。シリーズとして広げる価値がある。', '篇幅雖短，世界觀清晰，值得發展成影集。'] ] },
    aud: null, score: null, awards: [],
    rights: [ { r: 'svod', t: { world: 'ok' } }, { r: 'avod', t: { world: 'ok' } }, { r: 'festival', t: { world: 'ok' } }, { r: 'adapt', t: { world: 'ok' } }, { r: 'remake', t: { world: 'talk' } }, { r: 'merch', t: { world: 'no' } } ],
    mat: { chain: 'ready', music: 'ready', cast: 'na', ai: 'ready', clean: 'ready', en: 'ready', jazh: 'ready', me: 'request', qc: 'ready', promo: 'ready' }
  },
  {
    id: 'rain', line: 'sale', status: 'open', added: '2026-12-09', form: 'short',
    title: ['비 오는 편집실', 'Editing in the Rain', '雨の編集室', '雨中剪輯室'],
    dir: ['예시 감독 A', 'Sample Director A', 'サンプル監督A', '範例導演 A'],
    bio: ['대학에서 영화를 전공하고 단편 세 편을 만들었습니다. 일상의 작은 상실을 오래 바라보는 작품을 만듭니다.', 'Studied film at university and has made three shorts, each looking closely at small, everyday losses.', '大学で映画を専攻し、短編を3本制作。日常の小さな喪失を静かに見つめる作品をつくっています。', '大學主修電影，已完成三部短片，作品擅長凝視日常中細小的失去。'],
    genre: ['드라마', 'Drama', 'ドラマ', '劇情'],
    log: ['졸업 작품 마감 전날 밤, 파일을 모두 잃어버린 편집 담당 학생이 비 오는 학교 편집실에서 처음부터 다시 붙이기 시작한다.', 'The night before a graduation-film deadline, a student editor who has lost every file starts cutting again from scratch in a rain-soaked school edit suite.', '卒業制作の締め切り前夜、すべてのデータを失った編集担当の学生が、雨の降る学校の編集室で一から編集をやり直す。', '畢業製作截止前一晚，弄丟所有檔案的剪輯組學生，在下著雨的學校剪輯室裡從頭開始重新剪接。'],
    syn: ['감독과는 연락이 끊겼고, 남은 것은 촬영 원본이 담긴 낡은 하드디스크 하나뿐이다. 수빈은 밤새 장면을 다시 고르며, 감독이 왜 이 장면들을 찍었는지 조금씩 알게 된다. 새벽이 오기 전, 수빈은 처음으로 자기 방식대로 영화를 끝맺기로 한다.', 'The director has gone silent, and all that is left is an old hard drive of raw footage. Re-selecting shots through the night, Subin slowly begins to understand why each scene was filmed. Before dawn, Subin decides for the first time to finish the film in a way of her own.', '監督とは連絡が取れず、残されたのは撮影素材の入った古いハードディスク一台だけ。スビンは夜通し場面を選び直しながら、監督がなぜその場面を撮ったのかを少しずつ理解していく。夜明け前、スビンは初めて自分のやり方で映画を締めくくろうと決める。', '導演失聯，留下的只有一顆裝著原始素材的舊硬碟。秀彬整夜重新挑選鏡頭，漸漸明白導演為何拍下這些畫面。天亮之前，秀彬第一次決定用自己的方式為這部電影收尾。'],
    runtime: 18, eps: 0, year: 2026, langs: ['ko'], subs: ['en', 'ja', 'zh'], aspect: '1.85:1', res: '4K (3840×2160)', sound: ['5.1채널', '5.1 surround', '5.1ch', '5.1 聲道'], ai: 'none', age: '12',
    critic: { avg: 4.4, n: 3, priv: true, q: [
      ['편집실의 빗소리만으로 상실을 그려 내는 섬세한 단편.', 'A delicate short that draws loss from nothing more than rain on an edit-suite window.', '編集室の雨音だけで喪失を描き出す、繊細な短編。', '僅憑剪輯室的雨聲便描繪出失去，細膩動人的短片。'],
      ['편집이라는 노동을 이렇게 따뜻하게 보여 준 작품은 드물다.', 'Rarely has the labour of editing been shown with this much warmth.', '編集という労働をこれほど温かく見せた作品は珍しい。', '很少有作品能把剪接這份勞動拍得如此溫暖。'] ] },
    aud: null, score: null,
    awards: [ { type: 'official', name: ['예시 아시아 학생영화제 · 경쟁 부문', 'Sample Asian Student Film Festival · Competition', 'サンプル・アジア学生映画祭・コンペティション部門', '範例亞洲學生影展・競賽單元'], year: 2026 } ],
    rights: [ { r: 'svod', t: { world: 'ok' } }, { r: 'avod', t: { world: 'ok' } }, { r: 'tv', t: { jp: 'ok', tw: 'ok' } }, { r: 'festival', t: { world: 'ok' } }, { r: 'airline', t: { world: 'ok' } }, { r: 'edu', t: { world: 'ok' } }, { r: 'remake', t: { world: 'talk' } } ],
    mat: { chain: 'ready', music: 'ready', cast: 'ready', ai: 'na', clean: 'ready', en: 'ready', jazh: 'ready', me: 'request', qc: 'ready', promo: 'ready' }
  },
  {
    id: 'city', line: 'sale', status: 'talks', added: '2026-12-07', form: 'series',
    title: ['밤의 배달부', 'Night Courier', '夜の配達人', '夜班快遞員'],
    dir: ['예시 감독 B', 'Sample Director B', 'サンプル監督B', '範例導演 B'],
    bio: ['웹드라마 두 편을 연출했고, 도시의 밤을 배경으로 한 장르물을 주로 만듭니다.', 'Has directed two web dramas and mostly makes genre stories set in the city at night.', 'ウェブドラマを2本演出。都会の夜を舞台にしたジャンル作品を中心に手がけています。', '執導過兩部網路劇，擅長以城市夜晚為背景的類型作品。'],
    genre: ['스릴러', 'Thriller', 'スリラー', '驚悚'],
    log: ['새벽 배달을 하던 청년이 잘못 배달된 상자 하나 때문에 도시의 비밀 장부에 휘말린다.', 'A young night-shift courier is dragged into a city’s secret ledger by a single misdelivered box.', '深夜配達をする青年が、誤配された箱ひとつをきっかけに街の秘密の帳簿に巻き込まれていく。', '一名跑夜班的年輕快遞員，因為一個送錯的箱子，被捲入城市的秘密帳本。'],
    syn: ['6화 동안 하룻밤의 배달 경로를 따라가는 시리즈다. 회차마다 다른 손님의 문 앞에서 이야기가 갈라지고, 마지막 화에서 모든 경로가 한 장소로 모인다. 배경 일부는 AI로 만든 도시 야경을 실제 촬영과 합성했다.', 'Over six episodes, the series follows a single night’s delivery route. Each episode branches off at a different customer’s door, and in the finale every route converges on one place. Some backgrounds combine AI-generated cityscapes with live-action footage.', '全6話で、ひと晩の配達ルートを追うシリーズ。各話で異なる客の玄関先から物語が分かれ、最終話ですべてのルートが一つの場所に集まる。背景の一部はAIで生成した夜景と実写を合成している。', '全劇六集，跟隨一夜之間的送貨路線。每一集在不同客人的門前分岔，最終集所有路線匯聚到同一個地方。部分背景以 AI 生成的城市夜景與實拍畫面合成。'],
    runtime: 12, eps: 6, year: 2026, langs: ['ko'], subs: ['en', 'ja'], aspect: '16:9', res: 'Full HD (1920×1080)', sound: ['스테레오', 'Stereo', 'ステレオ', '立體聲'], ai: 'partial', age: '15',
    critic: { avg: 4.1, n: 4, priv: true, q: [
      ['회차마다 긴장을 끊지 않는 짧고 단단한 장르 시리즈.', 'A tight genre series that never lets the tension drop between episodes.', '各話の緊張感を途切れさせない、短く引き締まったジャンルシリーズ。', '每集張力不斷，短小精悍的類型影集。'],
      ['12분이라는 길이를 정확히 아는 연출.', 'Direction that knows exactly what twelve minutes can hold.', '12分という尺を正確に理解した演出。', '精準掌握十二分鐘長度的導演功力。'] ] },
    aud: null, score: null,
    awards: [ { type: 'official', name: ['예시 웹드라마 페스티벌 · 시리즈 부문', 'Sample Web Drama Festival · Series section', 'サンプル・ウェブドラマフェスティバル・シリーズ部門', '範例網路劇節・影集單元'], year: 2026 } ],
    rights: [ { r: 'svod', t: { jp: 'ok', tw: 'ok', sea: 'talk' } }, { r: 'avod', t: { world: 'ok' } }, { r: 'tv', t: { tw: 'ok' } }, { r: 'remake', t: { world: 'ok' } }, { r: 'adapt', t: { world: 'ok' } }, { r: 'theatrical', t: { world: 'no' } } ],
    mat: { chain: 'ready', music: 'ready', cast: 'ready', ai: 'ready', clean: 'ready', en: 'ready', jazh: 'request', me: 'request', qc: 'ready', promo: 'ready' }
  },
  {
    id: 'garden', line: 'open', status: 'open', added: '2026-12-03', form: 'anim',
    title: ['봄의 정원', 'Spring Garden', '春の庭', '春之庭'],
    dir: ['예시 감독 D', 'Sample Director D', 'サンプル監督D', '範例導演 D'],
    bio: ['2D 손그림 애니메이션 작가입니다. 대사 없이 소리와 색으로 이야기하는 단편을 만듭니다.', 'A hand-drawn 2D animator who tells stories through sound and colour, without dialogue.', '手描き2Dアニメーション作家。台詞を使わず、音と色で語る短編をつくっています。', '手繪 2D 動畫創作者，不靠對白，以聲音與色彩說故事。'],
    genre: ['애니메이션 · 가족', 'Animation · Family', 'アニメーション・ファミリー', '動畫・闔家'],
    log: ['할머니가 떠난 뒤 비어 버린 옥상 정원에서, 아이가 할머니의 씨앗 상자를 열어 본다.', 'In a rooftop garden left empty after the grandmother is gone, a child opens her old seed box.', '祖母がいなくなり空っぽになった屋上の庭で、子どもが祖母の種の箱を開けてみる。', '奶奶離開後，孩子在空蕩蕩的屋頂花園裡打開了奶奶的種子盒。'],
    syn: ['씨앗마다 할머니가 붙여 둔 작은 그림 쪽지가 있다. 아이는 쪽지를 따라 한 계절 동안 정원을 다시 가꾸고, 정원은 이웃들이 모이는 곳이 된다. 대사 없이 음악과 그림만으로 진행되어 어느 나라 관객도 자막 없이 볼 수 있다.', 'Each packet carries a small drawn note from the grandmother. Following the notes through one season, the child brings the garden back, and it becomes a place where neighbours gather. Told only through music and drawing, it needs no subtitles anywhere.', '種の一つひとつに、祖母が貼った小さな絵のメモがある。子どもはメモをたどりながらひと季節かけて庭を育て直し、庭は近所の人たちが集まる場所になっていく。台詞がなく音楽と絵だけで進むため、どの国の観客も字幕なしで観られる。', '每包種子上都貼著奶奶畫的小紙條。孩子依循紙條，花了一整個季節重新照料花園，花園也成了鄰居們聚集的地方。全片沒有對白，只靠音樂與畫面推進，任何國家的觀眾都不需字幕即可觀賞。'],
    runtime: 11, eps: 0, year: 2026, langs: ['none'], subs: [], aspect: '16:9', res: '4K (3840×2160)', sound: ['스테레오', 'Stereo', 'ステレオ', '立體聲'], ai: 'none', age: 'all',
    critic: { avg: 4.3, n: 6, priv: false, q: [
      ['색과 소리만으로 그리움을 전하는, 국경 없는 애니메이션.', 'An animation without borders that conveys longing through colour and sound alone.', '色と音だけで恋しさを伝える、国境のないアニメーション。', '僅以色彩與聲音傳達思念、沒有國界的動畫。'],
      ['마지막 3분, 정원이 피어나는 장면은 오래 남는다.', 'The final three minutes, as the garden blooms, stay with you.', '庭が花開くラスト3分は、長く心に残る。', '最後三分鐘花園綻放的畫面，令人久久難忘。'] ] },
    aud: { avg: 4.5, n: 128 }, score: 86,
    awards: [ { type: 'award', name: ['예시 애니메이션 영화제 · 단편 부문 심사위원 특별상', 'Sample Animation Festival · Special Jury Prize, Shorts', 'サンプル・アニメーション映画祭・短編部門 審査員特別賞', '範例動畫影展・短片單元 評審團特別獎'], year: 2026 } ],
    rights: [ { r: 'svod', t: { world: 'ok', kr: 'no' } }, { r: 'avod', t: { world: 'ok' } }, { r: 'tv', t: { jp: 'ok', tw: 'ok' } }, { r: 'airline', t: { world: 'ok' } }, { r: 'edu', t: { world: 'ok' } }, { r: 'adapt', t: { world: 'ok' } }, { r: 'merch', t: { world: 'ok' } } ],
    mat: { chain: 'ready', music: 'ready', cast: 'na', ai: 'na', clean: 'ready', en: 'na', jazh: 'na', me: 'ready', qc: 'ready', promo: 'ready' }
  },
  {
    id: 'sea', line: 'sale', status: 'festival', added: '2026-11-28', form: 'short',
    title: ['마지막 배', 'The Last Ferry', '最後の船', '最後一班船'],
    dir: ['예시 감독 C', 'Sample Director C', 'サンプル監督C', '範例導演 C'],
    bio: ['섬에서 나고 자라 바다와 떠남을 주제로 단편을 만들어 왔습니다.', 'Born and raised on an island, makes shorts about the sea and leaving home.', '島で生まれ育ち、海と旅立ちをテーマに短編を撮り続けています。', '在島上出生長大，持續以海洋與離鄉為題拍攝短片。'],
    genre: ['드라마', 'Drama', 'ドラマ', '劇情'],
    log: ['다리가 놓이며 운항을 멈추는 섬마을 여객선의 마지막 하루, 선장과 손녀가 마지막 승객들을 태운다.', 'On the last day before a new bridge ends its service, an island ferry’s captain and granddaughter carry their final passengers.', '橋の開通で運航を終える島の連絡船の最後の一日。船長と孫娘が最後の乗客たちを乗せる。', '新橋通車前，島上渡輪停駛的最後一天，船長與孫女載送最後一批乘客。'],
    syn: ['40년 동안 같은 뱃길을 다닌 선장은 오늘도 평소처럼 일하기로 한다. 손녀는 섬을 떠나는 사람들과 남는 사람들의 이야기를 카메라에 담는다. 마지막 운항이 끝나고, 두 사람은 처음으로 배가 아닌 다리 위에서 섬을 바라본다.', 'After forty years on the same route, the captain decides to work this last day like any other. The granddaughter films the people leaving the island and those staying behind. When the final crossing is over, the two look back at the island for the first time from the bridge, not the boat.', '40年間同じ航路を走ってきた船長は、この日もいつも通りに働くと決める。孫娘は島を離れる人と残る人の話をカメラに収めていく。最後の運航を終えた二人は、初めて船ではなく橋の上から島を眺める。', '在同一條航線上往返四十年的船長，決定這一天也像平常一樣工作。孫女用攝影機記錄離島與留下的人們。最後一趟航行結束後，兩人第一次不是從船上，而是從橋上回望小島。'],
    runtime: 24, eps: 0, year: 2026, langs: ['ko'], subs: ['en', 'ja', 'zh'], aspect: '2.39:1', res: '4K (3840×2160)', sound: ['5.1채널', '5.1 surround', '5.1ch', '5.1 聲道'], ai: 'none', age: 'all',
    critic: { avg: 4.6, n: 5, priv: true, q: [
      ['사라지는 것을 붙잡지 않고 끝까지 바라보는 용기.', 'The courage to watch something disappear without trying to hold on.', '消えゆくものを引き留めず、最後まで見つめる勇気。', '不去挽留消逝之物，而是勇敢地凝視到最後。'],
      ['올해 본 단편 가운데 가장 단정한 마지막 장면.', 'The most graceful final shot of any short this year.', '今年観た短編の中で、最も端正なラストシーン。', '今年看過的短片中，最端正的結尾。'] ] },
    aud: null, score: null,
    awards: [
      { type: 'award', name: ['예시 국제단편영화제 · 국제경쟁 대상', 'Sample International Short Film Festival · Grand Prize, International Competition', 'サンプル国際短編映画祭・国際コンペティション グランプリ', '範例國際短片影展・國際競賽 首獎'], year: 2026 },
      { type: 'official', name: ['예시 아시아 영화제 · 단편 경쟁 부문', 'Sample Asian Film Festival · Short Film Competition', 'サンプル・アジア映画祭・短編コンペティション部門', '範例亞洲影展・短片競賽單元'], year: 2026 },
      { type: 'award', name: ['예시 청년영화제 · 관객상', 'Sample Youth Film Festival · Audience Award', 'サンプル青年映画祭・観客賞', '範例青年影展・觀眾票選獎'], year: 2026 } ],
    rights: [ { r: 'festival', t: { world: 'ok' } }, { r: 'theatrical', t: { world: 'ok' } }, { r: 'svod', t: { world: 'talk' } }, { r: 'tv', t: { jp: 'ok', eu: 'ok' } }, { r: 'airline', t: { world: 'ok' } }, { r: 'edu', t: { world: 'ok' } }, { r: 'remake', t: { world: 'no' } } ],
    mat: { chain: 'ready', music: 'ready', cast: 'ready', ai: 'na', clean: 'ready', en: 'ready', jazh: 'ready', me: 'ready', qc: 'ready', promo: 'ready' }
  },
  {
    id: 'theater', line: 'open', status: 'done', added: '2026-11-20', form: 'doc',
    title: ['마지막 상영', 'Last Screening', '最後の上映', '最後一場放映'],
    dir: ['예시 감독 E', 'Sample Director E', 'サンプル監督E', '範例導演 E'],
    bio: ['지역의 문화 공간을 기록하는 다큐멘터리를 만듭니다.', 'Makes documentaries recording local cultural spaces.', '地域の文化空間を記録するドキュメンタリーを制作しています。', '拍攝記錄地方文化空間的紀錄片。'],
    genre: ['다큐멘터리', 'Documentary', 'ドキュメンタリー', '紀錄片'],
    log: ['문을 닫는 동네 단관 극장의 마지막 상영을 준비하는 영사기사와 단골 관객들의 일주일.', 'A week with the projectionist and regulars of a neighbourhood single-screen cinema as it prepares for its final show.', '閉館する街の単館映画館で、最後の上映を準備する映写技師と常連客たちの一週間。', '即將熄燈的社區單廳戲院裡，放映師與老觀眾們準備最後一場放映的一週。'],
    syn: ['35mm 영사기를 30년 동안 돌려 온 영사기사가 마지막 상영작을 고른다. 단골 관객들은 저마다 이 극장에서 본 첫 영화를 이야기한다. 마지막 날, 객석은 처음으로 가득 찬다.', 'A projectionist who has run the same 35mm projector for thirty years chooses the final film. Each regular shares the first film they saw in this cinema. On the last night, the house is full for the first time.', '35mm映写機を30年間回してきた映写技師が、最後の上映作品を選ぶ。常連客はそれぞれ、この劇場で観た最初の映画を語る。最終日、客席は初めて満員になる。', '操作同一台 35mm 放映機三十年的放映師，挑選最後一場的片子。老觀眾們各自說起在這間戲院看的第一部電影。最後一天，觀眾席第一次座無虛席。'],
    runtime: 15, eps: 0, year: 2026, langs: ['ko'], subs: ['en', 'ja'], aspect: '16:9', res: 'Full HD (1920×1080)', sound: ['스테레오', 'Stereo', 'ステレオ', '立體聲'], ai: 'none', age: 'all',
    critic: { avg: 4.0, n: 4, priv: false, q: [
      ['극장이라는 공간에 바치는 소박하고 정직한 헌사.', 'A modest, honest tribute to the cinema as a place.', '映画館という空間に捧げる、素朴で誠実なオマージュ。', '獻給「戲院」這個空間的樸實而真誠的致意。'],
      ['관객의 얼굴을 찍는 방식이 이 영화의 전부다.', 'The way it films the audience’s faces is the whole film.', '観客の顔の撮り方こそ、この映画のすべてだ。', '拍攝觀眾臉龐的方式，就是這部片的全部。'] ] },
    aud: { avg: 4.2, n: 87 }, score: 81,
    awards: [ { type: 'official', name: ['예시 다큐멘터리 영화제 · 단편 다큐 부문', 'Sample Documentary Festival · Short Documentary section', 'サンプル・ドキュメンタリー映画祭・短編ドキュメンタリー部門', '範例紀錄片影展・短片紀錄片單元'], year: 2026 } ],
    rights: [ { r: 'tvod', t: { kr: 'sold' } }, { r: 'svod', t: { world: 'ok', jp: 'sold' } }, { r: 'avod', t: { world: 'ok' } }, { r: 'tv', t: { world: 'talk' } }, { r: 'festival', t: { world: 'ok' } }, { r: 'edu', t: { world: 'ok' } } ],
    mat: { chain: 'ready', music: 'ready', cast: 'ready', ai: 'na', clean: 'ready', en: 'ready', jazh: 'request', me: 'request', qc: 'ready', promo: 'ready' }
  }
]
};
