/* =========================================================================
   ROBOT-TTS.JS — Giọng đọc AI (Kokoro-Vietnamese-Lite) chạy ngay trong trình duyệt
   - Nạp LƯỜI: chỉ khi người học bấm Chip-Bot lần đầu mới tải (~26 MB, sau đó trình
     duyệt tự cache). Không tải gì lúc mở trang.
   - Chạy hoàn toàn ở client: ONNX Runtime Web (WASM 1 luồng, không cần COOP/COEP),
     từ điển âm vị SEA-G2P nén gzip (~17,8 MB) và mô hình kokoro_vi_lite.onnx (~8,8 MB).
   - API:  robotTTS.speak(html, { onStatus })   → đọc to nội dung bong bóng thoại
           robotTTS.stop()                      → tắt ngang câu đang đọc
           robotTTS.stripToSpeech(html)         → chuẩn hóa HTML → chữ đọc được
   ========================================================================= */
import { SeaDictionary, phonemizeChunks } from "./frontend.js";

const ORT_CDN = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/ort.min.js";
const ASSET = (name) => new URL("./" + name, import.meta.url).href;

const VOICE = 0;          // 0 = Diễm Trinh (nữ), 1 = Đức Duy (nam)
const SPEED = 1.0;        // 0.5 – 2.0
const SAMPLE_RATE = 24000;
const MAX_BATCH_CHARS = 1500;  // giới hạn frontend là 2000 ký tự/lần → cắt lô dưới mức đó
const SILENCE_SAMPLES = Math.round(SAMPLE_RATE * 0.12); // ngắt 0,12s giữa các lô

let boot = null;          // Promise<{ session, vocab, dict }> — chỉ nạp một lần
let player = null;        // <audio> dùng chung
let playerUrl = null;     // blob URL của câu đang phát (để thu hồi)
let job = 0;              // câu mới hơn sẽ vô hiệu hóa kết quả của câu cũ

/* ------------------------- CHUẨN HÓA VĂN BẢN -> LỜI ĐỌC ------------------------- */
export function stripToSpeech(html) {
    return String(html == null ? "" : html)
        .replace(/<[^>]*>/g, " ")                          // bỏ thẻ HTML
        .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, " ") // bỏ emoji (ngắt nhịp)
        .replace(/\s+/g, " ")
        .trim();
}

/* --------------------------- CẮT VĂN BẢN DÀI THÀNH LÔ --------------------------- */
// Văn bản dài hơn 2000 ký tự sẽ tự cắt thành nhiều lô ≤ 1500 ký tự, ưu tiên cắt ở
// cuối câu → dấu phẩy/chấm phẩy → khoảng trắng. Âm thanh các lô được nối lại.
export function splitIntoBatches(text, maxLen) {
    const out = [];
    let rest = String(text == null ? "" : text).replace(/\s+/g, " ").trim();
    while (rest.length > maxLen) {
        const head = rest.slice(0, maxLen);
        let cut = 0;
        for (const re of [/[.!?…]\s+/g, /[,;:]\s+/g, /\s+/g]) {
            let m, last = -1;
            while ((m = re.exec(head)) !== null) last = m.index + m[0].length;
            if (last > 0) { cut = last; break; }
        }
        if (!cut) cut = maxLen;
        out.push(rest.slice(0, cut).trim());
        rest = rest.slice(cut).trim();
    }
    if (rest) out.push(rest);
    return out;
}

/* ------------------------------- NẠP LƯỜI TỪNG MẢNH ------------------------------- */
function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
        if (window.ort && window.ort.InferenceSession) return resolve();
        const el = document.createElement("script");
        el.src = src;
        el.onload = () => resolve();
        el.onerror = () => reject(new Error("Không tải được ONNX Runtime (" + src + ")"));
        document.head.appendChild(el);
    });
}

