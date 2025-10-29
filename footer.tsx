export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🐱</span>
              <h3 className="text-xl font-bold">Mèo Yêu</h3>
            </div>
            <p className="text-white/70">Hướng dẫn chăm sóc mèo toàn diện cho người mới bắt đầu.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Liên Kết Nhanh</h4>
            <ul className="space-y-2 text-white/70">
              <li>
                <a href="#care" className="hover:text-white transition">
                  Chăm Sóc
                </a>
              </li>
              <li>
                <a href="#health" className="hover:text-white transition">
                  Sức Khỏe
                </a>
              </li>
              <li>
                <a href="#nutrition" className="hover:text-white transition">
                  Dinh Dưỡng
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Liên Hệ</h4>
            <p className="text-white/70 mb-2">Email: info@meoyeu.com</p>
            <p className="text-white/70">Điện thoại: 1900-xxxx</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/60">
          <p>&copy; 2025 Mèo Yêu. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
