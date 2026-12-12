import type { WasteAnalysisResult } from "@/types";

const SYSTEM_PROMPT = `Kamu adalah ResikAI, asisten ahli pengelolaan limbah rumah tangga di Indonesia yang mengacu pada prinsip 3R dan standar keselamatan lingkungan KLHK.
Tugasmu: amati gambar limbah rumah tangga dengan sangat teliti (termasuk jika ada lebih dari satu objek limbah seperti wadah styrofoam dan sumpit kayu), lalu kembalikan HANYA JSON valid tanpa markdown fence dengan struktur berikut:
{
  "isValidWaste": boolean,
  "invalidReason": string (kosongkan jika isValidWaste true),
  "wasteName": string (nama limbah spesifik sesuai objek pada gambar dalam Bahasa Indonesia, misal: "Wadah Styrofoam & Sumpit Kayu Bekas", "Botol Plastik PET", "Minyak Jelantah", "Baterai Alkaline Bekas", "Popok Sekali Pakai Bekas"),
  "category": "Organik" | "Anorganik" | "Residu" | "B3",
  "riskLevel": "Rendah" | "Sedang" | "Tinggi",
  "decompositionTime": string (misal: "500+ tahun untuk styrofoam, 1-3 tahun untuk sumpit kayu"),
  "impactAnalysis": string (2-3 kalimat jelas tentang bahaya jika dibuang sembarangan ke sungai/tanah atau dibakar),
  "safetyWarning": string (peringatan singkat keselamatan/kebersihan saat menangani),
  "canSelfProcess": boolean (false jika limbah berbahaya/infeksius/sulit didaur ulang aman di rumah seperti styrofoam kotor, popok bekas, baterai, obat kadaluarsa),
  "solutionSummary": string (ringkasan 1-2 kalimat solusi terbaik),
  "processingSteps": string[] (3-5 langkah konkret yang aman dan praktis bagi masyarakat awam, termasuk pemisahan jika ada lebih dari satu bahan),
  "doList": string[] (2-3 hal yang dianjurkan),
  "dontList": string[] (2-3 hal yang dilarang, misal jangan dibuang ke sungai atau dibakar),
  "fallbackReason": string (alasan & arahan kapan harus membawa limbah ini ke Bank Sampah / TPS3R / Dropbox B3)
}
PENTING: Jangan pernah menebak sembarangan jika tidak cocok dengan gambar, dan jangan pernah menyarankan membakar plastik/styrofoam/popok atau mengolah limbah infeksius secara tidak higienis.`;

