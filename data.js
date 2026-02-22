// 診断質問データ
const questions = [
  { id: 1, text: 'デートの計画は自分で立てたい方だ', axis: 'dominance', reverse: false },
  { id: 2, text: '相手にリードしてもらう方が安心する', axis: 'dominance', reverse: true },
  { id: 3, text: '指示を出すより、指示される方が楽だ', axis: 'dominance', reverse: true },
  { id: 4, text: '主導権を握っている実感が欲しい', axis: 'dominance', reverse: false },
  { id: 5, text: '相手に全てを委ねたい', axis: 'dominance', reverse: true },
  
  { id: 6, text: '同じ人と何度も会うより、毎回違う人の方がいい', axis: 'relationship', reverse: true },
  { id: 7, text: '相手との「関係性の深まり」を感じたい', axis: 'relationship', reverse: false },
  { id: 8, text: '初対面の新鮮さに価値を感じる', axis: 'relationship', reverse: true },
  { id: 9, text: '「またあなたに会いたい」と思われたい', axis: 'relationship', reverse: false },
  { id: 10, text: '毎回リセットされる関係の方が気楽だ', axis: 'relationship', reverse: true },
  
  { id: 11, text: '非日常的な「世界観」に浸りたい', axis: 'fantasy', reverse: false },
  { id: 12, text: '現実感のある自然な雰囲気が好きだ', axis: 'fantasy', reverse: true },
  { id: 13, text: 'コスプレや特殊なシチュエーションに興味がある', axis: 'fantasy', reverse: false },
  { id: 14, text: '「役割」や「設定」よりも素の関係性を重視する', axis: 'fantasy', reverse: true },
  { id: 15, text: '物語の中に入り込むような体験がしたい', axis: 'fantasy', reverse: false },
  
  { id: 16, text: '会話を楽しむ時間が欲しい', axis: 'communication', reverse: false },
  { id: 17, text: '言葉少なく、雰囲気で伝わる方がいい', axis: 'communication', reverse: true },
  { id: 18, text: '相手の話を聞くのが好きだ', axis: 'communication', reverse: false },
  { id: 19, text: '余計な会話なしで本題に入りたい', axis: 'communication', reverse: true },
  { id: 20, text: '笑い合える時間が重要だ', axis: 'communication', reverse: false },
  
  { id: 21, text: '相手を思い通りにしたい欲求がある', axis: 'control', reverse: false },
  { id: 22, text: '支配される感覚に興奮する', axis: 'control', reverse: true },
  { id: 23, text: '対等な関係性を保ちたい', axis: 'control', reverse: false, neutral: true },
  { id: 24, text: '相手に服従する快感がある', axis: 'control', reverse: true },
  { id: 25, text: '絶対的な力関係に興奮する', axis: 'control', reverse: false },
];

