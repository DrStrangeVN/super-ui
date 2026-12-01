---
name: macos-liquid-glass-ui
description: Thiết kế giao diện Minimal Specular Liquid Glass thống nhất cho cả Desktop App (macOS AppKit NSVisualEffectView + WKWebView, Electron) và Web App (React, Next.js, Vue, Tailwind, Responsive Mobile/Desktop). Nền phẳng trung tính sạch, thẻ kính mờ tối giản không lạm dụng gradient, viền hairline bắt sáng, hỗ trợ Dark/Light & Reduce Transparency.
---

# Design System: Minimal Specular Liquid Glass (Unified App + Web UI)

Áp dụng thống nhất phong cách **Minimal Specular Liquid Glass** (theo ngôn ngữ macOS Tahoe 26 / Apple HIG, đã tinh giản tối đa gradient) cho **cả Desktop App lẫn Web App**, gồm 2 theme **Dark (`#0C0E14`)** và **Light (`#F4F5F8`)** kèm 3 mức trong suốt (`clear` / `balanced` / `solid`).

---

## 1. Nguyên tắc Thống nhất App & Web (Bắt buộc)

1. **Tahoe 26 Chrome-Only Glass & Linear Inset Sheet (Không lạm dụng Gradient)**
   - **Quy tắc vàng macOS Tahoe 26**: Kính mờ (`backdrop-filter: blur(22px) saturate(135%)`) chỉ dùng trên **lớp điều hướng & chrome nổi** (sidebar rail lõm ngoài, sticky topbar, floating dock, `⌘K` command palette, context menu, popover `364px`, modal sheet). Vùng làm việc chính đặt trong **Inset Content Sheet** bo góc `13px` nền phẳng mờ/matte sắc nét (`#101217` Dark / `#FFFFFF` Light, `margin: 8px 8px 8px 0` trên desktop) với đường kẻ cấu trúc `1px solid var(--line)` (Geist 2.0 Structural Grid) thay vì cắt vụn mọi nội dung thành thẻ kính rời rạc.
   - **Web / React / Next.js / PWA**: Nền ngoài giữ phẳng sạch (`#08090C` Dark / `#EFF1F5` Light — **tuyệt đối không** dùng `linear-gradient`, `radial-gradient`, `<linearGradient>` hay phát sáng neon trên nền trang, thẻ, bảng, biểu đồ hay nút CTA).
   - **macOS Native (`NSVisualEffectView`)**: Vỏ cửa sổ trong suốt (`FullSizeContentView`) để `NSVisualEffectView` (`blendingMode = BehindWindow`) tạo độ sâu dưới rail ngoài, kết hợp khung cửa sổ bo `18px` (`● ● ●` traffic lights) và nội dung inset sạch.
   - Hỗ trợ 3 cường độ kính (`glass-clear`, mặc định `balanced`, `glass-solid`) và tự động chuyển bề mặt đặc tương phản cao khi bật `reduce-transparency` / `prefers-reduced-transparency: reduce`.

2. **Bề mặt Nổi Đục Cao & Tối giản Màu sắc**
   - Mọi popup/overlay nằm đè lên nội dung (context menu `.menu`, dropdown, command palette, modal, toast) **BẮT BUỘC** dùng `--menu-bg` (`rgba(22,25,35,0.95)` Dark / `rgba(255,255,255,0.96)` Light) + `backdrop-filter: blur(40px) saturate(200%)` + `z-index` cao (`.menu-open { z-index: 80 }`, `.menu { z-index: 90 }`).
   - Nút CTA chính (`.pb`) dùng **màu phẳng đồng nhất** (`#2563EB` Dark / `#0071E3` Light); badge `.tag`, avatar chữ cái `.av`, version pill dùng nền trung tính `--raised`; không tô màu nền hàng bảng đại trà hay phát sáng neon `.live`. Màu sắc chỉ dành cho trạng thái & dữ liệu (`Online`, `% CPU`, cảnh báo).

3. **Bo góc Đồng tâm (Concentric Corner Radii)**
   - Cửa sổ chính: `18px–22px`
   - Sidebar / Card / Panel / List container: `14px–16px`
   - Ô chỉ số con / Tile (`.u-box`, `.u-col`): `10px–12px`
   - Nút icon vuông / Input: `7px–9px`
   - Pill button (`.pb`, `.gb`), Search, Segmented control (`.seg`), Badge (`.tag`), Switch (`.sw`), Toast, Batch Bar: **`99px` (viên nang hoàn toàn)**.

