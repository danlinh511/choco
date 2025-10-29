export default function CareGuides() {
  const guides = [
    {
      icon: "🏠",
      title: "Chuẩn Bị Nhà Ở",
      description: "Tạo một không gian an toàn và thoải mái cho mèo của bạn với những vật dụng cần thiết.",
    },
    {
      icon: "🧹",
      title: "Vệ Sinh & Tắm Rửa",
      description: "Hướng dẫn cách tắm rửa, chải lông và vệ sinh cho mèo một cách an toàn.",
    },
    {
      icon: "✂️",
      title: "Cắt Móng & Chăm Sóc Lông",
      description: "Học cách cắt móng, chải lông và chăm sóc bộ lông của mèo đúng cách.",
    },
    {
      icon: "🎮",
      title: "Vui Chơi & Tập Luyện",
      description: "Các hoạt động vui chơi để giữ mèo của bạn năng động và khỏe mạnh.",
    },
    {
      icon: "🛏️",
      title: "Giấc Ngủ & Nghỉ Ngơi",
      description: "Tạo điều kiện ngủ tốt cho mèo với giường ngủ và không gian yên tĩnh.",
    },
    {
      icon: "🚽",
      title: "Vệ Sinh Nhà Vệ Sinh",
      description: "Hướng dẫn sử dụng và vệ sinh khay vệ sinh cho mèo.",
    },
  ]

  return (
    <section id="care" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Hướng Dẫn Chăm Sóc Cơ Bản</h2>
          <p className="text-muted-foreground text-lg">Những kiến thức cần thiết để chăm sóc mèo của bạn</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {guides.map((guide, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-secondary/20 to-accent/10 p-6 rounded-xl border border-primary/10 hover:border-primary/30 transition"
            >
              <div className="text-4xl mb-4">{guide.icon}</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{guide.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{guide.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
