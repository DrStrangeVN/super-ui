// language: Swift, file: ios-loon-kit.swift, target: iOS 17+ / iOS 26 Liquid Glass / Swift 6
// super-ui Canonical iPhone Kit — Borderless Porcelain & Midnight Standard (Loon 3.5 / T-VPN v5.5 / T-Money v3.5)
// Drop directly into any iPhone SwiftUI target. Zero external dependencies.

import SwiftUI

// MARK: - 1. Four-Mode iPhone Theme Style (Sáng | Tối | Đen | Hệ thống)

public enum TAppIOSThemeStyle: String, CaseIterable, Identifiable, Codable, Sendable {
    case light
    case midnight
    case oled
    case system

    public var id: String { rawValue }

    public var title: String {
        switch self {
        case .light: return "Sáng · Porcelain"
        case .midnight: return "Tối · Midnight"
        case .oled: return "Đen · Pure OLED"
        case .system: return "Hệ thống · Auto"
        }
    }

    public var shortTitle: String {
        switch self {
        case .light: return "Sáng"
        case .midnight: return "Tối"
        case .oled: return "Đen"
        case .system: return "Hệ thống"
        }
    }

    public var iconName: String {
        switch self {
        case .light: return "sun.max.fill"
        case .midnight: return "moon.stars.fill"
        case .oled: return "moon.fill"
        case .system: return "iphone"
        }
    }

    public var preferredColorScheme: ColorScheme? {
        switch self {
        case .light: return .light
        case .midnight, .oled: return .dark
        case .system: return nil
        }
    }
}

// MARK: - 2. Borderless Porcelain & Midnight Palette (ZERO Dark Card Outlines)

public struct TAppIOSPalette: Sendable, Equatable {
    public let style: TAppIOSThemeStyle
    public let isDark: Bool
    public let reduceTransparency: Bool

    public let canvas: Color
    public let card: Color
    public let cardSecondary: Color
    public let selected: Color
    public let divider: Color
    /// Always Color.clear — card outlines are banned on iPhone surfaces.
    public let border: Color = .clear
    public let primaryText: Color
    public let secondaryText: Color
    public let accent: Color
    public let chevronBg: Color
    public let chevronFg: Color
    public let editPillBg: Color

    public let success: Color = Color(tAppHex: 0x2FD16B)
    public let warning: Color = Color(tAppHex: 0xF59E0B)
    public let danger: Color = Color(tAppHex: 0xF15123)

    public init(
        style: TAppIOSThemeStyle,
        colorScheme: ColorScheme,
        accentLight: Color = Color(tAppHex: 0x3D68FF),
        accentDark: Color = Color(tAppHex: 0x4E77FF),
        reduceTransparency: Bool = false
    ) {
        self.style = style
        self.reduceTransparency = reduceTransparency

        let resolved: Variant = {
            switch style {
            case .light: return .light
            case .midnight: return .midnight
            case .oled: return .oled
            case .system: return colorScheme == .dark ? .midnight : .light
            }
        }()

        switch resolved {
        case .light:
            self.isDark = false
            self.canvas = Color(tAppHex: 0xF5F6FA)
            self.card = Color(tAppHex: 0xFFFFFF)
            self.cardSecondary = Color(tAppHex: 0xEFF1F7)
            self.selected = Color(tAppHex: 0xE7EEFF)
            self.divider = Color(tAppHex: 0x0F172A, alpha: 0.06)
            self.primaryText = Color(tAppHex: 0x111827)
            self.secondaryText = Color(tAppHex: 0x8E95A5)
            self.accent = accentLight
            self.chevronBg = Color(tAppHex: 0xECEFF6)
            self.chevronFg = Color(tAppHex: 0x64748B)
            self.editPillBg = Color(tAppHex: 0xE8EEFA)

        case .midnight:
            self.isDark = true
            self.canvas = Color(tAppHex: 0x12121D)
            self.card = Color(tAppHex: 0x1E1E2C)
            self.cardSecondary = Color(tAppHex: 0x292A3D)
            self.selected = Color(tAppHex: 0x32344A)
            self.divider = Color.white.opacity(0.065)
            self.primaryText = Color(tAppHex: 0xFFFFFF)
            self.secondaryText = Color(tAppHex: 0xAEB4CC)
            self.accent = accentDark
            self.chevronBg = Color(tAppHex: 0x2B2C3F)
            self.chevronFg = Color(tAppHex: 0x949AB3)
            self.editPillBg = Color(tAppHex: 0x26283C)

        case .oled:
            self.isDark = true
            self.canvas = Color(tAppHex: 0x000000)
            self.card = Color(tAppHex: 0x141418)
            self.cardSecondary = Color(tAppHex: 0x202026)
            self.selected = Color(tAppHex: 0x2A2B33)
            self.divider = Color.white.opacity(0.075)
            self.primaryText = Color(tAppHex: 0xFFFFFF)
            self.secondaryText = Color(tAppHex: 0xA7A7B2)
            self.accent = accentDark
            self.chevronBg = Color(tAppHex: 0x25252C)
            self.chevronFg = Color(tAppHex: 0x8E8E98)
            self.editPillBg = Color(tAppHex: 0x23242E)
        }
    }

