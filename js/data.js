const CATEGORIES = [
  {
    id: 'rings', name: '戒指',
    subs: [
      {
        id: 'rings', name: '戒指',
        products: [
          { id: 1,  img: 'image/Rings/R01.png', name: '血誓・石榴石戒指', price: 'NT$ 2,480', desc: '925 純銀・石榴石'},
          { id: 2,  img: 'image/Rings/R02.png', name: '夜幕・黑瑪瑙印戒', price: 'NT$ 2,280', desc: '925 純銀・黑瑪瑙'},
          { id: 3,  img: 'image/Rings/R03.png', name: '聖堂・紫水晶戒指', price: 'NT$ 2,680', desc: '925 純銀・紫水晶'},
          { id: 4,  img: 'image/Rings/R04.png', name: '渡鴉・雕刻戒指', price: 'NT$ 2,080', desc: '925 純銀・無寶石・雕刻'},
          { id: 5,  img: 'image/Rings/R05.png', name: '薔薇祭壇・石榴石戒指', price: 'NT$ 2,980', desc: '925 純銀・石榴石'},
          { id: 6,  img: 'image/Rings/R06.png', name: '弦月・浮雕戒指', price: 'NT$ 1,880', desc: '925 純銀・無寶石・浮雕'},
          { id: 7,  img: 'image/Rings/R07.png', name: '王徽・古銀印戒', price: 'NT$ 980', desc: '合金・無寶石'},
        ],
      }
    ],
  },
  {
    id: 'necklaces', name: '項鍊',
    subs: [
      {
        id: 'necklaces', name: '項鍊',
        products: [
          { id: 8,  img: 'image/Necklaces/N01.png', name: '黑曜荊棘・十字項鍊', price: 'NT$ 3,280', desc: '925 純銀・黑瑪瑙'}, 
          { id: 9, img: 'image/Necklaces/N02.png', name: '血淚・石榴石墜鍊', price: 'NT$ 2,680', desc: '925 純銀・石榴石' },
          { id: 10, img: 'image/Necklaces/N03.png', name: '夜蝠・展翼項鍊', price: 'NT$ 2,180', desc: '925 純銀' },
          { id: 11, img: 'image/Necklaces/N04.png', name: '聖堂・哥德拱門項鍊', price: 'NT$ 2,880', desc: '925 純銀・紫水晶' },
          { id: 12, img: 'image/Necklaces/N05.png', name: '荊棘・纏繞頸鍊', price: 'NT$ 1,380', desc: '316L 醫療鋼' },
        ],
      },
    ],
  },
  {
    id: 'earrings', name: '耳環',
    subs: [
      {
        id: 'earrings', name: '耳環',
        products: [
         { id: 13,  img: 'image/Earrings/E01.png', name: '暮紫・薔薇耳飾', price: 'NT$ 2,180', desc: '925 純銀・紫水晶' },
         { id: 14, img: 'image/Earrings/E02.png', name: '血滴・石榴石垂墜耳環', price: 'NT$ 1,980', desc: '925 純銀・石榴石' },
         { id: 15, img: 'image/Earrings/E03.png', name: '荊棘・耳骨夾（單只）', price: 'NT$ 880', desc: '925 純銀' },
         { id: 16, img: 'image/Earrings/E04.png', name: '聖十字・長版耳鍊', price: 'NT$ 1,880', desc: '925 純銀・黑瑪瑙' },
         { id: 17, img: 'image/Earrings/E05.png', name: '月影・彎月耳環', price: 'NT$ 1,280', desc: '925 純銀' },
        ],
      },
      
    ],
  },
  {
    id: 'brooches', name: '胸針',
    subs: [
      {
        id: 'brooches', name: '胸針',
        products: [
         { id: 18,  img: 'image/Brooches/B01.png', name: '夜翼・銀蝠胸針', price: 'NT$ 1,680', desc: '925 純銀' },
         { id: 19, img: 'image/Brooches/B02.png', name: '荊棘・薔薇胸針', price: 'NT$ 1,880', desc: '925 純銀・石榴石' },
         { id: 20, img: 'image/Brooches/B03.png', name: '渡鴉・羽翼胸針', price: 'NT$ 880', desc: '合金・無寶石' },
        ],
      },
    ],
  },
  {
    id: 'belt_buckles', name: '皮帶扣',
    subs: [
      {
        id: 'belt_buckles', name: '皮帶扣',
        products: [
         { id: 21,  img: 'image/Belt_Buckles/BK01.png', name: '薔薇祭壇・雕花皮帶扣', price: 'NT$ 1,980', desc: '黃銅（古銀處理）' },
         { id: 22, img: 'image/Belt_Buckles/BK02.png', name: '夜蝠・展翼皮帶扣', price: 'NT$ 1,480', desc: '合金' },
         { id: 23, img: 'image/Belt_Buckles/BK03.png', name: '荊棘十字・方形皮帶扣', price: 'NT$ 1,680', desc: '316L不鏽鋼' },
        ],
      },
    ],
  },
  {
    id: 'nose_rings', name: '鼻環',
    subs: [
      {
        id: 'nose_rings', name: '鼻環',
        products: [
         { id: 24,  img: 'image/Nose_Rings/NR01.png', name: '暗夜・石榴石鼻釘', price: 'NT$ 580', desc: '植入級鈦・石榴石' },
         { id: 25, img: 'image/Nose_Rings/NR02.png', name: '荊棘・開口鼻環', price: 'NT$ 480', desc: '316L 醫療鋼' },
         { id: 26, img: 'image/Nose_Rings/NR03.png', name: '新月・鼻環', price: 'NT$ 680', desc: '植入級鈦' },
         { id: 27, img: 'image/Nose_Rings/NR04.png', name: '免穿孔・夾式鼻環', price: 'NT$ 380', desc: '合金' },
        ],
      },
    ],
  },
  {
    id: 'hair_accessories', name: '髮飾',
    subs: [
      {
        id: 'hair_accessories', name: '髮飾',
        products: [
         { id: 28,  img: 'image/Hair_Accessories/H01.png', name: '薔薇祭壇・雕花髮梳', price: 'NT$ 1,480', desc: '合金（古銅處理） ' },
         { id: 29, img: 'image/Hair_Accessories/H02.png', name: '荊棘・王冠髮箍', price: 'NT$ 1,680', desc: '合金・無寶石' },
         { id: 30, img: 'image/Hair_Accessories/H03.png', name: '夜蝠・展翼髮夾', price: 'NT$ 780', desc: '合金' },
         { id: 31, img: 'image/Hair_Accessories/H04.png', name: '血淚・石榴石髮簪', price: 'NT$ 1,980', desc: '925 純銀・石榴石' },
          { id: 32, img: 'image/Hair_Accessories/H05.png', name: '暗十字・長版髮夾組(2入)', price: 'NT$ 880', desc: '316L 醫療鋼' },
         { id: 33, img: 'image/Hair_Accessories/H06.png', name: '蕾絲・薔薇髮帶', price: 'NT$ 980', desc: '布料・合金配件' },
        ],
      },
    ],
  },
];

const BESTSELLER_IDS = [1, 5, 11, 17, 23, 30];