4. **Kiểu chữ, Biểu tượng & Chuyển động**
   - Font stack: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", sans-serif` + `font-variant-numeric: tabular-nums` + `-webkit-font-smoothing: antialiased`.
   - **Không dùng Unicode emoji** làm icon điều hướng/nút/trạng thái; dùng SVG nét đơn đồng nhất `stroke-width: 1.8`. Menu Bar macOS chỉ hiển thị **logo template đơn sắc** (`button.title = @""`).
   - Motion: `--ease: cubic-bezier(0.16, 1, 0.3, 1)` (`120ms` / `180ms` / `280ms`), tuân thủ `prefers-reduced-motion` và `reduce-transparency`.

---

## 2. Cấu trúc Layout & Responsive (App & Web)

1. **Desktop App (`1180×810`, min `940×640`) & Web (`>= 1021px`)**:
   - Lưới 2 cột: `Sidebar (246px, thu gọn 0px qua ⌘\) + Main scrollable`.
   - **Sidebar**: Squircle logo + Tên app + Version pill → Điều hướng màn hình (`Clusters/Home`, `Analytics`, `Settings`) → Danh sách truy cập nhanh → Footer vòng tiến độ SLA.
   - **Header workspace**: Icon ngữ cảnh + Tiêu đề ngắn + Pill `⌘K` Command Palette + các nút icon tròn + CTA phẳng `+ Add`.
   - **Nội dung**: Hàng thẻ chỉ số (3–4 cột) → Bộ lọc viên nang + chuyển chế độ **Danh sách (List)** / **Lưới 2 cột (Grid)** → Thanh Batch Bar nổi khi chọn nhiều dòng.
2. **Tablet (`769px – 1020px`) & Mobile (`<= 768px`, chuẩn `390×844`)**:
   - Tablet thu Sidebar còn `214px`, KPI còn `2` cột.
   - Mobile ẩn Sidebar thành drawer trượt (`visibility: hidden; pointer-events: none` khi đóng, mở trên `.drawer-scrim`), xếp `1` cột, thu gọn nút `+` và search trên header một hàng (`scrollWidth <= clientWidth`).
3. **Menu Bar Popover (`364px` rộng — dành cho macOS App)**:
   - Padding `12px 13px 11px`, pill tabs `.pbar`, tile bo `12px`, gợi ý cuộn `.has-more::after`.

---

## 3. Bộ CSS Design Tokens Thống Nhất (Copy trực tiếp)

