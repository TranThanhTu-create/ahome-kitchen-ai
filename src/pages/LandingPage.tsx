import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { motion } from "motion/react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-orange-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-600 text-white shadow-[0_0_15px_rgba(234,88,12,0.5)]">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">Ahome Kitchen AI</span>
          </div>
          <Link to="/design">
            <Button size="sm" variant="primary">Thử ngay</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] -z-10">
          <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-orange-600/20 rounded-[100%] blur-[120px]"></div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-sm text-orange-400 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                AI-Powered Design Revolution
              </div>
              
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-7xl mb-6">
                AI Thiết Kế Phòng Bếp <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                  Trong 30 Giây
                </span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-neutral-400 mb-10 max-w-2xl mx-auto">
                Biến ý tưởng thành hiện thực. Tải lên ảnh phòng bếp hiện tại của bạn và để AI tạo ra các phương án thiết kế 3D tuyệt đẹp theo phong cách bạn chọn.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Link to="/design">
                  <Button size="lg" className="rounded-full px-8 h-14 text-lg shadow-[0_0_30px_rgba(234,88,12,0.4)] hover:shadow-[0_0_40px_rgba(234,88,12,0.6)]">
                    Thử ngay miễn phí <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {[
              {
                title: "Tải ảnh lên",
                description: "Chụp hoặc tải lên ảnh hiện trạng phòng bếp của bạn.",
                icon: "📸"
              },
              {
                title: "Chọn phong cách",
                description: "Lựa chọn phong cách, vật liệu và màu sắc ưa thích.",
                icon: "🎨"
              },
              {
                title: "Nhận kết quả 3D",
                description: "AI tạo ra 3 phương án thiết kế 3D chỉ trong vài giây.",
                icon: "✨"
              }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-[#141414] p-8 rounded-3xl border border-white/5 hover:border-orange-500/30 transition-all duration-300 hover:bg-[#1A1A1A]"
              >
                <div className="text-4xl mb-6 bg-neutral-900 w-16 h-16 flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform duration-300 border border-white/5 group-hover:border-orange-500/20">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-white/5 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-orange-600 text-white">
              <Sparkles className="h-3 w-3" />
            </div>
            <span className="font-bold text-white">Ahome Kitchen AI</span>
          </div>
          <p className="text-sm text-neutral-500">© 2024 Ahome Design. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
