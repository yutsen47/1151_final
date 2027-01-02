const CATEGORIES = [
  {
    id: 'rings', code: 'R', name: '戒指',
    subs: [
      {
        id: 'rings', name: '戒指',
        products: [
          { id: 1, stock: 15, code: 'R01', tag: 'NEW', img: 'assets/image/Rings/R01.png', name: '血誓・石榴石戒指', price: 'NT$ 2,480', desc: '925 純銀・石榴石',
            reviews: [
              { author: '示範會員C', stars: 3, date: '2026-03-05', text: '（示範）戒圍稍微偏緊。' },
              { author: '示範會員F', stars: 4, date: '2026-09-12', text: '（示範）雕工細緻，建議下單前先量戒圍。' },
              { author: '示範會員G', stars: 4, date: '2026-11-24', text: '（示範）質感好，希望之後有更多款式。' },
              { author: '示範會員A', stars: 4, date: '2026-06-18', text: '（示範）細節做得不錯，出貨速度普通。' },
            ] },
          { id: 2, stock: 6, code: 'R02', tag: '限量', img: 'assets/image/Rings/R02.png', name: '夜幕・黑瑪瑙印戒', price: 'NT$ 2,280', desc: '925 純銀・黑瑪瑙',
            reviews: [
              { author: '示範會員A', stars: 5, date: '2026-04-14', text: '（示範）包裝完整，送禮也很合適。' },
              { author: '示範會員D', stars: 4, date: '2026-08-29', text: '（示範）細節做得不錯，出貨速度普通。' },
            ] },
          { id: 3, stock: 0, code: 'R03', tag: '售完', img: 'assets/image/Rings/R03.png', name: '聖堂・紫水晶戒指', price: 'NT$ 2,680', desc: '925 純銀・紫水晶',
            reviews: [
              { author: '示範會員H', stars: 4, date: '2026-07-22', text: '（示範）雕工細緻，建議下單前先量戒圍。' },
              { author: '示範會員F', stars: 5, date: '2026-10-08', text: '（示範）戴在手上很有存在感。' },
              { author: '示範會員D', stars: 5, date: '2026-02-11', text: '（示範）包裝完整，送禮也很合適。' },
              { author: '示範會員C', stars: 3, date: '2026-05-19', text: '（示範）外型好看，不過比想像中小一點。' },
            ] },
          { id: 4, stock: 14, code: 'R04', tag: 'NEW', img: 'assets/image/Rings/R04.png', name: '渡鴉・雕刻戒指', price: 'NT$ 2,080', desc: '925 純銀・無寶石・雕刻',
            reviews: [
              { author: '示範會員C', stars: 4, date: '2026-06-04', text: '（示範）雕工細緻，建議下單前先量戒圍。' },
              { author: '示範會員F', stars: 4, date: '2026-09-27', text: '（示範）細節做得不錯，出貨速度普通。' },
              { author: '示範會員H', stars: 3, date: '2026-03-16', text: '（示範）戒圍稍微偏緊。' },
              { author: '示範會員G', stars: 5, date: '2026-12-02', text: '（示範）包裝完整，送禮也很合適。' },
            ] },
          { id: 5, stock: 5, code: 'R05', tag: '限量', img: 'assets/image/Rings/R05.png', name: '薔薇祭壇・石榴石戒指', price: 'NT$ 2,980', desc: '925 純銀・石榴石',
            reviews: [
              { author: '示範會員A', stars: 4, date: '2026-08-15', text: '（示範）細節做得不錯，出貨速度普通。' },
            ] },
          { id: 6, stock: 12, code: 'R06', img: 'assets/image/Rings/R06.png', name: '弦月・浮雕戒指', price: 'NT$ 1,880', desc: '925 純銀・無寶石・浮雕',
            reviews: [
              { author: '示範會員B', stars: 4, date: '2026-07-09', text: '（示範）細節做得不錯，出貨速度普通。' },
              { author: '示範會員C', stars: 3, date: '2026-04-21', text: '（示範）戒圍稍微偏緊。' },
            ] },
          { id: 7, stock: 19, code: 'R07', img: 'assets/image/Rings/R07.png', name: '王徽・古銀印戒', price: 'NT$ 980', desc: '合金・無寶石',
            reviews: [
              { author: '示範會員C', stars: 5, date: '2026-05-28', text: '（示範）實品和照片很接近，整體風格很喜歡。' },
            ] },
        ],
      }
    ],
  },
  {
    id: 'necklaces', code: 'N', name: '項鍊',
    subs: [
      {
        id: 'necklaces', name: '項鍊',
        products: [
          { id: 8, stock: 18, code: 'N01', tag: 'NEW', img: 'assets/image/Necklaces/N01.png', name: '黑曜荊棘・十字項鍊', price: 'NT$ 3,280', desc: '925 純銀・黑瑪瑙',
            reviews: [
              { author: '示範會員D', stars: 5, date: '2026-08-03', text: '（示範）包裝完整，送禮也很合適。' },
              { author: '示範會員A', stars: 3, date: '2026-02-24', text: '（示範）戴久了覺得稍重。' },
              { author: '示範會員E', stars: 3, date: '2026-05-12', text: '（示範）外型好看，不過比想像中小一點。' },
              { author: '示範會員H', stars: 4, date: '2026-11-18', text: '（示範）質感好，希望之後有更多款式。' },
            ] },
          { id: 9, stock: 4, code: 'N02', tag: '限量', img: 'assets/image/Necklaces/N02.png', name: '血淚・石榴石墜鍊', price: 'NT$ 2,680', desc: '925 純銀・石榴石',
            reviews: [
              { author: '示範會員H', stars: 3, date: '2026-09-05', text: '（示範）戴久了覺得稍重。' },
              { author: '示範會員B', stars: 3, date: '2026-04-09', text: '（示範）外型好看，不過比想像中小一點。' },
            ] },
          { id: 10, stock: 12, code: 'N03', tag: 'NEW', img: 'assets/image/Necklaces/N03.png', name: '夜蝠・展翼項鍊', price: 'NT$ 2,180', desc: '925 純銀',
            reviews: [
              { author: '示範會員D', stars: 3, date: '2026-04-26', text: '（示範）戴久了覺得稍重。' },
              { author: '示範會員A', stars: 5, date: '2026-07-18', text: '（示範）實品和照片很接近，整體風格很喜歡。' },
              { author: '示範會員F', stars: 5, date: '2026-12-06', text: '（示範）包裝完整，送禮也很合適。' },
              { author: '示範會員B', stars: 3, date: '2026-02-08', text: '（示範）外型好看，不過比想像中小一點。' },
              { author: '示範會員C', stars: 4, date: '2026-10-14', text: '（示範）墜飾很亮眼，扣頭有點小。' },
            ] },
          { id: 11, stock: 9, code: 'N04', img: 'assets/image/Necklaces/N04.png', name: '聖堂・哥德拱門項鍊', price: 'NT$ 2,880', desc: '925 純銀・紫水晶',
            reviews: [
              { author: '示範會員E', stars: 5, date: '2026-10-29', text: '（示範）實品和照片很接近，整體風格很喜歡。' },
              { author: '示範會員D', stars: 3, date: '2026-03-19', text: '（示範）外型好看，不過比想像中小一點。' },
              { author: '示範會員A', stars: 4, date: '2026-07-02', text: '（示範）墜飾很亮眼，扣頭有點小。' },
            ] },
          { id: 12, stock: 11, code: 'N05', img: 'assets/image/Necklaces/N05.png', name: '荊棘・纏繞頸鍊', price: 'NT$ 1,380', desc: '316L 醫療鋼',
            reviews: [
              { author: '示範會員C', stars: 4, date: '2026-08-21', text: '（示範）細節做得不錯，出貨速度普通。' },
              { author: '示範會員F', stars: 4, date: '2026-11-02', text: '（示範）質感好，希望之後有更多款式。' },
              { author: '示範會員E', stars: 3, date: '2026-03-28', text: '（示範）戴久了覺得稍重。' },
              { author: '示範會員D', stars: 3, date: '2026-06-11', text: '（示範）外型好看，不過比想像中小一點。' },
            ] },
        ],
      },
    ],
  },
  {
    id: 'earrings', code: 'E', name: '耳環',
    subs: [
      {
        id: 'earrings', name: '耳環',
        products: [
         { id: 13, stock: 14, code: 'E01', tag: 'NEW', img: 'assets/image/Earrings/E01.png', name: '暮紫・薔薇耳飾', price: 'NT$ 2,180', desc: '925 純銀・紫水晶',
            reviews: [
              { author: '示範會員A', stars: 5, date: '2026-06-27', text: '（示範）實品和照片很接近，整體風格很喜歡。' },
              { author: '示範會員G', stars: 3, date: '2026-03-14', text: '（示範）戴一整天耳朵有點痠。' },
              { author: '示範會員D', stars: 5, date: '2026-09-16', text: '（示範）垂墜感很好，拍照很上相。' },
            ] },
         { id: 14, stock: 16, code: 'E02', img: 'assets/image/Earrings/E02.png', name: '血滴・石榴石垂墜耳環', price: 'NT$ 1,980', desc: '925 純銀・石榴石',
            reviews: [
              { author: '示範會員A', stars: 3, date: '2026-04-18', text: '（示範）外型好看，不過比想像中小一點。' },
              { author: '示範會員H', stars: 5, date: '2026-07-15', text: '（示範）實品和照片很接近，整體風格很喜歡。' },
              { author: '示範會員C', stars: 5, date: '2026-10-03', text: '（示範）垂墜感很好，拍照很上相。' },
            ] },
         { id: 15, stock: 17, code: 'E03', tag: 'NEW', img: 'assets/image/Earrings/E03.png', name: '荊棘・耳骨夾（單只）', price: 'NT$ 880', desc: '925 純銀',
            reviews: [
              { author: '示範會員G', stars: 4, date: '2026-08-19', text: '（示範）質感好，希望之後有更多款式。' },
              { author: '示範會員H', stars: 5, date: '2026-11-29', text: '（示範）包裝完整，送禮也很合適。' },
              { author: '示範會員D', stars: 5, date: '2026-05-07', text: '（示範）實品和照片很接近，整體風格很喜歡。' },
              { author: '示範會員B', stars: 3, date: '2026-02-16', text: '（示範）外型好看，不過比想像中小一點。' },
            ] },
         { id: 16, stock: 5, code: 'E04', tag: '限量', img: 'assets/image/Earrings/E04.png', name: '聖十字・長版耳鍊', price: 'NT$ 1,880', desc: '925 純銀・黑瑪瑙',
            reviews: [
              { author: '示範會員C', stars: 5, date: '2026-06-09', text: '（示範）包裝完整，送禮也很合適。' },
              { author: '示範會員H', stars: 3, date: '2026-03-02', text: '（示範）戴一整天耳朵有點痠。' },
              { author: '示範會員F', stars: 4, date: '2026-09-22', text: '（示範）質感好，希望之後有更多款式。' },
            ] },
         { id: 17, stock: 8, code: 'E05', img: 'assets/image/Earrings/E05.png', name: '月影・彎月耳環', price: 'NT$ 1,280', desc: '925 純銀',
            reviews: [
              { author: '示範會員E', stars: 5, date: '2026-08-11', text: '（示範）垂墜感很好，拍照很上相。' },
            ] },
        ],
      },

    ],
  },
  {
    id: 'brooches', code: 'B', name: '胸針',
    subs: [
      {
        id: 'brooches', name: '胸針',
        products: [
         { id: 18, stock: 12, code: 'B01', tag: 'NEW', img: 'assets/image/Brooches/B01.png', name: '夜翼・銀蝠胸針', price: 'NT$ 1,680', desc: '925 純銀',
            reviews: [
              { author: '示範會員G', stars: 5, date: '2026-05-15', text: '（示範）別在外套上很吸睛。' },
              { author: '示範會員C', stars: 4, date: '2026-02-19', text: '（示範）細節做得不錯，出貨速度普通。' },
              { author: '示範會員H', stars: 4, date: '2026-08-06', text: '（示範）質感好，希望之後有更多款式。' },
              { author: '示範會員D', stars: 5, date: '2026-10-21', text: '（示範）實品和照片很接近，整體風格很喜歡。' },
              { author: '示範會員E', stars: 5, date: '2026-12-09', text: '（示範）包裝完整，送禮也很合適。' },
            ] },
         { id: 19, stock: 4, code: 'B02', tag: '限量', img: 'assets/image/Brooches/B02.png', name: '荊棘・薔薇胸針', price: 'NT$ 1,880', desc: '925 純銀・石榴石',
            reviews: [
              { author: '示範會員A', stars: 4, date: '2026-06-22', text: '（示範）細節做得不錯，出貨速度普通。' },
              { author: '示範會員D', stars: 4, date: '2026-09-14', text: '（示範）質感好，希望之後有更多款式。' },
              { author: '示範會員H', stars: 3, date: '2026-03-11', text: '（示範）外型好看，不過比想像中小一點。' },
            ] },
         { id: 20, stock: 15, code: 'B03', img: 'assets/image/Brooches/B03.png', name: '渡鴉・羽翼胸針', price: 'NT$ 880', desc: '合金・無寶石',
            reviews: [
              { author: '示範會員D', stars: 3, date: '2026-02-04', text: '（示範）外型好看，不過比想像中小一點。' },
              { author: '示範會員G', stars: 4, date: '2026-05-24', text: '（示範）質感好，希望之後有更多款式。' },
              { author: '示範會員B', stars: 5, date: '2026-08-27', text: '（示範）別在外套上很吸睛。' },
              { author: '示範會員E', stars: 4, date: '2026-11-14', text: '（示範）別針扣得穩，薄布料會稍微下垂。' },
            ] },
        ],
      },
    ],
  },
  {
    id: 'belt_buckles', code: 'BK', name: '皮帶扣',
    subs: [
      {
        id: 'belt_buckles', name: '皮帶扣',
        products: [
         { id: 21, stock: 8, code: 'BK01', tag: 'NEW', img: 'assets/image/Belt_Buckles/BK01.png', name: '薔薇祭壇・雕花皮帶扣', price: 'NT$ 1,980', desc: '黃銅（古銀處理）',
            reviews: [
              { author: '示範會員B', stars: 5, date: '2026-01-22', text: '（示範）實品和照片很接近，整體風格很喜歡。' },
              { author: '示範會員G', stars: 3, date: '2026-04-17', text: '（示範）外型好看，不過比想像中小一點。' },
              { author: '示範會員A', stars: 4, date: '2026-07-11', text: '（示範）紋路清楚，份量扎實。' },
              { author: '示範會員F', stars: 4, date: '2026-09-29', text: '（示範）細節做得不錯，出貨速度普通。' },
              { author: '示範會員H', stars: 5, date: '2026-12-01', text: '（示範）扣上皮帶後整體造型加分很多。' },
            ] },
         { id: 22, stock: 10, code: 'BK02', img: 'assets/image/Belt_Buckles/BK02.png', name: '夜蝠・展翼皮帶扣', price: 'NT$ 1,480', desc: '合金',
            reviews: [
              { author: '示範會員A', stars: 3, date: '2026-06-15', text: '（示範）外型好看，不過比想像中小一點。' },
            ] },
         { id: 23, stock: 6, code: 'BK03', tag: '限量', img: 'assets/image/Belt_Buckles/BK03.png', name: '荊棘十字・方形皮帶扣', price: 'NT$ 1,680', desc: '316L 不鏽鋼',
            reviews: [
              { author: '示範會員E', stars: 4, date: '2026-07-26', text: '（示範）細節做得不錯，出貨速度普通。' },
              { author: '示範會員A', stars: 4, date: '2026-10-11', text: '（示範）質感好，希望之後有更多款式。' },
            ] },
        ],
      },
    ],
  },
  {
    id: 'nose_rings', code: 'NR', name: '鼻環',
    subs: [
      {
        id: 'nose_rings', name: '鼻環',
        products: [
         { id: 24, stock: 12, code: 'NR01', tag: 'NEW', spec: '20G / 6mm', img: 'assets/image/Nose_Rings/NR01.png', name: '暗夜・石榴石鼻釘', price: 'NT$ 580', desc: '植入級鈦・石榴石',
            reviews: [
              { author: '示範會員B', stars: 4, date: '2026-05-06', text: '（示範）尺寸剛好，建議先確認規格。' },
              { author: '示範會員E', stars: 3, date: '2026-08-31', text: '（示範）外型好看，不過比想像中小一點。' },
            ] },
         { id: 25, stock: 5, code: 'NR02', tag: '限量', spec: '20G / 8mm', img: 'assets/image/Nose_Rings/NR02.png', name: '荊棘・開口鼻環', price: 'NT$ 480', desc: '316L 醫療鋼',
            reviews: [
              { author: '示範會員H', stars: 3, date: '2026-01-31', text: '（示範）外型好看，不過比想像中小一點。' },
              { author: '示範會員D', stars: 5, date: '2026-04-04', text: '（示範）包裝完整，送禮也很合適。' },
              { author: '示範會員F', stars: 4, date: '2026-06-29', text: '（示範）細節做得不錯，出貨速度普通。' },
              { author: '示範會員G', stars: 3, date: '2026-09-09', text: '（示範）剛戴上需要花點時間調整。' },
              { author: '示範會員E', stars: 4, date: '2026-11-21', text: '（示範）質感好，希望之後有更多款式。' },
            ] },
         { id: 26, stock: 0, code: 'NR03', tag: '售完', spec: '20G / 8mm', img: 'assets/image/Nose_Rings/NR03.png', name: '新月・鼻環', price: 'NT$ 680', desc: '植入級鈦',
            reviews: [
              { author: '示範會員D', stars: 4, date: '2026-03-23', text: '（示範）細節做得不錯，出貨速度普通。' },
              { author: '示範會員E', stars: 5, date: '2026-07-19', text: '（示範）小巧精緻，很好搭配。' },
            ] },
         { id: 27, stock: 17, code: 'NR04', tag: 'NEW', spec: '一體式夾環', img: 'assets/image/Nose_Rings/NR04.png', name: '免穿孔・夾式鼻環', price: 'NT$ 380', desc: '合金',
            reviews: [
              { author: '示範會員H', stars: 3, date: '2026-07-07', text: '（示範）剛戴上需要花點時間調整。' },
              { author: '示範會員C', stars: 4, date: '2026-10-25', text: '（示範）尺寸剛好，建議先確認規格。' },
            ] },
        ],
      },
    ],
  },
  {
    id: 'hair_accessories', code: 'H', name: '髮飾',
    subs: [
      {
        id: 'hair_accessories', name: '髮飾',
        products: [
         { id: 28, stock: 14, code: 'H01', tag: 'NEW', img: 'assets/image/Hair_Accessories/H01.png', name: '薔薇祭壇・雕花髮梳', price: 'NT$ 1,480', desc: '合金（古銅處理）',
            reviews: [
              { author: '示範會員C', stars: 5, date: '2026-05-14', text: '（示範）實品和照片很接近，整體風格很喜歡。' },
              { author: '示範會員B', stars: 4, date: '2026-08-17', text: '（示範）細節做得不錯，出貨速度普通。' },
              { author: '示範會員A', stars: 5, date: '2026-11-11', text: '（示範）包裝完整，送禮也很合適。' },
            ] },
         { id: 29, stock: 5, code: 'H02', tag: '限量', img: 'assets/image/Hair_Accessories/H02.png', name: '荊棘・王冠髮箍', price: 'NT$ 1,680', desc: '合金・無寶石',
            reviews: [
              { author: '示範會員B', stars: 5, date: '2026-02-15', text: '（示範）實品和照片很接近，整體風格很喜歡。' },
              { author: '示範會員H', stars: 3, date: '2026-06-02', text: '（示範）髮量少的人可能容易滑。' },
              { author: '示範會員G', stars: 3, date: '2026-09-18', text: '（示範）外型好看，不過比想像中小一點。' },
            ] },
         { id: 30, stock: 10, code: 'H03', img: 'assets/image/Hair_Accessories/H03.png', name: '夜蝠・展翼髮夾', price: 'NT$ 780', desc: '合金',
            reviews: [
              { author: '示範會員C', stars: 3, date: '2026-03-08', text: '（示範）外型好看，不過比想像中小一點。' },
              { author: '示範會員G', stars: 5, date: '2026-05-21', text: '（示範）包裝完整，送禮也很合適。' },
              { author: '示範會員A', stars: 3, date: '2026-09-01', text: '（示範）髮量少的人可能容易滑。' },
              { author: '示範會員B', stars: 5, date: '2026-12-04', text: '（示範）實品和照片很接近，整體風格很喜歡。' },
            ] },
         { id: 31, stock: 8, code: 'H04', img: 'assets/image/Hair_Accessories/H04.png', name: '血淚・石榴石髮簪', price: 'NT$ 1,980', desc: '925 純銀・石榴石',
            reviews: [
              { author: '示範會員D', stars: 5, date: '2026-06-19', text: '（示範）實品和照片很接近，整體風格很喜歡。' },
              { author: '示範會員A', stars: 4, date: '2026-10-16', text: '（示範）細節做得不錯，出貨速度普通。' },
            ] },
          { id: 32, stock: 12, code: 'H05', tag: 'NEW', img: 'assets/image/Hair_Accessories/H05.png', name: '暗十字・長版髮夾組（2 入）', price: 'NT$ 880', desc: '316L 醫療鋼',
            reviews: [
              { author: '示範會員H', stars: 5, date: '2026-08-23', text: '（示範）包裝完整，送禮也很合適。' },
              { author: '示範會員F', stars: 3, date: '2026-11-26', text: '（示範）髮量少的人可能容易滑。' },
            ] },
         { id: 33, stock: 0, code: 'H06', tag: '售完', img: 'assets/image/Hair_Accessories/H06.png', name: '蕾絲・薔薇髮帶', price: 'NT$ 980', desc: '布料・合金配件',
            reviews: [
              { author: '示範會員H', stars: 5, date: '2026-12-13', text: '（示範）實品和照片很接近，整體風格很喜歡。' },
              { author: '示範會員E', stars: 3, date: '2026-11-07', text: '（示範）髮量少的人可能容易滑。' },
              { author: '示範會員C', stars: 4, date: '2026-10-19', text: '（示範）質感好，希望之後有更多款式。' },
              { author: '示範會員A', stars: 4, date: '2026-05-03', text: '（示範）髮量多也夾得住，花紋好看。' },
              { author: '示範會員B', stars: 4, date: '2026-01-29', text: '（示範）細節做得不錯，出貨速度普通。' },
            ] },
        ],
      },
    ],
  },
];

const BESTSELLER_IDS = [1, 5, 11, 17, 23, 30];

const siteRoot = new URL('../../', document.currentScript.src);
for (const category of CATEGORIES) {
  for (const sub of category.subs) {
    for (const product of sub.products) {
      product.categoryCode = category.code;
      product.img = new URL(product.img, siteRoot).href;
    }
  }
}