    /// Whisper-soft lift in Light mode only; zero muddy shadow in Dark/OLED.
    public var cardShadow: Color {
        isDark ? .clear : Color(tAppHex: 0x0F172A, alpha: 0.032)
    }

    /// Crisp lift reserved strictly for floating circular toolbar controls.
    public var controlShadow: Color {
        isDark ? Color.black.opacity(0.24) : Color(tAppHex: 0x0F172A, alpha: 0.06)
    }

    private enum Variant { case light, midnight, oled }
}

private struct TAppIOSPaletteKey: EnvironmentKey {
    static let defaultValue = TAppIOSPalette(style: .system, colorScheme: .light)
}

public extension EnvironmentValues {
    var tAppIOSPalette: TAppIOSPalette {
        get { self[TAppIOSPaletteKey.self] }
        set { self[TAppIOSPaletteKey.self] = newValue }
    }
}

public extension Color {
    init(tAppHex hex: UInt32, alpha: Double = 1.0) {
        self.init(
            .sRGB,
            red: Double((hex >> 16) & 0xFF) / 255.0,
            green: Double((hex >> 8) & 0xFF) / 255.0,
            blue: Double(hex & 0xFF) / 255.0,
            opacity: alpha
        )
    }
}

// MARK: - 3. Borderless Porcelain Card Modifier

public extension View {
    /// Canonical borderless iPhone card surface: 18pt continuous squircle, zero dark outline,
    /// whisper 0.032 lift in Light mode, pure surface elevation in Midnight/OLED.
    func tAppBorderlessCard(
        palette: TAppIOSPalette,
        cornerRadius: CGFloat = 18,
        fill: Color? = nil
    ) -> some View {
        self
            .background(fill ?? palette.card)
            .clipShape(RoundedRectangle(cornerRadius: cornerRadius, style: .continuous))
            .shadow(
                color: palette.cardShadow,
                radius: palette.isDark ? 0 : 10,
                y: palette.isDark ? 0 : 3
            )
    }
}

// MARK: - 4. Core Loon-Grade iPhone Primitives

public struct TAppIOSCircleToolbarButton: View {
    public let systemName: String
    public let palette: TAppIOSPalette
    public var size: CGFloat = 36
    public var tint: Color? = nil

    public init(systemName: String, palette: TAppIOSPalette, size: CGFloat = 36, tint: Color? = nil) {
        self.systemName = systemName
        self.palette = palette
        self.size = size
        self.tint = tint
    }

    public var body: some View {
        ZStack {
            Circle().fill(palette.card)
            Image(systemName: systemName)
                .font(.system(size: size * 0.42, weight: .semibold))
                .foregroundStyle(tint ?? palette.primaryText)
        }
        .frame(width: size, height: size)
        .shadow(color: palette.controlShadow, radius: 8, y: 2)
    }
}

