import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper for GoogleGenAI lazy-initialization
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API: Generate New World using customizable Gemini models with detailed JSON schema
app.post("/api/generate-world", async (req, res) => {
  try {
    const { 
      genre, 
      basePrompt, 
      customName, 
      complexity, 
      customSetting, 
      characterName, 
      characterDesc, 
      characterSkills,
      difficulty,
      customApiKey,
      customProxy,
      customProxyKey,
      selectedModel
    } = req.body;
    
    const userKey = customApiKey || process.env.GEMINI_API_KEY;
    if (!userKey) {
      throw new Error("GEMINI_API_KEY chưa được thiết lập. Vui lòng thêm trong Settings > Secrets hoặc nút Cài Đặt (bên góc trái).");
    }

    const clientOptions: any = {
      apiKey: userKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    };

    if (customProxy) {
      clientOptions.baseUrl = customProxy;
    }

    if (customProxyKey) {
      if (!clientOptions.httpOptions) clientOptions.httpOptions = {};
      if (!clientOptions.httpOptions.headers) clientOptions.httpOptions.headers = {};
      clientOptions.httpOptions.headers['Authorization'] = `Bearer ${customProxyKey}`;
      clientOptions.httpOptions.headers['x-api-key'] = customProxyKey;
      clientOptions.httpOptions.headers['api-key'] = customProxyKey;
    }

    const client = new GoogleGenAI(clientOptions);
    
    // Create prompt in Vietnamese to generate immersive high-quality lore
    const prompt = `
      Hãy tạo một thế giới giả tưởng hoàn toàn mới tráng lệ và chi tiết bằng tiếng Việt trong đề tài: "${genre}".
      ${customName ? `Tên mong muốn của thế giới: "${customName}".` : "Hãy sáng tạo một cái tên cực kỳ hay, ấn tượng và ý nghĩa."}
      ${basePrompt ? `Cảm hứng bổ sung từ người viết: "${basePrompt}".` : ""}
      Quy mô độ phức tạp và chiều sâu: ${complexity || "Trung bình"}.
      Độ khó sinh sống/hoàn cảnh trải nghiệm của thế giới này: ${difficulty || "Trung bình"}.
      
      YÊU CẦU ĐẶC BIỆT THEO ĐỘ KHÓ TRẢI NGHIỆM ("${difficulty || "Trung bình"}"):
      - Nếu "Dễ": Kiến tạo bối cảnh hòa bình thanh tịnh hoặc dồi dào tài nguyên. Các hiểm nguy cực kỳ thấp, cơ duyên dễ dàng đạt được, phe phái đồng lòng hoặc chung sống hữu nghị.
      - Nếu "Trung bình": Sự cân bằng giữa thử thách khó khăn và cơ hội bùng nổ, các bang phái cạnh tranh lành mạnh hoặc có tôn ti trật tự rõ ràng.
      - Nếu "Khó": Thế giới hung hiểm chông gai, ma quỷ/quái thú lộng hành tàn ác tự do, tài nguyên cực kỳ khan hiếm đẩy các thế lực phe phái vào các trận đồ sát, mưu kế và phản bội liên tiếp.
      - Nếu "Ác mộng": Tuyệt diệt tột cùng và tối tăm tuyệt vọng. Điềm báo tận thế hoặc đại dịch hủy hoại đang gặm nhấm thế giới, nhân vật chính gánh chịu muôn trùng áp bức, phe phái căm phẫn thâm thù không đội trời chung, hầu như không có lấy một góc bình yên.
      
      YÊU CẦU TÙY CHỈNH BỐI CẢNH & NHÂN VẬT ĐẶC THÙ TỪ NGƯỜI DÙNG:
      ${customSetting ? `- BỐI CẢNH THẾ GIỚI RIÊNG: "${customSetting}". Hãy kiến tạo toàn bộ quy luật tự nhiên, bầu không khí và huyền thoại xoay quanh bối cảnh đặc thù này.` : ""}
      ${characterName ? `- TÊN NHÂN VẬT CHÍNH: "${characterName}".` : ""}
      ${characterDesc ? `- MÔ TẢ BỐI CẢNH/HOÀN CẢNH NHÂN VẬT: "${characterDesc}".` : ""}
      ${characterSkills ? `- KỸ NĂNG & TUYỆT KỸ: "${characterSkills}".` : ""}

      HÃY LỒNG GHÉP NHÂN VẬT CHÍNH TRÊN:
      Lồng ghép nhân vật này thật hoàn hảo và chân thực vào thế giới. Nhân vật này cần là một nhân tố quan trọng liên quan đến ít nhất một trong các khía cạnh dưới đây:
      - Là thủ lĩnh cai trị hoặc thành viên cốt cán của một Thế Lực lớn (factions).
      - Có mặt hoặc chịu ảnh hưởng trực tiếp bởi một sự kiện lịch sử (history) trọng đại.
      - Gắn liền với linh địa hoặc nơi sinh ra tại một Địa Danh nổi bật (landmarks).
      - Sở hữu hoặc là người canh giữ bảo khí ma pháp thần binh (magicItems) mạnh mẽ nhất.
      Xây dựng truyền thuyết một cách logic, ly kỳ phù hợp với đề tài "${genre}".

      Hãy tạo cấu trúc thế giới gồm thông tin bối cảnh lịch sử, 3 thế lực phe phái chính tranh đấu hoặc cộng tác, 5 địa danh quan trọng nổi bật đặc trưng cho thế giới, và 3 món bảo khí huyền bí huyền thoại.
      Hãy ước lượng tọa độ x, y từ 10 đến 90 tương ứng cho mỗi địa danh và thế lực phe phái để sau đó hiển thị đẹp trên bản đồ SVG hình lập phương trực quan.
      Phải viết nội dung cực kỳ sâu sắc, giàu hình ảnh văn học, hào hùng phù hợp với thể loại bối cảnh, và chuẩn đầu ra theo cấu trúc yêu cầu.
    `;

    // Modern Schema definitions using the @google/genai Type enum
    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        name: { 
          type: Type.STRING, 
          description: "Tên vương quốc hoặc thế giới giả tưởng độc đáo bằng tiếng Việt." 
        },
        subtitle: { 
          type: Type.STRING, 
          description: "Mục đề phụ đầy chất sử thi." 
        },
        description: { 
          type: Type.STRING, 
          description: "Mô tả tổng quản ngắn từ 2-3 câu khơi nguồn cảm hứng." 
        },
        loreOverview: { 
          type: Type.STRING, 
          description: "Chi tiết bối cảnh rộng lớn, lịch sử thần thoại khai sinh vương quốc." 
        },
        dominantRaces: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Danh sách từ 2-4 chủng tộc sinh sống nổi bật như: Tiên tộc, Nhân tộc, Cơ giới nhân, v.v."
        },
        mapThemeColor: {
          type: Type.STRING,
          description: "Mã màu chủ đạo dạng Hex của thế giới dựa trên thể loại (ví dụ cổ trang tiên hiệp là #8b5cf6, khoa học cơ giới là #06b6d4, hậu tận thế là #f97316)."
        },
        history: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              year: { type: Type.STRING, description: "Năm diễn ra sự việc lịch sử kỳ bí (Ví dụ: Năm Tinh Kỷ thứ 145, Kỷ Nguyên Ánh Sáng thứ 1000...)." },
              title: { type: Type.STRING, description: "Tiêu đề cột mốc sự kiện sử thi." },
              description: { type: Type.STRING, description: "Mô tả tường thuật súc tích nhưng đầy hùng tráng lịch sử của sự kiện đó." }
            },
            required: ["year", "title", "description"]
          }
        },
        factions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Tên của bang hội, thế lực hay quốc gia." },
              description: { type: Type.STRING, description: "Mô tả lý tưởng, mục tiêu chính và nguồn gốc thế lực." },
              leader: { type: Type.STRING, description: "Tên thủ lĩnh tối cao của thế lực." },
              alignment: { 
                type: Type.STRING, 
                enum: ["Holy", "Neutral", "Dark", "Tech", "Chaos"],
                description: "Định hướng tinh thần." 
              },
              powerLevel: { type: Type.INTEGER, description: "Chỉ số sức mạnh bành trướng từ 1 đến 100." },
              crestEmoji: { type: Type.STRING, description: "Một Emoji thích hợp đại diện cho gia huy/biểu tượng của họ." },
              baseLocationName: { type: Type.STRING, description: "Tên căn cứ hoặc thủ phủ của phe phái." },
              coordinates: {
                type: Type.OBJECT,
                properties: {
                  x: { type: Type.INTEGER, description: "Tọa độ X trên bản đồ (10-90)" },
                  y: { type: Type.INTEGER, description: "Tọa độ Y trên bản đồ (10-90)" }
                },
                required: ["x", "y"]
              }
            },
            required: ["name", "description", "leader", "alignment", "powerLevel", "crestEmoji", "baseLocationName", "coordinates"]
          }
        },
        landmarks: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Tên địa danh nổi bật kỳ vĩ cổ kính." },
              type: { 
                type: Type.STRING, 
                enum: ["City", "Mountain", "Lake", "Tower", "Ruins", "Abyss"],
                description: "Phân loại địa danh." 
              },
              description: { type: Type.STRING, description: "Đặc điểm linh thiêng, tài nguyên quý báu hay lời nguyền nơi đây." },
              coordinates: {
                type: Type.OBJECT,
                properties: {
                  x: { type: Type.INTEGER, description: "Tọa độ X trên bản đồ (10-90)" },
                  y: { type: Type.INTEGER, description: "Tọa độ Y trên bản đồ (10-90)" }
                },
                required: ["x", "y"]
              }
            },
            required: ["name", "type", "description", "coordinates"]
          }
        },
        magicItems: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Tên pháp bảo / bảo kiếm / cổ vật huyền thuyết quý hiếm." },
              rarity: { 
                type: Type.STRING, 
                enum: ["Legendary", "Epic", "Rare", "Common"],
                description: "Mức độ quý hiếm." 
              },
              description: { type: Type.STRING, description: "Truyền thuyết rèn dũa hoặc xuất hiện của cổ vật." },
              ability: { type: Type.STRING, description: "Năng lực đặc biệt thống trị tối thượng của nó." }
            },
            required: ["name", "rarity", "description", "ability"]
          }
        },
        customCharacter: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Tên nhân vật chính đặc trưng (nếu người dùng cung cấp thì dùng đúng tên đó, nếu không hãy tạo tên sử thi phù hợp)." },
            setting: { type: Type.STRING, description: "Bối cảnh câu truyện riêng biệt hoặc cơ duyên xung quanh thân thế nhân vật trong thế giới này." },
            description: { type: Type.STRING, description: "Truyền thuyết cổ sử hoặc tiểu sử đầy sử thi lồng ghép cuộc đời nhân vật chính mượt mà vào thế giới." },
            skills: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING }, 
              description: "Bộ 3-4 kỹ năng đặc hữu cực kỳ uy lực của nhân vật này (kết hợp các thông tin Kỹ năng người dùng cung cấp nếu có)." 
            },
            roleInWorld: { type: Type.STRING, description: "Vai trò/Thân thế đỉnh cao của nhân vật này (Ví dụ: Đại Nguyên Soái Cơ Giới, Độc Bộ Hành Giả, Thánh Chủ Tiên Sơn...)" }
          },
          required: ["name", "setting", "description", "skills", "roleInWorld"]
        }
      },
      required: ["name", "subtitle", "description", "loreOverview", "dominantRaces", "mapThemeColor", "history", "factions", "landmarks", "magicItems", "customCharacter"]
    };

    const response = await client.models.generateContent({
      model: selectedModel || "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        systemInstruction: "Bạn là một nhà sáng lập thế giới kịch bản xuất chúng, giàu trí tưởng tượng, am hiểu văn học kỳ ảo đồ sộ và khoa học viễn tưởng sử thi. Hãy tạo ra các nội dung có chiều sâu phi thường bằng tiếng Việt, mạch văn mượt mà đầy mê hoặc."
      }
    });

    if (!response.text) {
      throw new Error("Không nhận được phản hồi từ AI");
    }

    const worldData = JSON.parse(response.text.trim());
    worldData.difficulty = difficulty || "Trung bình";
    res.json(worldData);
  } catch (error: any) {
    console.error("Lỗi khi kiến tạo thế giới:", error);
    res.status(500).json({ error: error.message || "Không thể kiến tạo thế giới lúc này. Hãy thử lại." });
  }
});

// Mount Vite middleware for development or fallback static folder in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Zenith Core] Server running on http://localhost:${PORT}`);
  });
}

startServer();