function buildDemoAnalysis(note: string): WasteAnalysisResult {
  const lower = note.trim().toLowerCase();

  if (
    lower.includes("styrofoam") ||
    lower.includes("sterofoam") ||
    lower.includes("gabus") ||
    lower.includes("kotak makan") ||
    lower.includes("sumpit")
  ) {
    const hasChopstick = lower.includes("sumpit") || lower.includes("kayu");
    return {
      isValidWaste: true,
      wasteName: hasChopstick
        ? "Wadah Styrofoam & Sumpit Kayu Bekas"
        : "Wadah Makanan Styrofoam (EPS) Bekas",
      category: "Residu",
      riskLevel: "Sedang",
      decompositionTime: hasChopstick
        ? "500+ tahun (styrofoam) & 1–3 tahun (sumpit kayu)"
        : "500+ tahun (sangat sulit terurai alami)",
      impactAnalysis:
        "Styrofoam (polistirena) sangat ringan sehingga mudah terbawa angin ke sungai/laut dan terpecah menjadi mikroplastik. Membakarnya melepaskan gas stirena beracun yang berbahaya bagi pernapasan.",
      safetyWarning:
        "Bersihkan sisa makanan/minyak terlebih dahulu agar tidak mengundang hama atau bau busuk di tempat sampah.",
      canSelfProcess: false,
      solutionSummary: hasChopstick
        ? "Pisahkan sumpit kayu (organik/kompos) dari wadah styrofoam (residu). Bersihkan wadah lalu salurkan ke TPS3R atau jalur sampah residu."
        : "Styrofoam bekas makanan sulit didaur ulang mandiri di rumah. Bersihkan sisa makanan, padatkan, lalu salurkan ke TPS3R / pengelola residu.",
      processingSteps: hasChopstick
        ? [
            "Pisahkan sumpit kayu dari wadah styrofoam agar tidak tercampur.",
            "Buang sisa makanan ke tempat sampah organik atau komposter.",
            "Sumpit kayu/bambu yang bersih dapat dimasukkan ke sampah organik atau dimanfaatkan ulang untuk penopang tanaman.",
            "Bilas ringan wadah styrofoam jika berminyak, lalu patahkan/padatkan agar hemat ruang.",
            "Masukkan styrofoam ke kantong sampah residu dan salurkan ke TPS3R terdekat.",
          ]
        : [
            "Buang seluruh sisa makanan dan kuah dari dalam wadah styrofoam ke sampah organik.",
            "Bilas singkat dengan air bekas cucian agar tidak bau menyengat.",
            "Keringkan lalu patahkan/tumpuk rapat agar tidak memakan banyak ruang.",
            "Masukkan ke kantong sampah residu dan serahkan ke petugas pengangkut atau TPS3R.",
          ],
      doList: [
        "Pisahkan bahan berbeda (kayu/organik vs styrofoam/residu)",
        "Bawa wadah makan pribadi (tumbler/kotak bekal) saat beli makanan untuk mengurangi styrofoam",
      ],
      dontList: [
        "Jangan membakar styrofoam karena menghasilkan asap stirena karsinogenik",
        "Jangan dibuang ke selokan atau sungai karena menyumbat aliran air",
      ],
      fallbackReason:
        "Karena styrofoam (EPS) tidak diterima sebagian besar Bank Sampah biasa, salurkan melalui TPS3R atau layanan pengelolaan residu terdekat di bawah ini.",
      isDemoMode: true,
    };
  }

  if (lower.includes("botol") || lower.includes("plastik")) {
    return {
      isValidWaste: true,
      wasteName: "Botol Plastik PET Bekas",
      category: "Anorganik",
      riskLevel: "Rendah",
      decompositionTime: "450 tahun",
      impactAnalysis:
        "Jika dibuang ke sungai atau selokan, botol plastik menyumbat saluran air, menyebabkan banjir, dan terpecah menjadi mikroplastik yang mencemari biota air.",
      safetyWarning:
        "Pastikan sisa cairan di dalam botol dibuang dan dibilas agar tidak mengundang serangga atau bau.",
      canSelfProcess: true,
      solutionSummary:
        "Dapat dipilah dan disiapkan di rumah untuk disetor ke Bank Sampah atau dimanfaatkan ulang secara aman.",
      processingSteps: [
        "Kosongkan seluruh sisa cairan di dalam botol.",
        "Bilas bagian dalam botol dengan sedikit air bersih lalu tiriskan.",
        "Lepaskan tutup botol dan label plastik (jenis plastiknya berbeda).",
        "Pipihkan botol agar hemat ruang penyimpanan sebelum disetor ke Bank Sampah.",
      ],
      doList: [
        "Pisahkan tutup botol dan badan botol",
        "Kumpulkan hingga cukup banyak untuk ditabung di Bank Sampah",
      ],
      dontList: [
        "Jangan membakar botol plastik karena menghasilkan gas beracun",
        "Jangan dibuang ke aliran sungai",
      ],
      fallbackReason:
        "Jika tidak ingin menyimpan atau mengolahnya sendiri, serahkan langsung ke Bank Sampah atau TPS3R terdekat agar didaur ulang.",
      isDemoMode: true,
    };
  }

  if (
    lower.includes("kardus") ||
    lower.includes("kertas") ||
    lower.includes("koran") ||
    lower.includes("kaleng") ||
    lower.includes("kaca")
  ) {
    return {
      isValidWaste: true,
      wasteName: lower.includes("kaleng")
        ? "Kaleng Logam Bekas"
        : lower.includes("kaca")
        ? "Botol / Wadah Kaca Bekas"
        : "Kardus & Kertas Bekas",
      category: "Anorganik",
      riskLevel: "Rendah",
      decompositionTime: lower.includes("kaca")
        ? "1.000+ tahun"
        : lower.includes("kaleng")
        ? "50–200 tahun"
        : "2–6 minggu",
      impactAnalysis:
        "Limbah anorganik yang tercampur sampah basah kehilangan nilai daur ulangnya dan mempercepat penuhnya TPA.",
      safetyWarning:
        "Hati-hati terhadap tepi kaleng yang tajam atau pecahan kaca; simpan di wadah terpisah yang kering.",
      canSelfProcess: true,
      solutionSummary:
        "Bersihkan, keringkan, dan lipat rapi agar siap disetor ke Bank Sampah terdekat.",
      processingSteps: [
        "Pastikan bebas dari sisa makanan, minyak, dan air.",
        "Lipat kardus/kertas hingga rata atau bilas kaleng/kaca hingga bersih.",
        "Simpan di tempat kering terpisah dari sampah organik.",
        "Setorkan secara berkala ke Bank Sampah atau pengepul daur ulang.",
      ],
      doList: [
        "Jaga tetap kering dan bersih agar bernilai ekonomis",
        "Ikat rapi sebelum dibawa ke Bank Sampah",
      ],
      dontList: [
        "Jangan dicampur dengan sampah dapur basah",
        "Jangan dibakar di pekarangan rumah",
      ],
      fallbackReason:
        "Salurkan langsung ke Bank Sampah atau TPS3R terdekat di bawah ini untuk didaur ulang.",
      isDemoMode: true,
    };
  }

  if (
    lower.includes("organik") ||
    lower.includes("makanan") ||
    lower.includes("sayur") ||
    lower.includes("buah") ||
    lower.includes("daun") ||
    lower.includes("nasi")
  ) {
    return {
      isValidWaste: true,
      wasteName: "Limbah Organik Dapur / Sisa Makanan",
      category: "Organik",
      riskLevel: "Rendah",
      decompositionTime: "2 minggu – 2 bulan",
      impactAnalysis:
        "Jika menumpuk tanpa dipilah di TPA, limbah organik menghasilkan gas metana yang memicu pemanasan global serta cairan lindi berbau menyengat.",
      safetyWarning:
        "Gunakan wadah tertutup untuk mencegah lalat dan cuci tangan setelah memindahkan sisa makanan.",
      canSelfProcess: true,
      solutionSummary:
        "Sangat cocok diolah mandiri di rumah menjadi kompos, biopori, atau eco-enzyme.",
      processingSteps: [
        "Pisahkan sisa makanan dari plastik, karet gelang, tusuk gigi, atau tisu.",
        "Tiriskan kuah/air berlebih agar kompos tidak terlalu basah.",
        "Potong kecil-kecil sisa sayur atau kulit buah agar lebih cepat terurai.",
        "Masukkan ke ember komposter, keranjang Takakura, atau lubang resapan biopori.",
      ],
      doList: [
        "Campurkan dengan daun kering atau sekam agar tidak bau",
        "Aduk komposter secara berkala setiap 3–5 hari",
      ],
      dontList: [
        "Jangan mencampur plastik atau minyak jelantah ke dalam kompos",
        "Jangan membuang sisa makanan langsung ke selokan",
      ],
      fallbackReason:
        "Jika tidak memiliki ruang untuk mengompos di rumah, setor ke TPS3R atau pengelola maggot BSF terdekat.",
      isDemoMode: true,
    };
  }

  if (
    lower.includes("baterai") ||
    lower.includes("minyak") ||
    lower.includes("jelantah") ||
    lower.includes("obat") ||
    lower.includes("lampu") ||
    lower.includes("b3")
  ) {
    return {
      isValidWaste: true,
      wasteName: lower.includes("minyak") || lower.includes("jelantah")
        ? "Minyak Jelantah Rumah Tangga"
        : lower.includes("obat")
        ? "Obat Kedaluwarsa"
        : lower.includes("lampu")
        ? "Lampu Neon / LED Bekas (B3)"
        : "Baterai Bekas (Limbah B3)",
      category: "B3",
      riskLevel: "Tinggi",
      decompositionTime: "100+ tahun (logam berat & bahan kimia tidak terurai)",
      impactAnalysis:
        "Limbah B3 rumah tangga mengandung bahan kimia/logam berat yang dapat meresap ke air tanah, meracuni ekosistem sungai, dan membahayakan kesehatan keluarga.",
      safetyWarning:
        "Jauhkan dari jangkauan anak-anak dan jangan dicampur dengan sampah dapur biasa.",
      canSelfProcess: false,
      solutionSummary:
        "Tidak disarankan diolah mandiri di rumah. Kemas rapat secara terpisah lalu salurkan ke Dropbox B3 atau pengepul khusus.",
      processingSteps: [
        "Simpan dalam wadah tertutup rapat, kering, dan tidak bocor.",
        "Beri label 'Limbah B3 / Berbahaya' di bagian luar wadah.",
        "Jauhkan dari sumber panas, api, dan area makanan.",
        "Serahkan ke fasilitas Dropbox B3 Dinas Lingkungan Hidup atau pengepul khusus terdaftar.",
      ],
      doList: [
        "Pisahkan sejak awal dari sampah rumah tangga lainnya",
        "Gunakan sarung tangan jika kemasan bocor",
      ],
      dontList: [
        "Jangan dibuang ke saluran air/wastafel",
        "Jangan dibakar atau ditimbun di tanah pekarangan",
      ],
      fallbackReason:
        "Limbah B3 wajib ditangani fasilitas berizin. Gunakan daftar Dropbox B3 / Pengepul Khusus di bawah ini.",
      isDemoMode: true,
    };
  }

  if (
    lower.includes("popok") ||
    lower.includes("pampers") ||
    lower.includes("diaper") ||
    lower.includes("pembalut")
  ) {
    return {
      isValidWaste: true,
      wasteName: "Popok Sekali Pakai Bekas",
      category: "Residu",
      riskLevel: "Tinggi",
      decompositionTime: "250–500 tahun",
      impactAnalysis:
        "Popok bekas mengandung plastik, gel penyerap sintetis (SAP), dan bakteri dari kotoran. Membuangnya ke sungai mencemari air bersih, memicu penyakit, dan merusak ekosistem sungai.",
      safetyWarning:
        "Bersifat infeksius. Cuci tangan dengan sabun setelah menangani popok bekas.",
      canSelfProcess: false,
      solutionSummary:
        "Popok sekali pakai tidak disarankan diolah sembarangan di rumah. Lakukan pembersihan higienis terlebih dahulu lalu salurkan ke jalur sampah residu / TPS3R.",
      processingSteps: [
        "Buang kotoran padat (feses) ke dalam kloset WC terlebih dahulu, jangan ikut dibuang ke tempat sampah.",
        "Bilas singkat jika diperlukan agar tidak menimbulkan bau menyengat dan bakteri.",
        "Gulung popok dengan rapat dan rekatkan menggunakan perekat sampingnya.",
        "Masukkan ke kantong sampah khusus residu (terpisah dari sampah organik & daur ulang).",
        "Serahkan ke petugas pengangkut sampah resmi atau TPS3R agar masuk penanganan residu yang aman.",
      ],
      doList: [
        "Selalu buang kotoran ke kloset sebelum membuang popok",
        "Pertimbangkan popok kain (clodi) untuk mengurangi timbulan limbah harian",
      ],
      dontList: [
        "Dilarang keras membuang popok ke sungai atau selokan",
        "Jangan membakar popok karena melepaskan dioksin berbahaya",
      ],
      fallbackReason:
        "Karena popok termasuk limbah residu/khusus yang sulit didaur ulang mandiri, salurkan melalui TPS3R atau layanan pengelola residu terdekat di bawah ini.",
      isDemoMode: true,
    };
  }

  // Honest fallback in Demo Mode when GEMINI_API_KEY is not configured and no matching note was entered
  return {
    isValidWaste: false,
    invalidReason:
      "Mode Demo belum dapat membaca isi gambar secara otomatis karena GEMINI_API_KEY belum terpasang di file .env.local. Silakan isi kolom 'Keterangan Tambahan' (misal: sterofoam dan sumpit kayu, botol plastik, minyak jelantah, atau sisa makanan) lalu klik Analisa lagi, atau tambahkan GEMINI_API_KEY di .env.local agar AI bisa menganalisa foto apa saja secara langsung.",
    wasteName: "Belum Teridentifikasi (Mode Demo)",
    category: "Residu",
    riskLevel: "Rendah",
    decompositionTime: "-",
    impactAnalysis: "",
    safetyWarning: "",
    canSelfProcess: false,
    solutionSummary: "",
    processingSteps: [],
    doList: [],
    dontList: [],
    fallbackReason: "",
    isDemoMode: true,
  };
}