public struct TAppIOSChevronCircle: View {
    public let palette: TAppIOSPalette
    public var rotated: Bool = false
    public var size: CGFloat = 22

    public init(palette: TAppIOSPalette, rotated: Bool = false, size: CGFloat = 22) {
        self.palette = palette
        self.rotated = rotated
        self.size = size
    }

    public var body: some View {
        ZStack {
            Circle().fill(palette.chevronBg)
            Image(systemName: "chevron.right")
                .font(.system(size: size * 0.44, weight: .bold))
                .foregroundStyle(palette.chevronFg)
                .rotationEffect(.degrees(rotated ? 90 : 0))
                .animation(.spring(response: 0.24, dampingFraction: 0.84), value: rotated)
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}

public struct TAppIOSStatusDot: View {
    public let active: Bool
    public var size: CGFloat = 9

    public init(active: Bool, size: CGFloat = 9) {
        self.active = active
        self.size = size
    }

    public var body: some View {
        Circle()
            .fill(active ? Color(tAppHex: 0x2FD16B) : Color(tAppHex: 0xCBD1DC).opacity(0.65))
            .frame(width: size, height: size)
    }
}

public struct TAppIOSIconTile: View {
    public let systemName: String
    public let color: Color
    public var size: CGFloat = 30
    public var cornerRadius: CGFloat = 8

    public init(systemName: String, color: Color, size: CGFloat = 30, cornerRadius: CGFloat = 8) {
        self.systemName = systemName
        self.color = color
        self.size = size
        self.cornerRadius = cornerRadius
    }

    public var body: some View {
        ZStack {
            RoundedRectangle(cornerRadius: cornerRadius, style: .continuous).fill(color)
            Image(systemName: systemName)
                .font(.system(size: size * 0.50, weight: .semibold))
                .foregroundStyle(.white)
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}

public struct TAppIOSGroupedSection<Content: View>: View {
    public let title: String
    public let subtitle: String?
    public let palette: TAppIOSPalette
    public let toggle: Binding<Bool>?
    private let content: Content

    public init(
        title: String,
        subtitle: String? = nil,
        palette: TAppIOSPalette,
        toggle: Binding<Bool>? = nil,
        @ViewBuilder content: () -> Content
    ) {
        self.title = title
        self.subtitle = subtitle
        self.palette = palette
        self.toggle = toggle
        self.content = content()
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            VStack(alignment: .leading, spacing: 4) {
                HStack(alignment: .center, spacing: 12) {
                    Text(title)
                        .font(.system(size: 22, weight: .bold))
                        .foregroundStyle(palette.primaryText)
                        .lineLimit(1)
                    Spacer(minLength: 8)
                    if let toggle {
                        Toggle("", isOn: toggle)
                            .labelsHidden()
                            .tint(palette.accent)
                    }
                }
                if let subtitle, !subtitle.isEmpty {
                    Text(subtitle)
                        .font(.system(size: 13))
                        .foregroundStyle(palette.secondaryText)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }
            .padding(.horizontal, 4)

            VStack(spacing: 0) {
                content
            }
            .tAppBorderlessCard(palette: palette, cornerRadius: 18)
        }
    }
}

public struct TAppIOSSettingsRow<Trailing: View>: View {
    public let icon: String
    public let iconColor: Color
    public let title: String
    public let subtitle: String?
    public let palette: TAppIOSPalette
    public let showDivider: Bool
    private let trailing: Trailing

    public init(
        icon: String,
        iconColor: Color,
        title: String,
        subtitle: String? = nil,
        palette: TAppIOSPalette,
        showDivider: Bool = true,
        @ViewBuilder trailing: () -> Trailing
    ) {
        self.icon = icon
        self.iconColor = iconColor
        self.title = title
        self.subtitle = subtitle
        self.palette = palette
        self.showDivider = showDivider
        self.trailing = trailing()
    }

    public var body: some View {
        VStack(spacing: 0) {
            HStack(spacing: 12) {
                TAppIOSIconTile(systemName: icon, color: iconColor)
                VStack(alignment: .leading, spacing: 2) {
                    Text(title)
                        .font(.system(size: 15.5, weight: .medium))
                        .foregroundStyle(palette.primaryText)
                        .lineLimit(2)
                    if let subtitle, !subtitle.isEmpty {
                        Text(subtitle)
                            .font(.system(size: 12))
                            .foregroundStyle(palette.secondaryText)
                            .lineLimit(2)
                    }
                }
                Spacer(minLength: 8)
                trailing
            }
            .padding(.horizontal, 14)
            .padding(.vertical, 12)
            .contentShape(Rectangle())

            if showDivider {
                Rectangle()
                    .fill(palette.divider)
                    .frame(height: 0.67)
                    .padding(.leading, 56)
            }
        }
    }
}

public extension TAppIOSSettingsRow where Trailing == TAppIOSChevronCircle {
    init(
        icon: String,
        iconColor: Color,
        title: String,
        subtitle: String? = nil,
        palette: TAppIOSPalette,
        showDivider: Bool = true
    ) {
        self.init(
            icon: icon,
            iconColor: iconColor,
            title: title,
            subtitle: subtitle,
            palette: palette,
            showDivider: showDivider
        ) {
            TAppIOSChevronCircle(palette: palette)
        }
    }
}

// MARK: - 5. Borderless Bento Shortcut Card (Solid Filled Vector Icon Slot)

public struct TAppIOSBentoShortcutCard<Glyph: View>: View {
    public let title: String
    public let subtitle: String?
    public let statusActive: Bool?
    public let palette: TAppIOSPalette
    private let glyph: Glyph

    public init(
        title: String,
        subtitle: String? = nil,
        statusActive: Bool? = nil,
        palette: TAppIOSPalette,
        @ViewBuilder glyph: () -> Glyph
    ) {
        self.title = title
        self.subtitle = subtitle
        self.statusActive = statusActive
        self.palette = palette
        self.glyph = glyph()
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(alignment: .top, spacing: 6) {
                VStack(alignment: .leading, spacing: 3) {
                    Text(title)
                        .font(.system(size: 15.5, weight: .semibold))
                        .foregroundStyle(palette.primaryText)
                        .lineLimit(2)
                        .fixedSize(horizontal: false, vertical: true)
                    if let subtitle, !subtitle.isEmpty {
                        Text(subtitle)
                            .font(.system(size: 12.5, weight: .regular).monospacedDigit())
                            .foregroundStyle(palette.secondaryText)
                            .lineLimit(1)
                            .truncationMode(.middle)
                    }
                }
                Spacer(minLength: 4)
                if let active = statusActive {
                    TAppIOSStatusDot(active: active, size: 9)
                        .padding(.top, 4)
                }
            }

            Spacer(minLength: 8)

            HStack(alignment: .bottom) {
                TAppIOSChevronCircle(palette: palette, size: 22)
                Spacer(minLength: 4)
                glyph
                    .frame(width: 34, height: 34)
            }
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 13)
        .frame(maxWidth: .infinity, minHeight: 110, alignment: .topLeading)
        .tAppBorderlessCard(palette: palette, cornerRadius: 18)
    }
}

// MARK: - 6. Compact 4-Mode Theme Quick Switcher

public struct TAppIOSThemeQuickStrip: View {
    @Binding public var selection: TAppIOSThemeStyle
    public let palette: TAppIOSPalette

    public init(selection: Binding<TAppIOSThemeStyle>, palette: TAppIOSPalette) {
        self._selection = selection
        self.palette = palette
    }

    public var body: some View {
        HStack(spacing: 5) {
            ForEach(TAppIOSThemeStyle.allCases) { style in
                let active = selection == style
                Button {
                    withAnimation(.spring(response: 0.24, dampingFraction: 0.85)) {
                        selection = style
                    }
                } label: {
                    VStack(spacing: 4) {
                        Image(systemName: style.iconName)
                            .font(.system(size: 13.5, weight: .semibold))
                        Text(style.shortTitle)
                            .font(.system(size: 11, weight: active ? .bold : .medium))
                            .lineLimit(1)
                            .minimumScaleFactor(0.85)
                    }
                    .foregroundStyle(active ? .white : palette.secondaryText)
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 8)
                    .background(active ? palette.accent : palette.cardSecondary)
                    .clipShape(RoundedRectangle(cornerRadius: 12, style: .continuous))
                }
                .buttonStyle(.plain)
            }
        }
        .padding(6)
        .tAppBorderlessCard(palette: palette, cornerRadius: 16)
    }
}

// MARK: - 7. Bottom Floating Liquid Glass Search Bar (Picker / Icon Library Pattern)

public struct TAppIOSBottomGlassSearchBar: View {
    @Binding public var text: String
    public var placeholder: String = "Name/Keyword"
    public let palette: TAppIOSPalette

    public init(text: Binding<String>, placeholder: String = "Name/Keyword", palette: TAppIOSPalette) {
        self._text = text
        self.placeholder = placeholder
        self.palette = palette
    }

    public var body: some View {
        HStack(spacing: 10) {
            Image(systemName: "magnifyingglass")
                .font(.system(size: 16, weight: .medium))
                .foregroundStyle(palette.primaryText)

            TextField(placeholder, text: $text)
                .font(.system(size: 16, weight: .regular))
                .foregroundStyle(palette.primaryText)
                .textInputAutocapitalization(.never)
                .autocorrectionDisabled()

            if !text.isEmpty {
                Button {
                    text = ""
                } label: {
                    Image(systemName: "xmark.circle.fill")
                        .font(.system(size: 16))
                        .foregroundStyle(palette.secondaryText)
                }
                .buttonStyle(.plain)
            }
        }
        .padding(.horizontal, 18)
        .frame(height: 50)
        .background {
            if #available(iOS 26.0, *), !palette.reduceTransparency {
                Capsule().fill(.regularMaterial)
            } else {
                Capsule().fill(palette.isDark ? palette.card.opacity(0.95) : Color.white.opacity(0.96))
            }
        }
        .shadow(
            color: Color.black.opacity(palette.isDark ? 0.30 : 0.08),
            radius: 16,
            y: 6
        )
    }
}

// MARK: - 8. Snug Floating 4-Tab Dock & Facebook/Safari-Style Scroll Auto-Hide

/// Scroll direction accumulator for custom floating iPhone docks (iOS 17–18 fallback).
/// Hides on downward scroll (+18pt after 44pt), reveals on slight upward flick (-10pt),
/// near top (<= 20pt), or tab switch (280ms lock), while ignoring rubber-band overscroll.
@MainActor
@Observable
public final class TAppIOSDockAutoHideController {
    public private(set) var isHidden: Bool = false
    private var lastOffset: CGFloat = 0
    private var accum: CGFloat = 0
    private var lockUntil: Date = .distantPast