// Từ điển SEA-G2P được lưu dạng .gz để site nhẹ hơn ~4 lần; giải nén bằng DecompressionStream
async function fetchGzipBytes(url) {
    if (typeof DecompressionStream !== "function")
        throw new Error("Trình duyệt quá cũ — cần trình duyệt hỗ trợ DecompressionStream (Chrome 80+, Safari 16.4+, Firefox 113+).");
    const res = await fetch(url);
    if (!res.ok) throw new Error("Không tải được từ điển âm vị (" + res.status + ")");
    let bytes = new Uint8Array(await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
    // Một số host tự nén gzip thêm lần nữa → giải nén tiếp cho tới khi hết lớp gzip
    for (let i = 0; i < 2 && bytes[0] === 0x1f && bytes[1] === 0x8b; i++) {
        const again = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
        bytes = new Uint8Array(await new Response(again).arrayBuffer());
    }
    return bytes;
}

function bootEngine(onStatus) {
    if (boot) return boot;
    boot = (async () => {
        onStatus && onStatus("🔊 Đang tải giọng đọc AI (chỉ lần đầu, ~26 MB)…");
        await loadScriptOnce(ORT_CDN);
        ort.env.wasm.numThreads = 1;   // 1 luồng: chạy được trên GitHub Pages, không cần COOP/COEP

        onStatus && onStatus("🔊 Đang nạp từ điển tiếng Việt…");
        const [cfg, dictBytes] = await Promise.all([
            fetch(ASSET("config.json")).then((r) => r.json()),
            fetchGzipBytes(ASSET("sea_g2p.bin.gz")),
        ]);
        const dict = new SeaDictionary(dictBytes);

        onStatus && onStatus("🔊 Đang khởi động bộ tổng hợp giọng nói…");
        const session = await ort.InferenceSession.create(ASSET("kokoro_vi_lite.onnx"), {
            executionProviders: ["wasm"],
        });
        return { session, vocab: cfg.vocab, dict };
    })();
    // Nạp lỗi thì lần bấm sau thử lại
    boot.catch(() => { boot = null; });
    return boot;
}

/* --------------------------------- PHÁT ÂM THANH --------------------------------- */
// Float32Array (24kHz mono) -> WAV 16-bit để phát bằng thẻ <audio>
function encodeWAV(samples, sampleRate) {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);
    const writeString = (offset, str) => {
        for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };
    writeString(0, "RIFF");
    view.setUint32(4, 36 + samples.length * 2, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, "data");
    view.setUint32(40, samples.length * 2, true);
    let offset = 44;
    for (let i = 0; i < samples.length; i++, offset += 2) {
        const s = Math.max(-1, Math.min(1, samples[i]));
        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }
    return new Blob([view], { type: "audio/wav" });
}

export function stop() {
    job++;
    if (player) {
        try { player.pause(); } catch (e) { }
    }
    if (playerUrl) {
        URL.revokeObjectURL(playerUrl);
        playerUrl = null;
    }
}

/* ------------------------------------ ĐỌC TO ------------------------------------ */
export async function speak(html, opts) {
    const text = stripToSpeech(html);
    stop();
    if (!text) return;
    const myJob = job;
    const onStatus = (opts && opts.onStatus) || function () { };
    const voice = (opts && opts.voice != null) ? Number(opts.voice) : VOICE;
    const speed = (opts && opts.speed != null) ? Number(opts.speed) : SPEED;

    const { session, vocab, dict } = await bootEngine(onStatus);
    if (myJob !== job) return;   // đã có câu mới hơn trong lúc nạp

    const batches = splitIntoBatches(text, MAX_BATCH_CHARS);
    const parts = [];
    let total = 0;
    for (let b = 0; b < batches.length; b++) {
        if (batches.length > 1) onStatus("🔊 Đang tạo giọng đọc… (" + (b + 1) + "/" + batches.length + ")");
        const { chunks } = phonemizeChunks(batches[b], dict, vocab);
        for (const chunk of chunks) {
            const out = await session.run({
                input_ids: new ort.Tensor("int64", BigInt64Array.from(chunk.tokens, BigInt), [1, chunk.tokens.length]),
                speed: new ort.Tensor("float32", new Float32Array([speed]), [1]),
                voice: new ort.Tensor("int64", BigInt64Array.of(BigInt(voice)), [1]),
            });
            if (myJob !== job) return;
            parts.push(out.waveform.data);
            total += out.waveform.data.length;
        }
        if (b < batches.length - 1) {
            parts.push(new Float32Array(SILENCE_SAMPLES));
            total += SILENCE_SAMPLES;
        }
    }

    const merged = new Float32Array(total);
    let pos = 0;
    for (const arr of parts) {
        merged.set(arr, pos);
        pos += arr.length;
    }

    if (playerUrl) URL.revokeObjectURL(playerUrl);
    playerUrl = URL.createObjectURL(encodeWAV(merged, SAMPLE_RATE));
    if (!player) player = new Audio();
    player.src = playerUrl;
    player.play().catch(function () { /* trình duyệt chặn autoplay — bỏ qua */ });
}
