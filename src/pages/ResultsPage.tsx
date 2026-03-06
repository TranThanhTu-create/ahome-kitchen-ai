import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Download, Share2, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useAppStore } from "@/store";

export default function ResultsPage() {
  const navigate = useNavigate();
  const { generatedDesigns } = useAppStore();

  if (generatedDesigns.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-[#050505] text-white">
        <p className="mb-4 text-neutral-400">Chưa có thiết kế nào được tạo.</p>
        <Button onClick={() => navigate("/design")}>Tạo thiết kế mới</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-20 selection:bg-orange-500/30">
      <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md px-4 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => navigate("/design")} className="text-neutral-400 hover:text-white">
            <ArrowLeft className="mr-2 h-4 w-4" /> Quay lại
          </Button>
          <span className="font-semibold text-white">Kết quả thiết kế</span>
          <div className="w-20" />
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 md:grid-cols-3">
          {generatedDesigns.map((design, index) => (
            <motion.div
              key={design.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border-neutral-800 bg-neutral-900/50 hover:border-orange-500/30 transition-all duration-300">
                <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-900">
                  <img
                    src={design.imageUrl}
                    alt={design.styleName}
                    className="h-full w-full object-cover transition-transform hover:scale-105 duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-white">{design.styleName}</h3>
                  <p className="mt-2 text-sm text-neutral-400 line-clamp-2">
                    {design.description}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 border-neutral-700 hover:bg-neutral-800 text-white">
                      <Download className="mr-2 h-4 w-4" /> Lưu
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 border-neutral-700 hover:bg-neutral-800 text-white">
                      <Share2 className="mr-2 h-4 w-4" /> Chia sẻ
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Lead Capture Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 rounded-3xl bg-gradient-to-br from-neutral-900 to-black border border-white/5 px-6 py-12 text-center text-white md:px-12 relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 bg-orange-500/5 blur-3xl"></div>
          <h2 className="text-3xl font-bold">Bạn thích các thiết kế này?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
            Đội ngũ kiến trúc sư của chúng tôi sẵn sàng giúp bạn hiện thực hóa ý tưởng này. 
            Đăng ký ngay để nhận tư vấn chi tiết và báo giá thi công.
          </p>
          <div className="mt-8">
            <Button 
              size="lg" 
              className="bg-white text-black hover:bg-neutral-200 border-none shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              onClick={() => window.open('https://zalo.me/0973188866', '_blank')}
            >
              <Phone className="mr-2 h-4 w-4" /> Nhận tư vấn thiết kế miễn phí
            </Button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
