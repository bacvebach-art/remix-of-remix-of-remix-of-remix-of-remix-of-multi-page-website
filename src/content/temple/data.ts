// Offerings, rites, milestones and penalties of Chính Giác Cung, taken from the supplied feature document.
export type Offering = { name: string; merit: number; silver: number };
export const offeringGroups: { name: string; items: Offering[] }[] = [
  {
    "name": "Dâng hoa",
    "items": [
      {
        "name": "Bó hoa",
        "merit": 3,
        "silver": 20
      },
      {
        "name": "Lẵng hoa",
        "merit": 6,
        "silver": 40
      },
      {
        "name": "Tràng hoa",
        "merit": 12,
        "silver": 80
      },
      {
        "name": "Đàn hoa",
        "merit": 22,
        "silver": 150
      }
    ]
  },
  {
    "name": "Dâng hương",
    "items": [
      {
        "name": "Hương trầm",
        "merit": 1,
        "silver": 10
      },
      {
        "name": "Bình hương",
        "merit": 3,
        "silver": 25
      },
      {
        "name": "Đỉnh hương",
        "merit": 7,
        "silver": 50
      }
    ]
  },
  {
    "name": "Dâng đèn",
    "items": [
      {
        "name": "Đèn dầu",
        "merit": 1,
        "silver": 8
      },
      {
        "name": "Đăng sen",
        "merit": 2,
        "silver": 16
      },
      {
        "name": "Đăng cung",
        "merit": 4,
        "silver": 30
      },
      {
        "name": "Minh đăng",
        "merit": 5,
        "silver": 35
      }
    ]
  },
  {
    "name": "Dâng đồ cúng chay tịnh",
    "items": [
      {
        "name": "Mâm quả thanh đạm",
        "merit": 5,
        "silver": 35
      },
      {
        "name": "Trà tịnh",
        "merit": 3,
        "silver": 20
      },
      {
        "name": "Mâm chay",
        "merit": 12,
        "silver": 90
      }
    ]
  },
  {
    "name": "Phẩm vật dâng hiến",
    "items": [
      {
        "name": "Thư pháp",
        "merit": 4,
        "silver": 25
      },
      {
        "name": "Kinh quyển chép",
        "merit": 4,
        "silver": 35
      },
      {
        "name": "Ngọc giản",
        "merit": 6,
        "silver": 40
      },
      {
        "name": "Lụa gấm",
        "merit": 7,
        "silver": 50
      },
      {
        "name": "Cẩm bào",
        "merit": 9,
        "silver": 80
      },
      {
        "name": "Khăn lễ",
        "merit": 6,
        "silver": 35
      },
      {
        "name": "Chuông khánh nhỏ",
        "merit": 15,
        "silver": 90
      }
    ]
  },
  {
    "name": "Xướng ca/Lễ nhạc",
    "items": [
      {
        "name": "Tụng niệm",
        "merit": 5,
        "silver": 0
      },
      {
        "name": "Cổ cầm ca xướng",
        "merit": 12,
        "silver": 90
      }
    ]
  }
];
export const rites: { no: string; name: string; merit: number; gold: number; total: string }[] = [
  {
    "no": "I",
    "name": "Cầu an lễ (祈安禮)",
    "merit": 80,
    "gold": 10,
    "total": "185 hòa bạc + 10 hòa kim"
  },
  {
    "no": "II",
    "name": "Cầu duyên lễ (祈緣禮)",
    "merit": 80,
    "gold": 10,
    "total": "175 hòa bạc + 10 hòa kim"
  },
  {
    "no": "III",
    "name": "Phúc đức lễ (增福德禮)",
    "merit": 110,
    "gold": 15,
    "total": "210 hòa bạc + 15 hòa kim"
  },
  {
    "no": "IV",
    "name": "Quan lộc lễ (官祿禮)",
    "merit": 110,
    "gold": 15,
    "total": "225 hòa bạc + 15 hòa kim"
  },
  {
    "no": "V",
    "name": "Cầu tài lễ (祈財禮)",
    "merit": 75,
    "gold": 10,
    "total": "160 hòa bạc + 10 hòa kim"
  },
  {
    "no": "VI",
    "name": "Cầu tự lễ (祈嗣禮)",
    "merit": 80,
    "gold": 10,
    "total": "175 hòa bạc + 10 hòa kim"
  },
  {
    "no": "VII",
    "name": "Diên Thọ Lễ (延壽禮)",
    "merit": 150,
    "gold": 25,
    "total": "275 hòa bạc + 25 hòa kim"
  },
  {
    "no": "VIII",
    "name": "An Trạch Lễ (安宅禮)",
    "merit": 110,
    "gold": 15,
    "total": "210 hòa bạc + 15 hòa kim"
  },
  {
    "no": "IX",
    "name": "Tiêu Tai Giải Hạn Lễ (消災解厄禮)",
    "merit": 95,
    "gold": 15,
    "total": "145 hòa bạc + 15 hòa kim"
  },
  {
    "no": "X",
    "name": "An Linh Cầu Siêu Lễ (安靈超度禮)",
    "merit": 150,
    "gold": 25,
    "total": "265 hòa bạc + 25 hòa kim"
  },
  {
    "no": "XI",
    "name": "Hộ Quốc Đại lễ (護國大禮)",
    "merit": 500,
    "gold": 100,
    "total": "1500 hòa bạc + 100 hòa kim"
  }
];
export const giftTiers: { name: string; items: Offering[] }[] = [
  {
    "name": "Phàm lễ",
    "items": [
      {
        "name": "Thiện Hương (善香)",
        "silver": 20,
        "merit": 4
      },
      {
        "name": "Ngải Diệp Hương (艾叶香)",
        "silver": 20,
        "merit": 4
      },
      {
        "name": "Thanh Trà (清茶)",
        "silver": 30,
        "merit": 6
      },
      {
        "name": "Thanh Tuyền Thủy (清泉水)",
        "silver": 10,
        "merit": 2
      },
      {
        "name": "Bố Tế Cân (布祭巾)",
        "silver": 40,
        "merit": 8
      },
      {
        "name": "Tố Minh Đăng (素明灯)",
        "silver": 50,
        "merit": 10
      },
      {
        "name": "Thảo Quả Bàn (草果盘)",
        "silver": 30,
        "merit": 6
      },
      {
        "name": "Thanh Trúc Khấu (青竹扣)",
        "silver": 40,
        "merit": 8
      },
      {
        "name": "Hồng Cốc Bàn (红谷盘)",
        "silver": 30,
        "merit": 6
      },
      {
        "name": "Thanh Lê Bàn (青梨盘)",
        "silver": 30,
        "merit": 6
      },
      {
        "name": "Bạch Mễ Cao (白米糕)",
        "silver": 20,
        "merit": 4
      },
      {
        "name": "Đậu Tô Bính (豆酥饼)",
        "silver": 30,
        "merit": 6
      },
      {
        "name": "Hổ Phách Đường (琥珀糖)",
        "silver": 40,
        "merit": 8
      },
      {
        "name": "Tố Văn Thiếp (素文帖)",
        "silver": 30,
        "merit": 6
      },
      {
        "name": "Mễ Tửu Hồ (米酒壶)",
        "silver": 60,
        "merit": 11
      },
      {
        "name": "Thanh Diệp Bàn (青叶盘)",
        "silver": 20,
        "merit": 4
      },
      {
        "name": "Mộc Triện Bài (木篆牌)",
        "silver": 70,
        "merit": 12
      },
      {
        "name": "Thu Dã Cúc (秋野菊)",
        "silver": 20,
        "merit": 4
      },
      {
        "name": "Thanh Thạch Bàn (青石盘)",
        "silver": 80,
        "merit": 14
      },
      {
        "name": "Tố Bố Phiến (素布扇)",
        "silver": 50,
        "merit": 9
      },
      {
        "name": "Tùng Lộ Hương (松露香)",
        "silver": 90,
        "merit": 15
      },
      {
        "name": "Vân Thạch Cẩm (云石锦)",
        "silver": 120,
        "merit": 20
      },
      {
        "name": "Mộc Hương Châu (木香珠)",
        "silver": 80,
        "merit": 14
      },
      {
        "name": "Thanh Đào Bàn (青桃盘)",
        "silver": 40,
        "merit": 7
      },
      {
        "name": "Tử Ma Tô Bính (紫麻酥饼)",
        "silver": 60,
        "merit": 10
      },
      {
        "name": "Thanh Táo Đường (青枣糖)",
        "silver": 70,
        "merit": 12
      },
      {
        "name": "Mặc Triện Tố Chỉ (墨篆素纸)",
        "silver": 80,
        "merit": 14
      },
      {
        "name": "Lan Thảo Bàn (兰草盘)",
        "silver": 90,
        "merit": 15
      },
      {
        "name": "Cổ Đồng Thanh Chung (古铜清钟)",
        "silver": 70,
        "merit": 12
      },
      {
        "name": "Thanh Mộc Trâm (清木簪)",
        "silver": 100,
        "merit": 17
      }
    ]
  },
  {
    "name": "Quý lễ",
    "items": [
      {
        "name": "Bạch Đàn Hương Tháp (白檀香塔)",
        "silver": 250,
        "merit": 28
      },
      {
        "name": "Trầm Mộc Đan Hương (沉木丹香)",
        "silver": 300,
        "merit": 33
      },
      {
        "name": "Bích Loa Xuân (碧螺春)",
        "silver": 400,
        "merit": 44
      },
      {
        "name": "Mạt Trà Phấn (抹茶粉)",
        "silver": 350,
        "merit": 39
      },
      {
        "name": "Thanh Ngọc Khấu (青玉扣)",
        "silver": 850,
        "merit": 94
      },
      {
        "name": "Lam Ngọc Bút Giá (蓝玉笔架)",
        "silver": 900,
        "merit": 100
      },
      {
        "name": "Hổ Phách Tỳ Hưu (琥珀貔貅)",
        "silver": 1100,
        "merit": 122
      },
      {
        "name": "Bát Bảo Hạp (八宝盒)",
        "silver": 1150,
        "merit": 128
      },
      {
        "name": "Đồng Tụ Bảo Bồn (铜聚宝盆)",
        "silver": 1200,
        "merit": 133
      },
      {
        "name": "Vân Đoạn Tế Y (云缎祭衣)",
        "silver": 950,
        "merit": 105
      },
      {
        "name": "Lưu Ly Liên Đăng (琉璃莲灯)",
        "silver": 700,
        "merit": 78
      },
      {
        "name": "Kim Bích Tiên Đào (金碧仙桃)",
        "silver": 650,
        "merit": 72
      },
      {
        "name": "Kim Thủ Linh Quả (金手灵果)",
        "silver": 500,
        "merit": 56
      },
      {
        "name": "Bạch Liên Tố Tử (白莲素子)",
        "silver": 450,
        "merit": 50
      },
      {
        "name": "Thập Niên Nữ Nhi Hồng (十年女儿红)",
        "silver": 800,
        "merit": 89
      },
      {
        "name": "Tế Phẩm Tam Sinh (祭品三牲)",
        "silver": 1050,
        "merit": 117
      },
      {
        "name": "Chu Sa Ấn Nê (朱砂印泥)",
        "silver": 550,
        "merit": 61
      },
      {
        "name": "Hồng Chỉ Tấu Chương (红纸奏章)",
        "silver": 450,
        "merit": 50
      },
      {
        "name": "Huyền Thiết Môn Hoàn (玄铁门环)",
        "silver": 750,
        "merit": 83
      },
      {
        "name": "Tùng Bách Chi (松柏枝)",
        "silver": 250,
        "merit": 28
      },
      {
        "name": "Hàn Mai Tuyết Phấn (寒梅雪粉)",
        "silver": 600,
        "merit": 67
      },
      {
        "name": "Hỷ Văn Ngân Bát (喜纹银钵)",
        "silver": 750,
        "merit": 83
      },
      {
        "name": "Cổ Mộc Bái Đôn (古木拜墩)",
        "silver": 1000,
        "merit": 111
      },
      {
        "name": "Tố Bút Hạp (素笔匣)",
        "silver": 650,
        "merit": 72
      },
      {
        "name": "Kim Hạnh Tô Bính (金杏酥饼)",
        "silver": 350,
        "merit": 39
      },
      {
        "name": "Phục Linh Trà (茯苓茶)",
        "silver": 300,
        "merit": 33
      },
      {
        "name": "Thất Sắc Lễ Tiên (七色礼笺)",
        "silver": 500,
        "merit": 56
      },
      {
        "name": "Trấn Khế Hoàn (镇契环)",
        "silver": 850,
        "merit": 94
      },
      {
        "name": "Hàn Lộ Cúc (寒露菊)",
        "silver": 200,
        "merit": 22
      },
      {
        "name": "Ngân Ty Hương Nang (银丝香囊)",
        "silver": 550,
        "merit": 61
      }
    ]
  },
  {
    "name": "Thượng lễ",
    "items": [
      {
        "name": "Trầm Thủy Tôn Hương (沉水尊香)",
        "silver": 3200,
        "merit": 213
      },
      {
        "name": "Vũ Di Nham Trà (武夷岩茶)",
        "silver": 2000,
        "merit": 133
      },
      {
        "name": "Cổ Niên Phổ Trà (古年普茶)",
        "silver": 2300,
        "merit": 153
      },
      {
        "name": "Thanh Tùng Trọng Chi (青松重枝)",
        "silver": 1800,
        "merit": 120
      },
      {
        "name": "Bạch Ngọc Thanh Tuyền (白玉清泉)",
        "silver": 2800,
        "merit": 187
      },
      {
        "name": "Vân Cẩm Hoa Phục (云锦华服)",
        "silver": 3800,
        "merit": 253
      },
      {
        "name": "Tống Cẩm Nhã Cân (宋锦雅巾)",
        "silver": 2500,
        "merit": 167
      },
      {
        "name": "Cống Đoạn Chân Phủ (贡缎真铺)",
        "silver": 2400,
        "merit": 160
      },
      {
        "name": "Lăng La Trích Bích (绫罗秇璧)",
        "silver": 2200,
        "merit": 147
      },
      {
        "name": "Ngọc Tôn Vân Khuê (玉尊云圭)",
        "silver": 4600,
        "merit": 307
      },
      {
        "name": "Cổ Đồng Chân Đỉnh (古铜真鼎)",
        "silver": 5000,
        "merit": 333
      },
      {
        "name": "Thanh Thạch Cương Mộc (青石刚木)",
        "silver": 2600,
        "merit": 173
      },
      {
        "name": "Thiệu Hưng Tôn Tửu (绍兴尊酒)",
        "silver": 2500,
        "merit": 167
      },
      {
        "name": "Nữ Nhi Trọng Tửu (女儿重酒)",
        "silver": 2300,
        "merit": 153
      },
      {
        "name": "Ngự Tiên Chân Quả (御仙真果)",
        "silver": 1700,
        "merit": 113
      },
      {
        "name": "Cổ Triện Thanh Sớ (古篆清疏)",
        "silver": 2700,
        "merit": 180
      },
      {
        "name": "Tùng Yên Trọng Mặc (松烟重墨)",
        "silver": 1900,
        "merit": 127
      },
      {
        "name": "Chu Sa Minh Ấn (朱砂明印)",
        "silver": 3000,
        "merit": 200
      },
      {
        "name": "Sơn Mài Vân Bàn (漆绘云盘)",
        "silver": 2900,
        "merit": 120
      },
      {
        "name": "Đàn Hương Nhã Trâm (檀香雅簪)",
        "silver": 2200,
        "merit": 110
      },
      {
        "name": "Tỷ Ngọc Chân Khuê (璧玉真圭)",
        "silver": 4600,
        "merit": 230
      },
      {
        "name": "Tuyết Phách Tôn Ngọc (雪魄尊玉)",
        "silver": 4800,
        "merit": 240
      },
      {
        "name": "Huyền Thạch Trọng Khuê (玄石重圭)",
        "silver": 3600,
        "merit": 180
      },
      {
        "name": "Tố Ngân Nhã Cốc (素银雅斛)",
        "silver": 3200,
        "merit": 160
      },
      {
        "name": "Cổ Tiền Nhã Bàn (古钱雅盘)",
        "silver": 2800,
        "merit": 140
      },
      {
        "name": "Bạch Hào Chân Trà (白毫真茶)",
        "silver": 2500,
        "merit": 125
      },
      {
        "name": "Tuyết Sơn Nhã Trà (雪山雅茶)",
        "silver": 2400,
        "merit": 120
      },
      {
        "name": "Long Tiên Chân Hương (龙涎真香)",
        "silver": 4400,
        "merit": 220
      },
      {
        "name": "Tùng Hương Chân Thán (松香真炭)",
        "silver": 2000,
        "merit": 100
      },
      {
        "name": "Nhân Sâm Trọng Căn (人参重根)",
        "silver": 5200,
        "merit": 260
      },
      {
        "name": "Thục Cẩm Hoa Phủ (蜀锦华铺)",
        "silver": 4000,
        "merit": 200
      },
      {
        "name": "Triều La Nhã Phục (朝罗雅服)",
        "silver": 3100,
        "merit": 155
      },
      {
        "name": "Ngự Tuyên Chân Quyển (御宣真卷)",
        "silver": 3400,
        "merit": 170
      },
      {
        "name": "Đoan Nghiên Tôn Thạch (端砚尊石)",
        "silver": 3800,
        "merit": 190
      },
      {
        "name": "Hổ Phách Nhã Châu (琥珀雅珠)",
        "silver": 3700,
        "merit": 185
      },
      {
        "name": "Tuế Nguyệt Chân Tửu (岁月真酒)",
        "silver": 3500,
        "merit": 175
      },
      {
        "name": "Ngọc Bôi Nhã Tửu (玉杯雅酒)",
        "silver": 4100,
        "merit": 205
      },
      {
        "name": "Hồng Tiêu Chân Quả (红宵真果)",
        "silver": 2100,
        "merit": 105
      },
      {
        "name": "Lạc Thư Trọng Thiếp (洛书重帖)",
        "silver": 2900,
        "merit": 145
      },
      {
        "name": "Kim Ty Tôn Khung (金丝尊框)",
        "silver": 5500,
        "merit": 275
      }
    ]
  }
];
export const personalMilestones: { at: number; reward: string }[] = [
  {
    "at": 250,
    "reward": "2 lượt quay TQTP + 300 HB"
  },
  {
    "at": 500,
    "reward": "3 lượt quay TQTP + 20 HK"
  },
  {
    "at": 800,
    "reward": "1 lần hóa giải xăm Tiểu Hung + 500 HB"
  },
  {
    "at": 1100,
    "reward": "4 lượt quay TQTP + 35 HK + 1 Mật Vụ lệnh"
  },
  {
    "at": 1400,
    "reward": "Quý nhân tương trợ I + 1.000 HB"
  },
  {
    "at": 1750,
    "reward": "1 lần hóa giải xăm Đại Hung + 50 HK + 1 Ám vệ"
  },
  {
    "at": 2100,
    "reward": "Quý nhân tương trợ II + 5 lượt quay TQTP + 1 Tử sĩ"
  },
  {
    "at": 2500,
    "reward": "Quý nhân tương trợ III + 100 HK + 2 Ám vệ"
  }
];
export const clanMilestones: { at: number; reward: string }[] = [
  {
    "at": 800,
    "reward": "1.000 HB vào quỹ tộc + 1 lượt quay TQTP / người"
  },
  {
    "at": 1500,
    "reward": "30 HK vào quỹ tộc + 1 lần hóa giải xăm Tiểu Hung (quỹ chung)"
  },
  {
    "at": 2300,
    "reward": "2.500 HB + 3 Mật Vọng lệnh + 2 lượt quay TQTP/người"
  },
  {
    "at": 3200,
    "reward": "50 HK + 1 lần hóa giải xăm Đại Hung (quỹ chung) + 1 Quý nhân phù trợ I"
  },
  {
    "at": 4200,
    "reward": "2 lần hóa giải xăm Đại Hung + 5 Thị vệ + 80 HK + 2 lượt quay TQTP/người"
  },
  {
    "at": 5200,
    "reward": "3 lần hóa giải xăm Tiểu Hung + 1 Quý nhân phù trợ II + 2 Ám vệ"
  },
  {
    "at": 6300,
    "reward": "100 HK + 5.000 HB + 3 lượt quay TQTP/người + 1 Tử sĩ"
  },
  {
    "at": 7500,
    "reward": "2 lần hóa giải xăm Đại Hung + 150 HK + 8.000 HB + 1 Quý nhân phù trợ III"
  }
];
export const fortunePenalties: { no: string; penalty: string; story: string }[] = [
  {
    "no": "I",
    "penalty": "Trừ 100 CĐ gia tộc, 3 Gia đinh. Tước quyền tham gia các hoạt động lễ tế/cầu phúc trong 3 ngày.",
    "story": "Gia đinh trong nhà đã dành dụm đủ chi phí để đến nơi tốt hơn sinh sống, nay đến từ biệt. Người chơi không may trúng gió ngã bệnh, không thể tham gia các hoạt động lễ tế."
  },
  {
    "no": "II",
    "penalty": "Trừ 200 CĐ gia tộc, 5 Thị vệ. Tước quyền tham gia các hoạt động lễ tế/cầu phúc trong 5 ngày.",
    "story": "Thị vệ trong nhà đã dành dụm đủ chi phí để đến nơi tốt hơn sinh sống, nay đến từ biệt. Người chơi không may trúng gió ngã bệnh, không thể tham gia các hoạt động lễ tế."
  },
  {
    "no": "III",
    "penalty": "Trừ 300 CD gia tộc, 3 Ám vệ. Tước quyền tham gia các hoạt động lễ tế/cầu phúc trong 10 ngày",
    "story": "Ám vệ không may tử trận, không hẹn ngày về. Người chơi không may trúng gió ngã bệnh, không thể tham gia các hoạt động lễ tế."
  }
];