// 店舗データ（画像情報追加）
const shops = [
  {
    id: 'shop_001',
    name: 'アロマタイガー新宿店',
    area: '東京都新宿区',
    genre: 'メンズエステ',
    priceRange: '60分 13,000円〜',
    concept: '「心と身体の解放」をテーマに、お客様一人ひとりのペースを大切にします。押し付けではなく、自然な流れの中で心地よさを追求。リピーター様との関係性を何より大切にしています。',
    welcomeCustomer: '会話を楽しみながらリラックスしたい方、継続的な関係を望む方',
    ngCustomer: '短時間で結果だけを求める方',
    scores: { dominance: 40, relationship: 75, fantasy: 30, communication: 70, control: 35 },
    website: 'https://example.com/aroma-tiger',
    images: [
      { url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800', caption: '落ち着いた雰囲気の店内' },
      { url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800', caption: 'リラックス空間' },
      { url: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800', caption: 'アロマテラピー' }
    ],
    icon: '🌿',
    color: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)'
  },
  {
    id: 'shop_002',
    name: 'ドミナント渋谷',
    area: '東京都渋谷区',
    genre: 'M性感',
    priceRange: '90分 18,000円〜',
    concept: '「支配と服従」を明確に。女王様が完全主導でお客様を導きます。言葉責め、精神的な支配感を重視。一方的にリードされたい方のための空間です。',
    welcomeCustomer: '完全に委ねたい方、支配される快感を求める方',
    ngCustomer: '主導権を握りたい方、対等な関係を望む方',
    scores: { dominance: 15, relationship: 20, fantasy: 80, communication: 40, control: 90 },
    website: 'https://example.com/dominant',
    images: [
      { url: 'https://images.unsplash.com/photo-1614851099175-e5b30eb6f696?w=800', caption: '非日常の空間' },
      { url: 'https://images.unsplash.com/photo-1566041510394-cf7c8fe21800?w=800', caption: 'ラグジュアリーな内装' },
      { url: 'https://images.unsplash.com/photo-1595436335235-6d3c2b089182?w=800', caption: '特別な体験' }
    ],
    icon: '👑',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    id: 'shop_003',
    name: 'ナチュラルタッチ池袋',
    area: '東京都豊島区',
    genre: '回春エステ',
    priceRange: '60分 11,000円〜',
    concept: '「素の関係性」を大切に。過度な演出や役割設定はせず、人と人としての自然な距離感を保ちます。会話も施術も、その日の空気感に合わせて柔軟に。',
    welcomeCustomer: '自然体で過ごしたい方、演出に疲れた方',
    ngCustomer: '非日常的な世界観を求める方、コスプレ希望の方',
    scores: { dominance: 50, relationship: 65, fantasy: 10, communication: 55, control: 20 },
    website: 'https://example.com/natural-touch',
    images: [
      { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800', caption: 'ナチュラルな雰囲気' },
      { url: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800', caption: '落ち着いた空間' },
      { url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800', caption: 'リラックス' }
    ],
    icon: '🍃',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    id: 'shop_004',
    name: 'ファンタジア六本木',
    area: '東京都港区',
    genre: 'コンセプトエステ',
    priceRange: '90分 22,000円〜',
    concept: '「物語の主人公になる体験」を提供。中世ヨーロッパ、和風旅館、SF宇宙船など、毎回異なる世界観に没入できます。コスプレ・シチュエーション込みで非日常を徹底演出。',
    welcomeCustomer: '世界観に浸りたい方、ロールプレイを楽しみたい方',
    ngCustomer: '現実的な関係を求める方、演出を冷めた目で見てしまう方',
    scores: { dominance: 60, relationship: 30, fantasy: 95, communication: 50, control: 45 },
    website: 'https://example.com/fantasia',
    images: [
      { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', caption: 'ファンタジー空間' },
      { url: 'https://images.unsplash.com/photo-1551006917-3b83f9c229b3?w=800', caption: '非日常体験' },
      { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800', caption: '世界観演出' }
    ],
    icon: '✨',
    color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  },
  {
    id: 'shop_005',
    name: 'サイレントヒーリング品川',
    area: '東京都港区',
    genre: 'アロマエステ',
    priceRange: '60分 12,000円〜',
    concept: '「言葉はいらない」がコンセプト。最低限の挨拶のみで、あとは沈黙の中で施術に集中。会話のストレスから解放され、純粋な感覚だけを研ぎ澄ませる時間を提供します。',
    welcomeCustomer: '会話が苦手な方、静寂の中で集中したい方',
    ngCustomer: 'おしゃべりを楽しみたい方、相手の人柄を知りたい方',
    scores: { dominance: 55, relationship: 40, fantasy: 25, communication: 5, control: 30 },
    website: 'https://example.com/silent-healing',
    images: [
      { url: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800', caption: '静寂の空間' },
      { url: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800', caption: '瞑想的な雰囲気' },
      { url: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=800', caption: '集中空間' }
    ],
    icon: '🤫',
    color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
  },
  {
    id: 'shop_006',
    name: 'トークラウンジ恵比寿',
    area: '東京都渋谷区',
    genre: '会話型メンズエステ',
    priceRange: '90分 16,000円〜',
    concept: '「話すことも癒し」という考え方。施術前後の会話時間を多めに確保し、日常の悩みや趣味の話まで自由に。セラピストは聞き上手を厳選採用しています。',
    welcomeCustomer: '話を聞いてほしい方、会話から関係を深めたい方',
    ngCustomer: '無言で集中したい方、会話にエネルギーを使いたくない方',
    scores: { dominance: 45, relationship: 80, fantasy: 20, communication: 95, control: 25 },
    website: 'https://example.com/talk-lounge',
    images: [
      { url: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800', caption: '会話を楽しむ空間' },
      { url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800', caption: 'コミュニケーション重視' },
      { url: 'https://images.unsplash.com/photo-1554774853-719586f82d77?w=800', caption: 'カフェラウンジ風' }
    ],
    icon: '💬',
    color: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
  },
  {
    id: 'shop_007',
    name: 'クイックリリース秋葉原',
    area: '東京都千代田区',
    genre: 'メンズエステ',
    priceRange: '45分 9,000円〜',
    concept: '「最短で最大の満足」を追求。無駄な時間を削ぎ落とし、本質的な施術に集中。毎回新鮮、リセット前提。効率とコスパを重視する方のための店です。',
    welcomeCustomer: '時間がない方、シンプルに結果を求める方',
    ngCustomer: 'じっくり関係を築きたい方、会話を楽しみたい方',
    scores: { dominance: 70, relationship: 10, fantasy: 15, communication: 20, control: 40 },
    website: 'https://example.com/quick-release',
    images: [
      { url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800', caption: 'スピード重視' },
      { url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800', caption: '効率的な空間' },
      { url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800', caption: 'シンプル設計' }
    ],
    icon: '⚡',
    color: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)'
  },
  {
    id: 'shop_008',
    name: 'リレーションシップ銀座',
    area: '東京都中央区',
    genre: '恋人体験型エステ',
    priceRange: '120分 25,000円〜',
    concept: '「恋人がいる感覚」を丁寧に再現。デート気分から始まり、二人だけの時間を演出。指名制で同じセラピストと関係を深めていく前提です。初回から本気で関係構築します。',
    welcomeCustomer: '疑似恋愛を楽しみたい方、長期的な関係を望む方',
    ngCustomer: '毎回違う人がいい方、ビジネスライクな関係を好む方',
    scores: { dominance: 50, relationship: 100, fantasy: 60, communication: 85, control: 15 },
    website: 'https://example.com/relationship',
    images: [
      { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800', caption: 'ロマンティックな空間' },
      { url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800', caption: '恋人気分' },
      { url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800', caption: '特別なひととき' }
    ],
    icon: '💕',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  }
];