    public init() {}

    public func reveal(lockSeconds: TimeInterval = 0.28) {
        isHidden = false
        accum = 0
        lastOffset = 0
        if lockSeconds > 0 {
            lockUntil = Date().addingTimeInterval(lockSeconds)
        }
    }

    public func handleScroll(offsetY: CGFloat, maxOffsetY: CGFloat) {
        if maxOffsetY < 40 || offsetY <= 20 {
            lastOffset = max(0, offsetY)
            accum = 0
            if isHidden { isHidden = false }
            return
        }
        // Ignore iOS top/bottom rubber-band overscroll so dock never flickers
        if offsetY < 0 || offsetY >= maxOffsetY - 4 {
            lastOffset = max(0, min(offsetY, maxOffsetY))
            return
        }
        if Date() < lockUntil {
            lastOffset = offsetY
            accum = 0
            return
        }
        let delta = offsetY - lastOffset
        lastOffset = offsetY
        if abs(delta) < 1 { return }
        if (delta > 0 && accum < 0) || (delta < 0 && accum > 0) {
            accum = 0
        }
        accum += delta
        if accum >= 18 && offsetY > 44 {
            isHidden = true
            accum = 0
        } else if accum <= -10 {
            isHidden = false
            accum = 0
        }
    }
}

public struct TAppIOSDockTabItem: Identifiable, Sendable, Equatable {
    public let id: String
    public let title: String
    public let systemImage: String
    public let hasBadgeDot: Bool

