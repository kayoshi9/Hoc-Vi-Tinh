// Kho spritesheet vật phẩm Chip-Bot (ảnh do người dùng cung cấp).
// Mỗi cấp = 1 ảnh lưới 3×3 chứa đủ 9 vật phẩm, thứ tự hàng trên-trái → dưới-phải:
//   cyber_glasses, wifi_antenna, vr_visor, quantum_core, jetpack_wings,
//   defender_drone, mini_pet_bot, code_crown, infinity_reactor
// Ảnh gốc để ở assets/items/, chạy tools/prep_item_sheets.py để xoá nền xám → assets/items/clean/.
// Thêm ảnh cấp mới vào mục levels (đường dẫn tính từ assets/items/).
window.ITEM_SHEETS = {
    // Tăng số này mỗi lần đóng gói lại ảnh để trình duyệt không dùng bản cache cũ
    version: 3,
    layout: { cols: 3, rows: 3 },
    order: [
        "cyber_glasses", "wifi_antenna", "vr_visor",
        "quantum_core", "jetpack_wings", "defender_drone",
        "mini_pet_bot", "code_crown", "infinity_reactor"
    ],
    levels: {
        1: "clean/item-sheet-lv1.png"
    },
    // Sheet động (tools/pack_item_anim.py): mỗi cấp 1 folder anim/lv<N>/<id>.webp (dải khung xếp ngang)
    anim: {
        levels: {
            1: 8,
            2: 8,
            3: 8,
            4: 8,
            5: 8,
            6: 8,
            7: 8,
            8: 8,
            9: 8,
            10: 8
        }
    }
};
