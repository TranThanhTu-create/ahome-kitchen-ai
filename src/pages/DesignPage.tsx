import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ImageUpload } from "@/components/ImageUpload";
import { Label, Input } from "@/components/ui/Input";
import { useAppStore } from "@/store";
import { generateKitchenDesign } from "@/services/gemini";
import { cn } from "@/lib/utils";

const STYLES = ["Modern", "Minimalist", "Scandinavian", "Luxury", "Japandi"];
const MATERIALS = ["Gỗ công nghiệp", "Gỗ tự nhiên", "Acrylic", "Laminate"];
const COLORS = ["Trắng", "Gỗ", "Xám", "Đen", "Kem"];
const ACCESSORIES = ["Máy rửa chén", "Lò nướng", "Bếp đảo", "Tủ kịch trần", "Đèn LED"];

export default function DesignPage() {
  const navigate = useNavigate();
  const { 
    originalImage, 
    setOriginalImage, 
    designConfig, 
    setDesignConfig,
    setGeneratedDesigns 
  } = useAppStore();
  
  const [isGenerating, setIsGenerating] = React.useState(false);

  const handleGenerate = async () => {
    if (!originalImage) return;
    
    setIsGenerating(true);
    try {
      // Generate 3 variations in parallel
      const promises = [0, 1, 2].map(index => 
        generateKitchenDesign(originalImage, designConfig, index)
      );
      
      const results = await Promise.all(promises);
      setGeneratedDesigns(results);
      navigate("/results");
    } catch (error: any) {
      console.error("Failed to generate designs", error);
      if (error.message === "API Key missing") {
        alert("Lỗi: Chưa cấu hình API Key. Vui lòng thêm GEMINI_API_KEY vào biến môi trường trên Vercel.");
      } else {
        alert("Có lỗi xảy ra khi tạo thiết kế. Vui lòng thử lại. Chi tiết: " + (error.message || "Unknown error"));
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleAccessory = (item: string) => {
    const current = designConfig.accessories;
    if (current.includes(item)) {
      setDesignConfig({ accessories: current.filter(i => i !== item) });
    } else {
      setDesignConfig({ accessories: [...current, item] });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-20 selection:bg-orange-500/30">
      <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md px-4 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="text-neutral-400 hover:text-white">
            <ArrowLeft className="mr-2 h-4 w-4" /> Trang chủ
          </Button>
          <span className="font-semibold text-white">Thiết lập thiết kế</span>
          <div className="w-20" /> {/* Spacer */}
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Step 1: Upload */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-white">1. Ảnh phòng bếp hiện tại</h2>
            <ImageUpload value={originalImage} onChange={setOriginalImage} />
          </section>

          {/* Step 2: Configuration */}
          <section className="space-y-6">
            <h2 className="text-xl font-semibold text-white">2. Tùy chọn thiết kế</h2>
            
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-3">
                <Label>Phong cách thiết kế</Label>
                <div className="grid grid-cols-2 gap-2">
                  {STYLES.map(style => (
                    <button
                      key={style}
                      onClick={() => setDesignConfig({ style })}
                      className={cn(
                        "rounded-lg border px-3 py-2 text-sm font-medium transition-all duration-200",
                        designConfig.style === style
                          ? "border-orange-500 bg-orange-600/20 text-orange-500 shadow-[0_0_10px_rgba(234,88,12,0.2)]"
                          : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700 hover:text-white"
                      )}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label>Vật liệu tủ bếp</Label>
                <div className="grid grid-cols-2 gap-2">
                  {MATERIALS.map(material => (
                    <button
                      key={material}
                      onClick={() => setDesignConfig({ material })}
                      className={cn(
                        "rounded-lg border px-3 py-2 text-sm font-medium transition-all duration-200",
                        designConfig.material === material
                          ? "border-orange-500 bg-orange-600/20 text-orange-500 shadow-[0_0_10px_rgba(234,88,12,0.2)]"
                          : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700 hover:text-white"
                      )}
                    >
                      {material}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label>Màu sắc chủ đạo</Label>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map(color => (
                    <button
                      key={color}
                      onClick={() => setDesignConfig({ color })}
                      className={cn(
                        "rounded-lg border px-4 py-2 text-sm font-medium transition-all duration-200",
                        designConfig.color === color
                          ? "border-orange-500 bg-orange-600/20 text-orange-500 shadow-[0_0_10px_rgba(234,88,12,0.2)]"
                          : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700 hover:text-white"
                      )}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label>Phụ kiện & Tiện ích</Label>
                <div className="flex flex-wrap gap-2">
                  {ACCESSORIES.map(item => (
                    <button
                      key={item}
                      onClick={() => toggleAccessory(item)}
                      className={cn(
                        "rounded-lg border px-3 py-2 text-sm font-medium transition-all duration-200",
                        designConfig.accessories.includes(item)
                          ? "border-orange-500 bg-orange-600/20 text-orange-500 shadow-[0_0_10px_rgba(234,88,12,0.2)]"
                          : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700 hover:text-white"
                      )}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 sm:col-span-2">
                <Label>Yêu cầu khác (AI Prompt)</Label>
                <div className="relative">
                  <Input 
                    value={designConfig.customPrompt || ""}
                    onChange={(e) => setDesignConfig({ customPrompt: e.target.value })}
                    placeholder="Ví dụ: Thêm bộ lọc retro, xóa người trong ảnh, thêm cây xanh..."
                    className="pr-10"
                  />
                  <Wand2 className="absolute right-3 top-3 h-5 w-5 text-neutral-500" />
                </div>
                <p className="text-xs text-neutral-500">
                  Nhập yêu cầu cụ thể để AI chỉnh sửa ảnh theo ý muốn (VD: "Add a retro filter").
                </p>
              </div>
            </div>
          </section>

          {/* Action */}
          <div className="pt-4">
            <Button 
              size="lg" 
              className="w-full text-lg h-14 shadow-[0_0_20px_rgba(234,88,12,0.3)] hover:shadow-[0_0_30px_rgba(234,88,12,0.5)]" 
              onClick={handleGenerate}
              disabled={!originalImage || isGenerating}
              isLoading={isGenerating}
            >
              {isGenerating ? "Đang tạo thiết kế..." : "Tạo thiết kế AI"}
              {!isGenerating && <Wand2 className="ml-2 h-5 w-5" />}
            </Button>
            <p className="mt-2 text-center text-sm text-neutral-500">
              Quá trình tạo ảnh có thể mất khoảng 15-30 giây.
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