    public init(id: String, title: String, systemImage: String, hasBadgeDot: Bool = false) {
        self.id = id
        self.title = title
        self.systemImage = systemImage
        self.hasBadgeDot = hasBadgeDot
    }
}

/// Compact 54pt borderless floating 4-tab dock pinned snug above the Home Indicator (~16pt from screen bottom).
/// Slides smoothly off-screen when `isHidden` is true.
public struct TAppIOSSnugFloatingDock: View {
    public let items: [TAppIOSDockTabItem]
    @Binding public var selection: String
    public let isHidden: Bool
    public let palette: TAppIOSPalette
    public var onSelect: ((String) -> Void)? = nil

    public init(
        items: [TAppIOSDockTabItem],
        selection: Binding<String>,
        isHidden: Bool,
        palette: TAppIOSPalette,
        onSelect: ((String) -> Void)? = nil
    ) {
        self.items = items
        self._selection = selection
        self.isHidden = isHidden
        self.palette = palette
        self.onSelect = onSelect
    }

    public var body: some View {
        HStack(spacing: 2) {
            ForEach(items) { item in
                let active = selection == item.id
                Button {
                    selection = item.id
                    onSelect?(item.id)
                } label: {
                    ZStack(alignment: .topTrailing) {
                        VStack(spacing: 2) {
                            Image(systemName: item.systemImage)
                                .font(.system(size: 18, weight: active ? .semibold : .medium))
                            Text(item.title)
                                .font(.system(size: 10, weight: active ? .semibold : .medium))
                                .lineLimit(1)
                                .minimumScaleFactor(0.85)
                        }
                        .foregroundStyle(active ? palette.accent : palette.secondaryText)
                        .frame(maxWidth: .infinity)
                        .frame(height: 46)
                        .background(active ? palette.accent.opacity(palette.isDark ? 0.16 : 0.12) : .clear)
                        .clipShape(RoundedRectangle(cornerRadius: 23, style: .continuous))

                        if item.hasBadgeDot {
                            Circle()
                                .fill(palette.success)
                                .frame(width: 7, height: 7)
                                .offset(x: -14, y: 6)
                        }
                    }
                }
                .buttonStyle(.plain)
            }
        }
        .padding(4)
        .background {
            if palette.reduceTransparency {
                RoundedRectangle(cornerRadius: 28, style: .continuous)
                    .fill(palette.card)
            } else {
                RoundedRectangle(cornerRadius: 28, style: .continuous)
                    .fill(palette.isDark ? palette.card.opacity(0.93) : Color.white.opacity(0.94))
            }
        }
        .shadow(
            color: Color.black.opacity(palette.isDark ? 0.44 : 0.11),
            radius: palette.isDark ? 18 : 14,
            y: 6
        )
        .padding(.horizontal, 12)
        // Snug clearance above Home Indicator (with ignoresSafeArea(.container, edges: .bottom))
        .padding(.bottom, 16)
        .offset(y: isHidden ? 104 : 0)
        .opacity(isHidden ? 0 : 1)
        .allowsHitTesting(!isHidden)
        .animation(.timingCurve(0.22, 1.0, 0.36, 1.0, duration: 0.26), value: isHidden)
    }
}

public extension View {
    /// Applies native iOS 26 `.tabBarMinimizeBehavior(.onScrollDown)` when available;
    /// on iOS 17–18 pair with `TAppIOSDockAutoHideController` + `TAppIOSSnugFloatingDock`.
    @ViewBuilder
    func tAppMinimizeTabBarOnScroll() -> some View {
        #if compiler(>=6.2)
        if #available(iOS 26.0, *) {
            self.tabBarMinimizeBehavior(.onScrollDown)
        } else {
            self
        }
        #else
        self
        #endif
    }
}
