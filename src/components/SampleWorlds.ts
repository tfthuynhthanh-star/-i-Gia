import { InteractiveWorld } from '../types';

export const SAMPLE_WORLDS: InteractiveWorld[] = [
  {
    name: "Lạc Việt Thần Thoại",
    genre: "xianxia",
    subtitle: "Kỷ Nguyên Thần Long Đốn Ngộ",
    description: "Một giang sơn thượng cổ hư cấu lấy cảm hứng từ nền văn minh lúa nước Đông Sơn, linh vật Long Phượng và thuật luyện khí tu tiên huyền huyễn.",
    loreOverview: "Từ thuở hỗn mang khai thiên lập địa, Thần Long và Thác Phượng đã giao hòa linh khí tạo nên giang sơn Lạc Việt. Trải qua vạn năm tu tiên, linh khí tích tụ ban cho con người pháp thuật chống chọi tà ma hung thú phương Bắc. Nơi đây các bộ lạc rèn luyện phi kiếm bằng đồng thau, khai mở huyệt vị lúa thần, hô phong hoán vũ duy trì thái hòa.",
    creationTimeStr: "Trước Công Nguyên Linh Kỷ thứ 999",
    dominantRaces: ["Nhân Tộc Lạc Việt", "Bạch Hạc Thần Tộc", "Thủy Lân Long Tộc"],
    mapThemeColor: "#10b981",
    history: [
      {
        year: "Tinh Kỷ thứ 1",
        title: "Long Phượng Giao Hòa",
        description: "Hỗn Nguyên Quy Nhất, Thần Long hóa biển đông trấn giữ, Thác Phượng hóa rặng phong sơn che chở Lạc Việt."
      },
      {
        year: "Linh Kỷ thứ 120",
        title: "Đôn Chúc Luyện Đồng Thau",
        description: "Thần khí Trống Đồng Ngọc Lũ đầu tiên được đúc, thanh vang thấu cửu trùng thiên đất trời, trấn giữ cương thổ."
      },
      {
        year: "Huyền Kỷ thứ 500",
        title: "Bắc Ma Xâm Lăng Chi Chiến",
        description: "Cơ giới tà ma dấy binh áp đảo, vương triều Lạc Việt cùng Bạch Hạc Sơn kết liên thủ lập kết giới Hồng Sa dẹp loạn."
      }
    ],
    factions: [
      {
        id: "fac-1",
        name: "Bạch Hạc Linh Sơn",
        description: "Môn phái luyện kiếm khí cổ kính ngự ở đỉnh thiêng mây phủ, chuyên phong ấn cổ ma phương Bắc.",
        leader: "Hạc Tiên Sinh",
        alignment: "Holy",
        powerLevel: 95,
        crestEmoji: "🕊️",
        baseLocationName: "Thiên Đỉnh Hạc Cung",
        coordinates: { x: 30, y: 25 }
      },
      {
        id: "fac-2",
        name: "Lĩnh Nam Thành Bang",
        description: "Liên minh các bộ tộc võ lâm trung nghĩa, nổi danh tài bắn nỏ đồng thiên cơ thần sấm.",
        leader: "Hùng Nghị Vương",
        alignment: "Neutral",
        powerLevel: 88,
        crestEmoji: "🛡️",
        baseLocationName: "Mê Linh Thành",
        coordinates: { x: 50, y: 65 }
      },
      {
        id: "fac-3",
        name: "Xích Quỷ Thủy Tộc",
        description: "Tộc nhân sống ven duyên hải, được thừa hưởng chân truyền hô风hoán vũ của Thần Long cứu nhân độ thế.",
        leader: "Uẩn Long Thần",
        alignment: "Holy",
        powerLevel: 91,
        crestEmoji: "🐉",
        baseLocationName: "Hạ Long Hải Ngục",
        coordinates: { x: 75, y: 45 }
      }
    ],
    landmarks: [
      {
        id: "lm-1",
        name: "Ngọc Lũ Điện",
        type: "Tower",
        description: "Lâu đài đặt chiếc Trống Đồng khổng lồ chứa long mạch quốc gia, vang lên khi đất nước gặp nguy nguy.",
        coordinates: { x: 52, y: 55 }
      },
      {
        id: "lm-2",
        name: "Núi Nghĩa Lĩnh",
        type: "Mountain",
        description: "Ngọn núi tổ tiên thần thánh nơi tổ chức đại lễ tế tiên phong và tụ hội linh lực đất trời.",
        coordinates: { x: 35, y: 35 }
      },
      {
        id: "lm-3",
        name: "Phế tích Luy Lâu",
        type: "Ruins",
        description: "Tàn tích phế tích phong ấn Viễn Cổ Quỷ Thần từ ngàn năm trước, xung quanh linh khí hỗn tạp.",
        coordinates: { x: 70, y: 30 }
      },
      {
        id: "lm-4",
        name: "Hồ Hoàn Kiếm Thần Hải",
        type: "Lake",
        description: "Hồ nước thiêng giấu thanh gươm Thuận Thiên báu vật cứu thế của Long Vương.",
        coordinates: { x: 55, y: 78 }
      }
    ],
    magicItems: [
      {
        name: "Thuận Thiên Chân Kiếm",
        rarity: "Legendary",
        description: "Thanh kiếm rèn từ râu rồng vàng rực, chỉ có người định mệnh cứu độ chúng sinh mới cầm nổi.",
        ability: "Trảm đứt trăm vạn binh linh cốt, phá giải toàn bộ các quỷ trận phong ấn hắc ám."
      },
      {
        name: "Thần Nỏ Liên Châu",
        rarity: "Epic",
        description: "Chiếc nỏ thần làm từ móng rùa vàng khổng lồ, chế tác tinh xảo bằng đồng cổ.",
        ability: "Đồng loạt bắn ngàn mũi tên uy lực sấm sét quét sạch kẻ thù phương xa."
      }
    ]
  },
  {
    name: "Neo-Sài Gòn 3026",
    genre: "cyberpunk",
    subtitle: "Rạng Đông Trong Khói Nhạt",
    description: "Sau thảm họa đại lọc khí quyển toàn cầu, Sài Gòn chuyển thành một siêu đô thị bán cơ dẫn khổng lồ, nơi đèn neon chói lòa và công nghệ số ngập tràn ngứa ngáy thế gian.",
    loreOverview: "Tại Neo-Sài Gòn năm 3026, các tập đoàn đa quốc gia nắm giữ vương quyền số qua mạng lưới cáp quang cấy rễ thần kinh. Người lao động ở các Tầng Thấp sinh hoạt dưới làn sương khói acid mờ ảo, tìm chân lý giữa các mạch điện sinh học, trong khi Giới Thượng Lưu trị vì các Tầng Khói siêu cao tầng tắm nắng mặt trời thủy tinh.",
    creationTimeStr: "Kỷ Nguyên Cyborg 23.9",
    dominantRaces: ["Nhân Tộc Cơ Thể Số", "Trí Tuệ Nhân Tạo (AI Sĩ)", "Cyborg Cải Tiến"],
    mapThemeColor: "#ec4899",
    history: [
      {
        year: "Năm 2980",
        title: "Cuộc Tổng Sáng Tạo Toàn Cầu",
        description: "Mạng lưới kết nối ý thức trung ương được phóng lên bầu trời bán cầu nam, chấm dứt kỷ nguyên tiền tệ bằng giấy."
      },
      {
        year: "Năm 3010",
        title: "Cuộc bạo động Độc Lập Hacker",
        description: "Hacker khu Chợ Lớn bẻ khóa chip kiểm soát cảm xúc quốc gia, giành quyền tự chủ số cho Tầng Dưới."
      }
    ],
    factions: [
      {
        id: "fac-4",
        name: "VinaVention Corp",
        description: "Siêu tập đoàn công nghệ sinh học kiểm soát mạch nước sạch và chip cấy ghép mắt võng mạc ảo ảnh.",
        leader: "CEO Phạm Hoàng Nhật",
        alignment: "Dark",
        powerLevel: 98,
        crestEmoji: "🗼",
        baseLocationName: "Tòa tháp Gương Bitexco 3",
        coordinates: { x: 75, y: 70 }
      },
      {
        id: "fac-5",
        name: "Chợ Lớn Ronins",
        description: "Nhóm võ sĩ cơ khí lang thang ở tầng hầm băm nát tường lửa phi chính phủ cứu giúp cơ dân nghèo.",
        leader: "Đao khách Ba Chớp",
        alignment: "Chaos",
        powerLevel: 80,
        crestEmoji: "🏍️",
        baseLocationName: "Hầm Bạt Gió Chợ Lớn",
        coordinates: { x: 25, y: 65 }
      }
    ],
    landmarks: [
      {
        id: "lm-5",
        name: "Tổng Kho Ký Ức Ảo",
        type: "Tower",
        description: "Nơi lưu ký ứng của hàng triệu Linh hồn đã quá cố dưới dạng tệp nén lượng tử lung linh.",
        coordinates: { x: 75, y: 55 }
      },
      {
        id: "lm-6",
        name: "Cầu Sương Mù Thủ Thiêm",
        type: "City",
        description: "Chiếc cầu lơ lửng kết nối Tầng Trên giàu sang sáng rực và bờ đông tăm tối đầy bụi phóng xạ.",
        coordinates: { x: 60, y: 78 }
      },
      {
        id: "lm-7",
        name: "Vực Sâu Phế Thải Bán Dẫn",
        type: "Abyss",
        description: "Hẻm vực khổng lồ sâu hun hút chứa hàng tấn rác điện tử và các cỗ robot cổ lỗi thời bò lẻ loi.",
        coordinates: { x: 20, y: 35 }
      }
    ],
    magicItems: [
      {
        name: "Chip Khử Tà Nguyên Thủy",
        rarity: "Legendary",
        description: "Mẫu bán dẫn thí nghiệm bí mật năm 3000 chứa thần thức hoàn chỉnh của người lập trình huyền thoại.",
        ability: "Vô hiệu hóa tức thời mọi hệ thống súng quét laser an ninh tập đoàn và tái khởi tạo vạn vật."
      }
    ]
  }
];
