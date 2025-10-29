export default function HealthTips() {
  const tips = [
    {
      title: "Kiểm Tra Sức Khỏe Định Kỳ",
      content: "Đưa mèo đi khám sức khỏe mỗi năm một lần. Kiểm tra răng, tai, mắt và cân nặng.",
    },
    {
      title: "Tiêm Chủng Đầy Đủ",
      content: "Đảm bảo mèo được tiêm chủng đầy đủ theo lịch khuyến cáo của bác sĩ thú y.",
    },
    {
      title: "Phòng Chống Ký Sinh Trùng",
      content: "Sử dụng thuốc phòng chống ký sinh trùng ngoài và trong cơ thể theo hướng dẫn.",
    },
    {
      title: "Dấu Hiệu Bệnh Tật",
      content: "Chú ý đến các dấu hiệu như ăn uống bất thường, hành vi thay đổi, hoặc vấn đề tiêu hóa.",
    },
    {
      title: "Chế Độ Ăn Uống Cân Bằng",
      content: "Cung cấp thức ăn chất lượng cao phù hợp với tuổi và tình trạng sức khỏe của mèo.",
    },
    {
      title: "Nước Sạch & Vệ Sinh",
      content: "Luôn cung cấp nước sạch tươi và giữ vệ sinh nơi ở của mèo.",
    },
  ]

  return (
    <section id="health" className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Mẹo Sức Khỏe Cho Mèo</h2>
          <p className="text-muted-foreground text-lg">Giữ mèo của bạn khỏe mạnh và hạnh phúc</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {tips.map((tip, index) => (
            <div key={index} className="bg-white p-6 rounded-xl border border-primary/10 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-primary mb-3">{tip.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{tip.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