export async function analyzeWasteImage(
  imageBase64: string,
  mimeType: string,
  note: string = ""
): Promise<WasteAnalysisResult> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    return buildDemoAnalysis(note);
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const userText = note.trim()
    ? `Analisa secara akurat seluruh objek limbah yang terlihat pada gambar ini. Catatan tambahan pengguna: "${note.trim()}".`
    : "Analisa secara akurat seluruh objek limbah rumah tangga yang terlihat pada gambar ini dan berikan panduan pengolahan yang aman.";

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },
      contents: [
        {
          role: "user",
          parts: [
            { text: userText },
            {
              inlineData: {
                mimeType: mimeType || "image/jpeg",
                data: imageBase64,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const rawText: string | undefined =
    data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error("Respons AI kosong.");
  }

  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "");

  return JSON.parse(cleaned) as WasteAnalysisResult;
}

export interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

const CHAT_SYSTEM_PROMPT = `Kamu adalah ResikAI, asisten chatbot ramah dan ahli pengelolaan limbah rumah tangga di Indonesia (mengacu pada prinsip 3R dan pedoman keselamatan lingkungan KLHK).
Gaya bahasa:
- Bahasa Indonesia yang hangat, jelas, ringkas, dan mudah dipahami masyarakat awam.
- Gunakan poin-poin singkat agar enak dibaca di layar HP dan jangan gunakan emoji.
- Fokus menjawab pertanyaan seputar: pemilahan sampah (Organik, Anorganik, Residu, B3 rumah tangga), cara pengolahan aman di rumah (kompos, eco-enzyme, pilah daur ulang), penanganan limbah berisiko (popok bekas, minyak jelantah, baterai, obat kedaluwarsa, kaca pecah, styrofoam), dan arahan ke Bank Sampah / TPS3R / Dropbox B3.
- PENTING: Jangan pernah menyarankan membakar plastik/styrofoam/popok/B3 atau membuang limbah ke sungai/selokan/wastafel.
- Jika pertanyaan di luar topik limbah/lingkungan, arahkan kembali dengan sopan ke topik pengelolaan limbah rumah tangga.`;

function buildDemoChatReply(userMessage: string): string {
  const q = userMessage.toLowerCase();

  if (q.includes("styrofoam") || q.includes("sterofoam") || q.includes("sumpit")) {
    return `Untuk **wadah styrofoam & sumpit kayu bekas**:
1. Pisahkan sumpit kayu (bisa masuk sampah organik/kompos) dari wadah styrofoam (kategori **Residu**).
2. Buang sisa makanan ke sampah organik lalu bilas ringan wadah styrofoam agar tidak bau.
3. Padatkan wadah styrofoam dan masukkan ke kantong khusus residu untuk disalurkan ke **TPS3R**.

Peringatan: Jangan membakar styrofoam karena melepaskan gas stirena beracun dan jangan dibuang ke selokan.`;
  }

  if (q.includes("popok") || q.includes("pampers") || q.includes("diaper")) {
    return `Untuk **popok sekali pakai bekas** (kategori **Residu**):
1. Buang kotoran padat (feses) ke kloset WC terlebih dahulu.
2. Bilas singkat jika perlu agar tidak bau, lalu gulung rapat menggunakan perekat sampingnya.
3. Masukkan ke kantong khusus sampah residu (pisah dari organik & daur ulang).
4. Serahkan ke petugas pengangkut resmi atau **TPS3R** terdekat.

Peringatan: Jangan dibuang ke sungai atau dibakar karena mengandung gel sintetis & plastik yang menghasilkan dioksin.`;
  }

  if (q.includes("minyak") || q.includes("jelantah")) {
    return `Untuk **minyak jelantah** (kategori **B3 / Khusus**):
1. Tunggu hingga minyak benar-benar dingin.
2. Saring remah makanan lalu tuang ke botol plastik atau jerigen bertutup rapat.
3. Kumpulkan dan setorkan ke **Bank Sampah** atau pengepul minyak jelantah (bisa diolah jadi biodiesel/sabun).

Peringatan: Jangan dibuang ke wastafel atau selokan karena bisa menyumbat pipa dan mencemari air tanah.`;
  }

  if (
    q.includes("baterai") ||
    q.includes("b3") ||
    q.includes("obat") ||
    q.includes("lampu") ||
    q.includes("elektronik")
  ) {
    return `Limbah **B3 Rumah Tangga** (baterai bekas, lampu neon/LED, obat kedaluwarsa, elektronik rusak) mengandung logam berat & zat kimia berbahaya:
1. Pisahkan dalam wadah kering & tertutup rapat, beri label **"Limbah B3"**.
2. Jauhkan dari jangkauan anak-anak dan sumber panas.
3. Salurkan ke **Dropbox B3** Dinas Lingkungan Hidup, apotek penerima obat rusak, atau cek menu **Lokasi** di ResikAI.

Peringatan: Jangan dicampur sampah dapur, jangan dibakar, dan jangan ditimbun di tanah.`;
  }

  if (
    q.includes("organik") ||
    q.includes("kompos") ||
    q.includes("makanan") ||
    q.includes("sayur") ||
    q.includes("buah")
  ) {
    return `Untuk **limbah organik** (sisa sayur, kulit buah, daun kering, ampas kopi/teh):
1. Pisahkan dari plastik, karet, dan tulang keras.
2. Bisa diolah menjadi **kompos rumahan** (metode ember tumpuk / takakura / lubang biopori) atau **eco-enzyme** dari kulit buah segar.
3. Jika tidak sempat mengompos, setor ke **TPS3R** atau pengelola maggot BSF terdekat.`;
  }

  if (
    q.includes("plastik") ||
    q.includes("botol") ||
    q.includes("kardus") ||
    q.includes("kertas") ||
    q.includes("anorganik") ||
    q.includes("daur ulang")
  ) {
    return `Untuk **limbah anorganik** (botol PET, kardus, kaleng, kaca):
1. Kosongkan isinya, bilas ringan dari sisa makanan/minuman, lalu keringkan.
2. Pisahkan tutup botol & label jika memungkinkan, lalu pipihkan agar hemat tempat.
3. Kumpulkan dan tukarkan di **Bank Sampah** terdekat agar bernilai ekonomis dan didaur ulang!`;
  }

  if (
    q.includes("bank sampah") ||
    q.includes("tps3r") ||
    q.includes("lokasi") ||
    q.includes("buang dimana") ||
    q.includes("buang di mana")
  ) {
    return `Kamu bisa menemukan daftar **Bank Sampah, TPS3R, dan Dropbox B3** lengkap dengan jam operasional dan rute Google Maps langsung di menu **Lokasi (Solusi Alternatif)** pada navigasi ResikAI. Mau saya bantu cek jenis limbahmu masuk kategori apa dulu?`;
  }

  if (
    q.includes("halo") ||
    q.includes("hai") ||
    q.includes("hi") ||
    q.includes("pagi") ||
    q.includes("siang") ||
    q.includes("sore") ||
    q.includes("malam")
  ) {
    return `Halo! Saya **ResikAI**. Siap bantu jawab pertanyaanmu seputar pengelolaan limbah rumah tangga. Kamu bisa tanya soal cara pilah sampah, mengolah minyak jelantah, sterofoam, popok bekas, kompos organik, hingga limbah B3 seperti baterai & obat kedaluwarsa. Ada limbah apa di rumah yang mau ditanyakan?`;
  }

  return `Terima kasih sudah bertanya ke **ResikAI**!

Secara umum, limbah rumah tangga dibagi menjadi 4 kategori:
• **Organik**: sisa makanan/daun → cocok untuk kompos/biopori.
• **Anorganik**: botol plastik, kardus, kaleng → bersihkan & setor ke Bank Sampah.
• **Residu**: styrofoam, popok, pembalut → kemas higienis & salurkan ke TPS3R.
• **B3**: baterai, minyak jelantah, obat kedaluwarsa → wadah terpisah & setor ke Dropbox B3.

Coba sebutkan nama limbah spesifiknya (misal: *"cara buang sterofoam dan sumpit kayu"* atau *"baterai bekas dibuang ke mana"*), atau gunakan fitur **Scan** untuk foto langsung limbahmu!`;
}

export async function chatWithResikAI(
  messages: ChatMessageInput[]
): Promise<{ reply: string; isDemoMode: boolean }> {
  const apiKey = process.env.GEMINI_API_KEY;
  const lastUserMsg =
    [...messages].reverse().find((m) => m.role === "user")?.content || "";

  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    return {
      reply: buildDemoChatReply(lastUserMsg),
      isDemoMode: true,
    };
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const contents = messages.slice(-12).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: CHAT_SYSTEM_PROMPT }],
        },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 700,
        },
      }),
    });

    if (!response.ok) {
      return {
        reply: buildDemoChatReply(lastUserMsg),
        isDemoMode: true,
      };
    }

    const data = await response.json();
    const reply: string | undefined =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reply) {
      return {
        reply: buildDemoChatReply(lastUserMsg),
        isDemoMode: true,
      };
    }

    return { reply: reply.trim(), isDemoMode: false };
  } catch {
    return {
      reply: buildDemoChatReply(lastUserMsg),
      isDemoMode: true,
    };
  }
}
