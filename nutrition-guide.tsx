export default function NutritionGuide() {
  const nutritionInfo = [
    {
      category: "Protein",
      importance: "Rất Quan Trọng",
      details: "Mèo cần protein cao để duy trì cơ bắp và năng lượng. Chọn thức ăn có ít nhất 30% protein.",
    },
    {
      category: "Chất Béo",
      importance: "Cần Thiết",
      details: "Chất béo cung cấp năng lượng và hỗ trợ sức khỏe da và lông. Nên có 10-15% chất béo.",
    },
    {
      category: "Nước",
      importance: "Rất Quan Trọng",
      details: "Mèo cần uống đủ nước. Cung cấp nước sạch tươi mỗi ngày và xem xét thức ăn ướt.",
    },
    {
      category: "Vitamin & Khoáng Chất",
      importance: "Cần Thiết",
      details: "Thức ăn chất lượng cao chứa đủ vitamin và khoáng chất cần thiết cho sức khỏe.",
    },
  ]

  return (
    <section id="nutrition" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Hướng Dẫn Dinh Dưỡng</h2>
          <p className="text-muted-foreground text-lg">Cung cấp chế độ ăn uống tốt nhất cho mèo của bạn</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {nutritionInfo.map((info, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-primary/10 to-secondary/10 p-6 rounded-xl border border-primary/20"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold text-foreground">{info.category}</h3>
                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                  {info.importance}
                </span>
              </div>
              <p className="text-muted-foreground leading-relaxed">{info.details}</p>
            </div>
          ))}
        </div>

        <div className="bg-accent/10 border border-accent/30 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-foreground mb-4">💡 Lời Khuyên Quan Trọng</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Chọn thức ăn chuyên biệt cho mèo, không phải thức ăn cho chó hoặc người</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Thay đổi thức ăn từ từ trong 7-10 ngày để tránh rối loạn tiêu hóa</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Kiểm soát lượng thức ăn để tránh béo phì - một vấn đề phổ biến ở mèo</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Tham khảo bác sĩ thú y để chọn thức ăn phù hợp với tuổi và tình trạng sức khỏe</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
