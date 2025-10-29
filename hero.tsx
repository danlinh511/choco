export default function Hero() {
  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
              Chào Mừng Bạn Đến Với Thế Giới Chăm Sóc Mèo
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Hướng dẫn toàn diện cho những người mới bắt đầu nuôi mèo. Tìm hiểu cách chăm sóc, dinh dưỡng, và giữ mèo
              của bạn khỏe mạnh và hạnh phúc.
            </p>
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition">
              Bắt Đầu Học Ngay
            </button>
          </div>
          <div className="flex justify-center">
            <div className="text-8xl animate-bounce">🐱</div>
          </div>
        </div>
      </div>
    </section>
  )
}
