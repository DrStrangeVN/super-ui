// language: Swift, file: TAppBrandTokens.swift, target: macOS 26 / iOS 26 SwiftUI
// T-App Ecosystem Brand System — Option 01: Cupertino Liquid Monolith
import SwiftUI

public enum TAppPillar: String, CaseIterable, Sendable {
    case finance   // Emerald Studio  #10B981
    case ai        // Cupertino Blue  #0A84FF
    case system    // Signal Cyan     #06B6D4
    case business  // Warm Amber      #F59E0B
    case media     // Studio Coral    #F43F5E

    public var accentHex: UInt32 {
        switch self {
        case .finance:  return 0x10B981
        case .ai:       return 0x0A84FF
        case .system:   return 0x06B6D4
        case .business: return 0xF59E0B
        case .media:    return 0xF43F5E
        }
    }

    public var accentColor: Color {
        Color(tHex: accentHex)
    }

    public var displayName: String {
        switch self {
        case .finance:  return "Finance & Markets"
        case .ai:       return "AI & Automation"
        case .system:   return "Network & System"
        case .business: return "Business & Office"
        case .media:    return "Media & Learning"
        }
    }
}

public enum TAppBrand {
    public static let smokedObsidian = Color(tHex: 0x141821)
    public static let darkChassisTop = Color(tHex: 0x151923)
    public static let darkChassisBottom = Color(tHex: 0x0E1118)
    public static let pearlGlass = Color(tHex: 0xEEF1F6)
    public static let titaniumInk = Color(tHex: 0xF4F6FA)
    public static let carbonInk = Color(tHex: 0x111827)

    public static let specularRimGradient = LinearGradient(
        colors: [
            Color.white.opacity(0.22),
            Color.white.opacity(0.03),
            Color.white.opacity(0.08)
        ],
        startPoint: .top,
        endPoint: .bottom
    )
}

public struct TAppWordmark: View {
    public let productName: String
    public let pillar: TAppPillar
    public let size: CGFloat

    public init(_ productName: String, pillar: TAppPillar, size: CGFloat = 15) {
        self.productName = productName
        self.pillar = pillar
        self.size = size
    }

    public var body: some View {
        HStack(spacing: 6) {
            Circle()
                .fill(pillar.accentColor)
                .frame(width: max(6, size * 0.42), height: max(6, size * 0.42))
            Text("\(Text("T-").fontWeight(.bold))\(Text(productName).fontWeight(.medium))")
                .font(.system(size: size, design: .default))
                .tracking(-0.3)
        }
    }
}

public extension Color {
    init(tHex hex: UInt32, alpha: Double = 1.0) {
        self.init(
            .sRGB,
            red: Double((hex >> 16) & 0xFF) / 255.0,
            green: Double((hex >> 8) & 0xFF) / 255.0,
            blue: Double(hex & 0xFF) / 255.0,
            opacity: alpha
        )
    }
}
