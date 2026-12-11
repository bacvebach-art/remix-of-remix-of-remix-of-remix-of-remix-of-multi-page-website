import type { RefDoc } from "./types";

export const doc: RefDoc = {
  slug: "he-thong-tien-te",
  title: "Hệ thống tiền tệ",
  group: "Hệ thống",
  blocks: [
    { t: "h", l: 1, x: "HỆ THỐNG TIỀN TỆ VÀ KINH TẾ - PHỦ HÁCH HÒA" },
    { t: "h", l: 3, x: "I. Phân loại đơn vị tiền tệ" },
    { t: "h", l: 1, x: "1. HÒA KIM — GIAO DỊCH VỚI QTV" },
    {
      t: "p",
      r: [
        { b: "Công dụng chính: " },
        "Thuê NPC (tự role trong phạm vi nhất định), xác nhận hint. Xuất hiện trong hệ thống, trao đổi giữa người chơi với QTV.",
      ],
    },
    {
      t: "p",
      r: [
        { b: "Quy định giao dịch: " },
        "Người chơi chỉ được phép sử dụng Hòa Kim để giao dịch, mua bán trực tiếp với hệ thống QTV, phục vụ cho các tuyến chính án.",
      ],
    },
    { t: "p", r: [{ b: "2. HÒA BẠC — GIAO DỊCH GIỮA NGƯỜI CHƠI." }] },
    {
      t: "p",
      r: [
        { b: "Công dụng chính: " },
        "Dùng để đổi lấy thực quyền trong mạch, mua chuộc npc (sai khiến npc làm việc nhưng qtv là người điều khiển npc). Xuất hiện trong mạch, trao đổi giữa ng chơi với người chơi.",
      ],
    },
    {
      t: "p",
      r: [
        { b: "Quy định giao dịch:" },
        " Người chơi được phép sử dụng Hòa Bạc để giao dịch, mua bán, vay mượn trực tiếp với nhau (P2P) trong các hoạt động sinh hoạt và bối cảnh.",
      ],
    },
    {
      t: "p",
      r: [
        {
          b: "Lưu ý: Hai loại tiền tệ không quy đổi qua lại cho nhau (không đổi Hòa Kim sang Hòa Bạc hay ngược lại).",
        },
      ],
    },
    { t: "p", r: [{ b: "3. PHỦ BẠC — TIỀN GIẢ." }] },
    {
      t: "p",
      r: [
        { b: "Công dụng chính:" },
        " Xuất hiện như phúc lợi trong mạch, có thể lạm phát dùng để chơi đánh bạc,... tham gia hoạt động, sự kiện nhỏ lẻ trong mạch. Có thể trao đổi thành vật tư (thông qua 1 nơi phát cụ thể, theo mạch).",
      ],
    },
    {
      t: "p",
      r: [
        { b: "Quy định giao dịch: " },
        "Hoà Bạc đổi được một chiều cho Phủ Bạc, ngược lại không được. Và không thể quy đổi Phủ Bạc từ Hòa Kim. Phủ Bạc xuất hiện trong tuần 2 của quốc, có thời gian nhất định, sau đó ai đã xài “tiền giả” sẽ phải lãnh án.",
      ],
    },
    { t: "h", l: 3, x: "II. NGUỒN THU (thu nhập và bổng lộc)" },
    {
      t: "p",
      r: [
        "(Phần này sẽ được cập nhật chi tiết theo thông báo từng sự kiện hoặc mạch group, ví dụ như: bổng lộc theo phẩm cấp, phần thưởng hoàn thành nhiệm vụ từ QTV Nhiệm vụ, hoạt động kinh doanh tuyến Bách tính, hoặc thưởng nóng từ sự kiện).",
      ],
    },
    { t: "h", l: 3, x: "1. Quy đổi qua hoạt động Roleplay (Hòa Bạc)" },
    {
      t: "p",
      r: [
        "Hòa Bạc là đơn vị tiền tệ phổ thông, được thưởng trực tiếp dựa trên tần suất và khối lượng tương tác roleplay của người chơi.",
      ],
    },
    { t: "h", l: 3, x: "Tỷ lệ quy đổi tiêu chuẩn:" },
    {
      t: "l",
      i: [["1 comment (đúng quy định): 10 Hòa Bạc"], ["1 bài role (đúng quy định): 30 Hòa Bạc"]],
    },
    { t: "h", l: 3, x: "Quy định về comment và lên bài role hợp lệ:" },
    {
      t: "l",
      i: [
        ["Comment phải đúng vai, có nội dung tương tác thực sự với diễn biến cảnh."],
        [
          "Không tính các comment ngoài vai (#lề) hoặc comment spam. Comment đúng quy định phải có tối thiểu 50 chữ (5 dòng trên điện thoại, 3 dòng trên máy tính) mới được tính là hợp lệ.",
        ],
        [
          "Người lên bài role phải đủ các nội dung chính: Thời gian, địa điểm, đồng diễn, ký chức và nội dung tối thiểu 10 dòng.",
        ],
      ],
    },
    { t: "h", l: 3, x: "2. Quy đổi thành tích và nhiệm vụ đặc biệt (Hòa Kim)" },
    {
      t: "p",
      r: [
        "Hòa Kim là tiền tệ cao cấp, không quy đổi trực tiếp từ comment thông thường để tránh lạm phát manh mối cốt truyện, mà thu nhập từ chất lượng suy luận và cột mốc roleplay.",
      ],
    },
    {
      t: "p",
      r: [
        { b: "Thưởng hoàn thành nhiệm vụ/Vụ án: " },
        "Thưởng Hòa Kim khi hoàn thành các chuỗi nhiệm vụ điều tra, che giấu manh mối hoặc đóng góp quan trọng cho diễn biến vụ án.",
      ],
    },
    { t: "p", r: ["[BỔ SUNG CÁC MỐC NHẬN THƯỞNG SUY LUẬN]"] },
    {
      t: "p",
      r: [
        { b: "Bổng lộc theo Phẩm cấp/Chức vị: " },
        "Nhân vật nắm giữ phẩm cấp cao (Phi tần cấp cao, Quan lại, Hoàng thất) nhận bổng lộc Hòa Kim định kỳ theo kịch bản.",
      ],
    },
    { t: "h", l: 3, x: "3. Quy trình thống kê và ghi nhận" },
    {
      t: "l",
      i: [
        [
          { b: "Theo dõi tiến độ: " },
          "Người chơi đánh số cmt theo quy định (bao gồm số thứ tự cmt và tên). Sau khi kết top sẽ được KDV/QTV kiểm tra lại theo bài đăng.",
        ],
        [
          { b: "Cập nhật dữ liệu:" },
          " QTV Kết toán kiểm tra và xác nhận tính hợp lệ và người chơi sẽ cập nhật số dư Hòa Bạc/Hòa Kim lên hệ thống của group.",
        ],
      ],
    },
    { t: "h", l: 3, x: "III. Quy định và phạm vi sử dụng tiền tệ" },
    {
      t: "p",
      r: [
        { b: "Giao dịch độc lập: " },
        "Người chơi dùng Hòa Kim giao dịch với quản trị viên, dùng Hòa Bạc giao dịch với nhau. Tuyệt đối không được quy đổi chéo giữa Hòa Kim và Hòa Bạc.",
      ],
    },
    {
      t: "p",
      r: [
        { b: "Yêu cầu Roleplay: " },
        "Mọi giao dịch tiền tệ giữa các người chơi đều bắt buộc phải có đoạn roleplay dẫn dắt hợp lý trong bối cảnh.",
      ],
    },
    {
      t: "p",
      r: [
        { b: "Ghi nhận:" },
        " Sau khi giao dịch, người chơi tự cập nhật biến động số dư trên hệ thống/website.",
      ],
    },
    {
      t: "p",
      r: [
        { b: "Giới hạn quyền hạn: " },
        "Nhân vật thuộc các tầng lớp khác nhau sẽ có hạn mức hoặc khả năng tiếp cận nguồn tiền khác nhau (ví dụ: phi tần nhận bổng lộc cung đình bằng Hòa Bạc, trong khi các thế lực ngầm hoặc quan viên có thể có nguồn thu nhập ẩn).",
      ],
    },
    { t: "h", l: 3, x: "IV. Điều khoản phạt, tịch thu & Thâm hụt tài sản" },
    {
      t: "p",
      r: [
        { b: "Giáng phạt phẩm cấp:" },
        " Bị giáng chức, phạt tội làm giảm hoặc mất hoàn toàn bổng lộc định kỳ (cả Hòa Bạc và Hòa Kim).",
      ],
    },
    { t: "h", l: 3, x: "Tịch thu/Phong tỏa tài sản:" },
    {
      t: "p",
      r: ["Nhân vật dính án hoặc đang bị điều tra nghiêm trọng sẽ bị phong tỏa tạm thời số dư."],
    },
    {
      t: "p",
      r: [
        "Nhân vật bị kết tội nặng, diệt môn hoặc đày ải sẽ bị tịch thu toàn bộ tài sản vào Ngân khố Hoàng thất/Triều đình.",
      ],
    },
    { t: "h", l: 3, x: "Xử phạt vi phạm OOC/Gian lận:" },
    {
      t: "l",
      i: [
        [
          { b: "Spam comment, viết bài đối phó để cày tiền: " },
          "Không tính thưởng, phạt trừ 50% - 100% số tiền của bài đăng đó.",
        ],
        [
          {
            b: "Khai khống tài sản, tự ý cộng tiền hoặc dùng thông tin OOC để thao túng giao dịch: ",
          },
          "Phạt trừ tiền trực tiếp hoặc đóng băng tài khoản tài chính trong suốt thời gian diễn ra vụ án.",
        ],
      ],
    },
  ],
};