```css
:root{
  color-scheme:dark;
  --ease:cubic-bezier(0.16, 1, 0.3, 1);
  --dur-fast:120ms; --dur-med:180ms; --dur-slow:280ms;
  --bg:rgba(18,20,28,0.52);
  --side-bg:rgba(15,17,24,0.72);
  --panel:rgba(255,255,255,0.038);
  --panel-solid:#141720;
  --menu-bg:rgba(22,25,35,0.95);
  --raised:rgba(255,255,255,0.06);
  --hover:rgba(255,255,255,0.045);
  --sel:rgba(255,255,255,0.09);
  --line:rgba(255,255,255,0.085);
  --line2:rgba(255,255,255,0.15);
  --specular:inset 0 0.5px 0 rgba(255,255,255,0.14);
  --specular-subtle:inset 0 0.5px 0 rgba(255,255,255,0.09);
  --glass-blur:blur(20px) saturate(130%);
  --text:#F3F5F9; --muted:#A7B0C5; --dim:#7E879D;
  --green:#34D399; --green-s:rgba(52,211,153,0.12);
  --indigo:#A78BFA; --indigo-s:rgba(167,139,250,0.12);
  --amber:#FBBF24; --amber-s:rgba(251,191,36,0.12);
  --cyan:#38BDF8; --cyan-s:rgba(56,189,248,0.12);
  --rose:#FB7185; --rose-s:rgba(251,113,133,0.12);
  --track:rgba(255,255,255,0.08);
  --pop:inset 0 1px 0 rgba(255,255,255,0.16), 0 18px 48px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.12);
  --card-shadow:inset 0 0.5px 0 rgba(255,255,255,0.10), 0 2px 8px rgba(0,0,0,0.14);
  --card-shadow-hover:inset 0 0.5px 0 rgba(255,255,255,0.16), 0 6px 16px rgba(0,0,0,0.20);
}
html.light,body.light{
  color-scheme:light;
  --bg:rgba(244,245,248,0.88);
  --side-bg:rgba(255,255,255,0.74);
  --panel:rgba(255,255,255,0.86);
  --panel-solid:#FFFFFF;
  --menu-bg:rgba(255,255,255,0.96);
  --raised:rgba(15,23,42,0.04);
  --hover:rgba(15,23,42,0.03);
  --sel:rgba(15,23,42,0.065);
  --line:rgba(15,23,42,0.08);
  --line2:rgba(15,23,42,0.14);
  --specular:inset 0 1px 0 rgba(255,255,255,0.96);
  --specular-subtle:inset 0 0.5px 0 rgba(255,255,255,0.85);
  --text:#141622; --muted:#474D61; --dim:#646B80;
  --green:#059669; --green-s:rgba(5,150,105,0.10);
  --indigo:#6D28D9; --indigo-s:rgba(109,40,217,0.09);
  --amber:#B45309; --amber-s:rgba(180,83,9,0.10);
  --cyan:#0284C7; --cyan-s:rgba(2,132,199,0.10);
  --rose:#E11D48; --rose-s:rgba(225,29,72,0.09);
  --track:rgba(15,23,42,0.07);
  --pop:inset 0 1px 0 rgba(255,255,255,0.95), 0 16px 40px rgba(15,23,42,0.12), 0 0 0 1px rgba(15,23,42,0.07);
  --card-shadow:inset 0 0.5px 0 rgba(255,255,255,0.96), 0 1px 4px rgba(15,23,42,0.04);
  --card-shadow-hover:inset 0 0.5px 0 #FFFFFF, 0 4px 12px rgba(15,23,42,0.07);
}
body.glass-clear{--bg:rgba(18,20,28,0.36);--side-bg:rgba(15,17,24,0.52);--panel:rgba(255,255,255,0.025)}
body.light.glass-clear{--bg:rgba(244,245,248,0.68);--side-bg:rgba(255,255,255,0.54);--panel:rgba(255,255,255,0.64)}
body.glass-solid{--bg:rgba(18,20,28,0.88);--side-bg:rgba(15,17,24,0.92);--panel:rgba(255,255,255,0.065)}
body.light.glass-solid{--bg:rgba(244,245,248,0.96);--side-bg:#FFFFFF;--panel:#FFFFFF}
.lg-wallpaper{position:fixed;inset:0;z-index:0;pointer-events:none;background-color:#0C0E14}
html.light .lg-wallpaper,body.light .lg-wallpaper{background-color:#F4F5F8}
.pb{height:30px;padding:0 14px;border-radius:99px;background:#2563EB;color:#FFFFFF;border:1px solid rgba(255,255,255,0.18)}
body.light .pb{background:#0071E3;border-color:rgba(0,113,227,0.32)}
```

---

## 4. Triển khai theo Nền tảng (`App` vs `Web`)

- **Web / React / Next.js / Tailwind / PWA**: Xem [references/web-ui-architecture.md](./references/web-ui-architecture.md), bộ CSS chuẩn [references/tokens.css](./references/tokens.css) và bản mẫu chạy trực tiếp [examples/web-ui-demo.html](./examples/web-ui-demo.html).
  - Không gắn `backdrop-filter` trực tiếp lên `.shell` full viewport; gắn trên `.side`, `.card`, `.ins`, `.list`, `.lh`, `.search`, `.menu`, `.pal`.
  - Hỗ trợ fallback `@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))` và drawer `<= 768px`.
- **macOS Native / Desktop Hybrid (`AppKit` + `WKWebView`)**: Xem [references/native-macos-host.md](./references/native-macos-host.md).
  - `NSWindow` trong suốt (`FullSizeContentView`, `backgroundColor = clearColor`) + `NSVisualEffectView` (`BehindWindow`, `FollowsWindowActiveState`) + `WKWebView` (`drawsBackground = NO`).
  - Hỗ trợ `NSWorkspaceAccessibilityDisplayOptionsDidChangeNotification` (`Reduce Transparency`) và tiết kiệm pin khi cửa sổ bị che (`occlusionState`).
